import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname, relative, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../dist', import.meta.url));
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
const port = Number(process.env.PORT || 8798);

createServer(async (request,response) => {
  try {
    const url = new URL(request.url,'http://127.0.0.1');
    const pathname = decodeURIComponent(url.pathname);
    const file = resolve(root,pathname === '/' || pathname === '/guide-extaychungmuro' ? 'index.html' : pathname.slice(1));
    const extension = extname(file);
    if (relative(root,file).startsWith('..') || !mime[extension]) {
      response.writeHead(404).end();
      return;
    }
    const content = await readFile(file);
    response.writeHead(200,{'Content-Type':mime[extension],'Cache-Control':'no-store'}).end(content);
  } catch {
    if (!response.headersSent) response.writeHead(404);
    response.end();
  }
}).listen(port,'127.0.0.1',() => console.log(`http://127.0.0.1:${port}`));
