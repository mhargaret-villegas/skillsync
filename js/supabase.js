let client;

export async function initializeSupabase() {
  let response;
  try {
    response = await fetch('/api/config', { cache: 'no-store' });
  } catch (error) {
    throw new Error(`Could not load Supabase configuration from the SkillSync server. ${error.message}`);
  }

  let configuration;
  try {
    configuration = await response.json();
  } catch {
    throw new Error('The SkillSync server returned an unreadable Supabase configuration.');
  }
  if (!response.ok) {
    throw new Error(configuration.error || `Supabase configuration returned HTTP ${response.status}.`);
  }
  if (typeof configuration.url !== 'string' || typeof configuration.anonKey !== 'string') {
    throw new Error('The SkillSync server returned invalid Supabase configuration.');
  }

  const { createClient } = await import('https://esm.sh/@supabase/supabase-js@2');
  client = createClient(configuration.url, configuration.anonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true
    }
  });
  return client;
}

export function getSupabaseClient() {
  if (!client) {
    throw new Error('Supabase has not been initialized.');
  }
  return client;
}
