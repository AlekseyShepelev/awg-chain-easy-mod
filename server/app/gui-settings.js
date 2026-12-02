'use strict';
const fs = require('node:fs');
const path = require('node:path');
const net = require('node:net');
function invalid(message) { throw Object.assign(new Error(message), { status: 400 }); }
function webPort(value) {
  if (!Number.isInteger(value) || value < 1024 || value > 65535) invalid('Web port must be between 1024 and 65535');
  return value;
}

function adGuardSettings(value) {
  if (value === undefined || value === null) return null;
  if (!value || typeof value !== 'object' || typeof value.enabled !== 'boolean'
    || !['local', 'external'].includes(value.mode) || typeof value.externalHost !== 'string') invalid('Invalid AdGuard Home settings');
  if (value.defaultForClients !== undefined && typeof value.defaultForClients !== 'boolean') invalid('Invalid AdGuard Home settings');
  const host = value.externalHost.trim();
  if ((value.enabled && value.mode === 'external' && !host)
    || (host && !net.isIP(host) && !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(host))
    || host.length > 253) invalid('Invalid external AdGuard Home address');
  const externalPort = value.externalPort;
  if (externalPort !== null && (!Number.isInteger(externalPort) || externalPort < 1 || externalPort > 65535)) invalid('Invalid external AdGuard Home port');
  return { enabled: value.enabled, mode: value.mode, localPort: webPort(value.localPort), externalHost: host, externalPort, defaultForClients: value.defaultForClients === true };
}
function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) invalid('Invalid settings');
  const { serverName, panelName = "", dnsUpstreams, qrFormat } = input;
  if (typeof serverName !== 'string' || !serverName.trim() || serverName.trim().length > 64 || /[\x00-\x1f\x7f]/.test(serverName)) invalid('Server name must contain 1-64 characters without control characters');
  if (!Array.isArray(dnsUpstreams) || dnsUpstreams.length < 1 || dnsUpstreams.length > 8 || new Set(dnsUpstreams).size !== dnsUpstreams.length || dnsUpstreams.some(ip => typeof ip !== 'string' || net.isIP(ip) !== 4 || /^(0|127|22[4-9]|2[3-5]\d)\./.test(ip))) invalid('Specify 1-8 unique IPv4 DNS servers');
  if (!['conf', 'amnezia'].includes(qrFormat)) invalid('Invalid QR format');
  if (typeof panelName !== 'string' || panelName.trim().length > 64 || /[\x00-\x1f\x7f]/.test(panelName)) invalid('Invalid panel name');
  const extension = {};
  if (input.panelWebPort !== undefined) extension.panelWebPort = webPort(input.panelWebPort);
  if (input.adGuard !== undefined) extension.adGuard = adGuardSettings(input.adGuard);
  if (extension.adGuard?.enabled && extension.adGuard.mode === 'local' && extension.adGuard.localPort === extension.panelWebPort) invalid('Panel and AdGuard Home ports must be different');
  return { ...extension, panelName: panelName.trim(), serverName: serverName.trim(), dnsUpstreams: [...dnsUpstreams], qrFormat };
}
class GuiSettings {
  constructor(file, defaults) {
    this.file = file;
    this.value = validate(fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : defaults);
    if (!fs.existsSync(file)) this.save(this.value);
  }
  next(patch) {
    if (!patch || typeof patch !== 'object' || Array.isArray(patch) || Object.keys(patch).some(k => !['serverName','panelName','dnsUpstreams','qrFormat','panelWebPort','adGuard'].includes(k))) invalid('Invalid settings');
    return validate({ ...this.value, ...patch });
  }
  save(next) {
    const value = validate(next);
    fs.mkdirSync(path.dirname(this.file), { recursive: true, mode: 0o700 });
    if (fs.existsSync(this.file)) fs.copyFileSync(this.file, this.file + '.bak');
    const tmp = this.file + '.tmp';
    const fd = fs.openSync(tmp, 'w', 0o600);
    try { fs.writeFileSync(fd, JSON.stringify(value, null, 2) + '\n'); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    fs.renameSync(tmp, this.file);
    const dir = fs.openSync(path.dirname(this.file), 'r');
    try { fs.fsyncSync(dir); } finally { fs.closeSync(dir); }
    this.value = value;
    return value;
  }
}
module.exports = { GuiSettings, validate };
