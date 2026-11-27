// Cloud sync through Supabase: one row of progress per account, protected by row-level security.
(function () {
  const cfg = window.PARCOURS_CONFIG || {};
  const configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);
  const available = configured && !!window.supabase;
  let client = null, user = null;
  const listeners = [];

  if (available) {
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'parcours-auth' },
    });
    client.auth.onAuthStateChange((_event, session) => {
      const was = user?.id;
      user = session?.user || null;
      if (was !== user?.id) listeners.forEach(fn => fn(user));
    });
  }

  async function init() {
    if (!client) return null;
    try { const { data } = await client.auth.getSession(); user = data.session?.user || null; } catch (_) { user = null; }
    return user;
  }

  async function pull() {
    if (!client || !user) return null;
    const { data, error } = await client.from('progress').select('data').eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    return data ? data.data : null;
  }

  async function push(state) {
    if (!client || !user) return false;
    const { error } = await client.from('progress').upsert({ user_id: user.id, data: state, updated_at: new Date().toISOString() });
    if (error) throw error;
    return true;
  }

  const redirect = () => location.origin + location.pathname;
  async function signIn(email, password) {
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    user = data.user; return user;
  }
  async function signUp(email, password) {
    const { data, error } = await client.auth.signUp({ email, password, options: { emailRedirectTo: redirect() } });
    if (error) throw error;
    if (data.session) user = data.user;
    return { user: data.user, needsConfirmation: !data.session };
  }
  async function resetPassword(email) {
    const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: redirect() });
    if (error) throw error;
  }
  async function updatePassword(password) {
    const { error } = await client.auth.updateUser({ password });
    if (error) throw error;
  }
  async function signOut() { if (client) await client.auth.signOut(); user = null; }

  window.Sync = {
    configured, available, init, pull, push, signIn, signUp, signOut, resetPassword, updatePassword,
    get user() { return user; },
    onUser(fn) { listeners.push(fn); },
  };
})();
