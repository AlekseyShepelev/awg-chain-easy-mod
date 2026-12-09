#!/usr/bin/env bash
set -euo pipefail

src=$(cd -- "$(dirname -- "$0")" && pwd)
[[ $EUID -eq 0 && $# -ge 1 && $# -le 2 && $1 = /* ]] || {
  echo "Usage: sudo bash $0 /absolute/path/to/config [container-name]" >&2; exit 2;
}
container=${2:-awg-chain-easy}

config=$(realpath -e -- "$1")
[[ "$config" =~ ^/[A-Za-z0-9._/-]+$ && "$container" =~ ^[A-Za-z0-9][A-Za-z0-9_.-]*$ ]] || exit 2
mount=$(docker inspect -f '{{range .Mounts}}{{if eq .Destination "/etc/wireguard"}}{{.Source}}{{end}}{{end}}' "$container")
[[ -n "$mount" && "$(realpath -e -- "$mount")" = "$config" ]] || {
  echo 'The selected container must mount this directory at /etc/wireguard.' >&2; exit 2;
}
command -v curl python3 systemctl >/dev/null
dir=$config/geoip
lib=/usr/local/libexec/awg-geoip
units=/etc/systemd/system
install -d -m 755 "$dir" "$lib"
for helper in awg-geoip-refresh awg-geoip-schedule awg-geoip-apply; do
  install -m 755 "$src/$helper" "$lib/$helper"
done
if [[ ! -e "$dir/schedule.json" ]]; then
  printf '%s\n' '{"enabled":true,"scope":"all","day":6,"time":"04:45"}' > "$dir/schedule.json"
fi
for name in refresh schedule; do
  cat > "$units/awg-geoip-$name.service" <<EOF
[Unit]
Description=AWG GeoIP $name
After=docker.service
[Service]
Type=oneshot
Environment=AWG_GEOIP_DIR=$dir
Environment=AWG_GEOIP_CONTAINER=$container
ExecStart=$lib/awg-geoip-$name
EOF
  if [[ $name = refresh ]]; then event="PathExists=$dir/update.request"
  else event="PathChanged=$dir/schedule.json"; fi
  cat > "$units/awg-geoip-$name.path" <<EOF
[Unit]
Description=Watch for GeoIP $name requests
[Path]
$event
[Install]
WantedBy=multi-user.target
EOF
done
cat > "$units/awg-geoip-refresh.timer" <<'EOF'
[Unit]
Description=Weekly GeoIP update
[Timer]
OnCalendar=Sun *-*-* 04:45:00 Europe/Moscow
Persistent=true
[Install]
WantedBy=timers.target
EOF
systemd-analyze verify "$units/awg-geoip-refresh.timer" "$units/awg-geoip-refresh.path" "$units/awg-geoip-schedule.path"
systemctl daemon-reload
# Bootstrap only when no zones have ever been installed.
if ! compgen -G "$dir/*.zone" >/dev/null; then
  AWG_GEOIP_DIR="$dir" AWG_GEOIP_CONTAINER="$container" "$lib/awg-geoip-refresh" --bootstrap
  test -s "$dir/ru.zone"
fi
systemctl start awg-geoip-schedule.service
systemctl enable --now awg-geoip-refresh.path awg-geoip-schedule.path
