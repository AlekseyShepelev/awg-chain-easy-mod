'use strict';

class RouteDiagnostics {
  constructor(execFile, routing, client) {
    Object.assign(this, { execFile, routing, client });
  }

  start(id, address) {
    if (this.session?.active) {
      if (this.session.id !== id) throw Object.assign(new Error('Diagnostics already in use'), { status: 409 });
      return;
    }
    this.routing().diagnosticCapture(address);
    clearTimeout(this.expiry);
    this.session = {
      id, address, active: true, expires: Date.now() + 900000,
      rows: [], domains: new Map(), seen: null, error: false
    };
    this.sample(this.session);
    this.timer = setInterval(() => this.sample(this.session), 2000);
    this.expiry = setTimeout(() => this.stop(), 900000);
  }

  stop(id = this.session?.id) {
    const session = this.session;
    if (!session?.active || session.id !== id) return;
    clearInterval(this.timer);
    clearTimeout(this.expiry);
    session.active = false;
    try { this.routing().diagnosticCapture(); } catch (_) { session.error = true; }
    session.expires = Date.now() + 900000;
    session.domains.clear();
    session.seen = null;
    this.expiry = setTimeout(() => { this.session = null; }, 900000);
  }

  clear(id) {
    if (this.session?.id === id) this.session.rows = [];
  }

  view(id) {
    const s = this.session;
    return s?.id === id ? { active: s.active, expires: s.expires, rows: s.rows, error: s.error }
      : { active: false, rows: [] };
  }

  learn(client, { addresses, domain, ttl }) {
    const s = this.session;
    if (!s?.active || s.address !== client?.replace(/^::ffff:/, '')) return;
    const now = Date.now();
    for (const address of addresses) {
      const old = s.domains.get(address);
      if (s.domains.size >= 512) s.domains.delete(s.domains.keys().next().value);
      s.domains.set(address, {
        domain: old?.until > now && old.domain !== domain ? null : domain,
        until: now + Math.min(ttl, 900) * 1000
      });
    }
  }

  sample(s) {
    if (s.pending) return;
    const client = this.client(s.id);
    if (!client?.enabled || client.address !== s.address) return this.stop();
    s.pending = true;
    this.execFile('conntrack', ['-L', '-f', 'ipv4', '-s', s.address, '-o', 'extended,id'],
      { timeout: 1800, maxBuffer: 4 * 1024 * 1024 }, (error, stdout) => {
        s.pending = false;
        if (this.session !== s || !s.active) return;
        s.error = Boolean(error);
        if (error) return;
        let reasons = new Map();
        try {
          const table = this.routing().diagnosticReasons();
          reasons = new Map(table.map(([key, value]) => [String(key?.elem?.val ?? key), value]));
        } catch (_) { s.error = true; }
        const policyNames = new Map([...(this.routing().diagnosticPolicyLabels?.values() || [])].map(({code, name}) => [code, name]));
        const seen = new Set();
        const now = Date.now();
        const upstreams = Object.values(this.routing().state.upstreams);
        for (const line of stdout.split('\n')) {
          const destination = line.match(/\bdst=([\d.]+).*?\bdport=(\d+)/);
          const id = line.match(/\bid=(\d+)/)?.[1];
          const mark = Number(line.match(/\bmark=(\d+)/)?.[1]);
          if (!id || !destination || !mark || destination[2] === '53') continue;
          seen.add(id);
          if ((!s.seen && !reasons.has(id)) || s.seen?.has(id)) continue;
          const tunnel = upstreams.find(item => Number(item.mark) === mark);
          const output = mark === 0x100 ? 'direct' : mark === 0x2ff ? 'blocked' : tunnel ? 'tunnel' : 'unknown';
          const hints = s.domains.get(destination[1]);
          s.rows.push({ time: now, ip: destination[1], port: destination[2],
            domain: hints?.until > now ? hints.domain : null, output, tunnel: tunnel?.name,
            reason: reasons.get(id), policy: policyNames.get(reasons.get(id)) });
        }
        s.seen = seen;
        s.rows = s.rows.slice(-500);
      });
  }
}
module.exports = { RouteDiagnostics };
