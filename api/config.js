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

module.exports = function handleConfigRequest(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    sendJson(response, 405, { error: 'Only GET is supported for /api/config.' });
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL || '';
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';
  if (!supabaseUrl || !supabaseAnonKey) {
    sendJson(response, 503, {
      error: 'Set SUPABASE_URL and SUPABASE_ANON_KEY in the Vercel project environment.'
    });
    return;
  }
  if (isPrivilegedSupabaseKey(supabaseAnonKey)) {
    sendJson(response, 503, {
      error: 'SUPABASE_ANON_KEY must be a publishable/anon key, never a service_role or secret key.'
    });
    return;
  }

  sendJson(response, 200, { url: supabaseUrl, anonKey: supabaseAnonKey });
};
