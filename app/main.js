const net = require('node:net');
function createServer() {
  return net.createServer(socket => {
    let buffer = Buffer.alloc(0);
    let done = false;
    socket.setTimeout(5000, () => socket.destroy());
    socket.on('error', () => socket.destroy());
    function send(status, body = '', extra = '') {
      if (done) return;
      done = true;
      const payload = Buffer.from(body);
      socket.end(Buffer.concat([Buffer.from('HTTP/1.1 ' + status + '\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Length: ' + payload.length + '\r\nConnection: close\r\n' + extra + '\r\n'), payload]));
    }
    socket.on('data', chunk => {
      if (done) return;
      buffer = Buffer.concat([buffer, chunk]);
      const end = buffer.indexOf('\r\n\r\n');
      if ((end < 0 && buffer.length > 16384) || end > 16384) return send('431 Request Header Fields Too Large');
      if (end < 0) return;
      const [line, ...lines] = buffer.subarray(0, end).toString().split('\r\n');
      const match = /^(\S+) (\/\S*) HTTP\/1\.[01]$/.exec(line);
      if (!match) return send('400 Bad Request');
      const [, method, route] = match;
      const headers = Object.create(null);
      for (const header of lines) {
        const colon = header.indexOf(':');
        if (colon <= 0) return send('400 Bad Request');
        headers[header.slice(0, colon).toLowerCase()] = header.slice(colon + 1).trim();
      }
      if (method !== 'GET') return send('405 Method Not Allowed', '', 'Allow: GET\r\n');
      if (route === '/') return send('200 OK');
      if (route === '/user-agent') return send('200 OK', headers['user-agent'] || '');
      if (route.startsWith('/echo/')) {
        try { return send('200 OK', decodeURIComponent(route.slice(6))); }
        catch { return send('400 Bad Request'); }
      }
      return send('404 Not Found');
    });
  });
}
if (require.main === module) createServer().listen(4221, '127.0.0.1', () => console.log('HTTP: http://127.0.0.1:4221'));
module.exports = { createServer };
