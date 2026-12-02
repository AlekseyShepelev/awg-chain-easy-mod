'use strict';

const http = require('node:http');

function end(response, status, message) {
  response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
  response.end(message);
}

function forwardedHeaders(headers) {
  const clean = { ...headers };
  const connectionHeaders = (clean.connection || '').split(',').map(name => name.trim().toLowerCase());
  for (const name of [...connectionHeaders, 'connection', 'keep-alive', 'proxy-authenticate',
    'proxy-authorization', 'te', 'trailer', 'transfer-encoding', 'upgrade']) delete clean[name];
  return clean;
}

function createAdGuardProxy({ socketPath, address, canAccess, port = 3000 }) {
  const host = address + ':' + port;
  return http.createServer({ requestTimeout: 15000, headersTimeout: 10000, keepAliveTimeout: 5000 }, (request, response) => {
    if (!canAccess(request.socket.remoteAddress)) return end(response, 403, 'Forbidden');
    if (request.headers.host !== host || (request.headers.origin && request.headers.origin !== 'http://' + host)) {
      return end(response, 403, 'Forbidden');
    }
    if (!request.url.startsWith('/') || request.url.startsWith('//')) return end(response, 400, 'Invalid request path');

    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch (_) { return end(response, 400, 'Invalid request path'); }
    if (pathname.split('/').includes('dns-query')) return end(response, 404, 'Not found');

    const headers = forwardedHeaders(request.headers);
    for (const name of Object.keys(headers)) {
      if (name === 'forwarded' || name === 'x-real-ip' || name.startsWith('x-forwarded-')) delete headers[name];
    }
    if (headers.cookie) {
      headers.cookie = headers.cookie.split(';').map(value => value.trim())
        .filter(value => !value.startsWith('awg3_session=')).join('; ');
      if (!headers.cookie) delete headers.cookie;
    }

    const upstream = http.request({ socketPath, path: request.url, method: request.method, headers, timeout: 10000 }, reply => {
      response.writeHead(reply.statusCode, forwardedHeaders(reply.headers));
      reply.on('error', () => response.destroy());
      reply.pipe(response);
    });
    upstream.on('timeout', () => upstream.destroy(new Error('AdGuard timeout')));
    upstream.on('error', () => {
      if (!response.headersSent) end(response, 502, 'AdGuard Home is unavailable');
      else response.destroy();
    });
    response.on('close', () => { if (!response.writableFinished) upstream.destroy(); });
    request.on('error', () => upstream.destroy());
    request.pipe(upstream);
  });
}

module.exports = { createAdGuardProxy };
