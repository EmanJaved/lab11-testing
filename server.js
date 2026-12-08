const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const port = 3000;
const server = http.createServer((req, res) => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'));
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Server running at http://127.0.0.1:${port}`);
});
