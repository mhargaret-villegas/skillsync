import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(ROOT, 'data');
const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 8000);
const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || '';
const LIVE_SERVER_ORIGINS = new Set([
  'http://localhost:5500',
  'http://localhost:5501',
  'http://127.0.0.1:5500',
  'http://127.0.0.1:5501'
]);
const CONTENT_TYPES = new Map([
  ['.css', 'text/css; charset=utf-8'],
  ['.html', 'text/html; charset=utf-8'],
  ['.ico', 'image/x-icon'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.mjs', 'text/javascript; charset=utf-8'],
  ['.png', 'image/png'],
  ['.svg', 'image/svg+xml'],
  ['.woff2', 'font/woff2']
]);

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function sendJson(response, status, value) {
  response.writeHead(status, {
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8'
  });
  response.end(JSON.stringify(value));
}

function isPrivilegedSupabaseKey(key) {
  if (key.startsWith('sb_secret_')) return true;

  const payload = key.split('.')[1];
  if (!payload) return false;
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')).role === 'service_role';
  } catch {
    return false;
  }
}

function handleConfigRequest(request, response) {
  const origin = request.headers.origin;
  if (LIVE_SERVER_ORIGINS.has(origin)) {
    response.setHeader('Access-Control-Allow-Origin', origin);
    response.setHeader('Vary', 'Origin');
  }

  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    sendJson(response, 405, { error: 'Only GET is supported for /api/config.' });
    return;
  }
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    sendJson(response, 503, {
      error: 'Set SUPABASE_URL and SUPABASE_ANON_KEY before starting the SkillSync server.'
    });
    return;
  }
  if (isPrivilegedSupabaseKey(SUPABASE_ANON_KEY)) {
    sendJson(response, 503, {
      error: 'SUPABASE_ANON_KEY must be a publishable/anon key, never a service_role or secret key.'
    });
    return;
  }
  sendJson(response, 200, { url: SUPABASE_URL, anonKey: SUPABASE_ANON_KEY });
}

async function serveStaticFile(request, response, pathname) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    sendJson(response, 405, { error: 'Only GET and HEAD are supported for site files.' });
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    throw new HttpError(400, 'The requested path is not valid.');
  }

  const requestedPath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^[/\\]+/, '');
  const filePath = path.resolve(ROOT, requestedPath);
  const relativePath = path.relative(ROOT, filePath);
  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    throw new HttpError(403, 'That file is outside the site folder.');
  }

  const dataPath = path.relative(DATA_DIR, filePath);
  if (!dataPath.startsWith('..') && !path.isAbsolute(dataPath)) {
    throw new HttpError(404, 'File not found.');
  }

  const gitPath = path.relative(path.join(ROOT, '.git'), filePath);
  if (!gitPath.startsWith('..') && !path.isAbsolute(gitPath)) {
    throw new HttpError(404, 'File not found.');
  }

  let content;
  try {
    content = await readFile(filePath);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'EISDIR') {
      throw new HttpError(404, 'File not found.');
    }
    throw error;
  }

  response.writeHead(200, {
    'Cache-Control': 'no-cache',
    'Content-Length': content.length,
    'Content-Type': CONTENT_TYPES.get(path.extname(filePath).toLowerCase()) || 'application/octet-stream'
  });
  response.end(request.method === 'HEAD' ? undefined : content);
}

const server = createServer((request, response) => {
  let pathname;
  try {
    pathname = new URL(request.url, `http://${HOST}`).pathname;
  } catch {
    sendJson(response, 400, { error: 'The request URL is not valid.' });
    return;
  }

  const handler = pathname === '/api/config'
    ? Promise.resolve(handleConfigRequest(request, response))
    : pathname.startsWith('/api/')
      ? Promise.resolve(sendJson(response, 404, { error: 'API route not found.' }))
      : serveStaticFile(request, response, pathname);

  handler.catch(error => {
    const status = error instanceof HttpError ? error.status : 500;
    if (status === 500) console.error('Request failed:', error);
    if (!response.headersSent) sendJson(response, status, { error: error.message || 'The request failed.' });
    else response.destroy(error);
  });
});

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error('PORT must be a whole number between 1 and 65535.');
}

server.listen(PORT, HOST, () => {
  console.log(`SkillSync server running at http://${HOST}:${PORT}`);
});
