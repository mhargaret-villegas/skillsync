import { routes } from './pages/index.js';
import { state, clearState, loadState, saveState, showBackendStatus } from './state.js';
import { renderRoute } from './router.js';
import { bindPageInteractions } from './features/page-interactions.js';
import { initSearch } from './features/search.js';
import { applyTheme, initTheme } from './features/theme.js';
import { initializeSupabase, getSupabaseClient } from './supabase.js';

const main = document.getElementById('mainContent');
const app = document.getElementById('app');
const authScreen = document.getElementById('authScreen');
const authForm = document.getElementById('authForm');
const authEmail = document.getElementById('authEmail');
const authPassword = document.getElementById('authPassword');
const authSubmitButton = document.getElementById('authSubmitButton');
const authModeButton = document.getElementById('authModeButton');
const authMessage = document.getElementById('authMessage');
const authSignOutButton = document.getElementById('authSignOutButton');
let authMode = 'sign-in';
let activeUserId;
let loadedUserId;
let pendingUserId;
let authRevision = 0;
let appInitialized = false;

function updateDashboardDate() {
  const dateElement = document.querySelector('[data-current-date]');
  if (!dateElement) return;
  const now = new Date();
  const dateTime = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  if (dateElement.dateTime === dateTime) return;
  dateElement.dateTime = dateTime;
  dateElement.textContent = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(now);
}

function navigate(route, params = {}) {
  const activeRoute = renderRoute(route, routes, main, { ...params, state });
  const activeNavigationRoute = activeRoute === 'moduleLesson' ? 'modules' : activeRoute;
  document.querySelectorAll('.sidebar [data-route]').forEach(button => {
    button.classList.toggle('active', button.dataset.route === activeNavigationRoute);
  });
  document.querySelectorAll('.nav-group').forEach(group => {
    group.open = Boolean(group.querySelector(`.nav-subitem[data-route="${activeNavigationRoute}"]`));
  });
  document.getElementById('sidebar').classList.remove('open');
  bindPageInteractions(main, state, saveState, navigate);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setAuthMessage(message, kind = 'success') {
  authMessage.hidden = !message;
  authMessage.dataset.kind = kind;
  authMessage.setAttribute('role', kind === 'error' ? 'alert' : 'status');
  authMessage.textContent = message;
}

function showAuthScreen(message = '', kind = 'success', signedIn = false) {
  app.hidden = true;
  authScreen.hidden = false;
  authSignOutButton.hidden = !signedIn;
  setAuthMessage(message, kind);
}

function updateAuthMode() {
  const signingUp = authMode === 'sign-up';
  document.getElementById('authTitle').textContent = signingUp ? 'Create your account' : 'Welcome to SkillSync';
  authSubmitButton.textContent = signingUp ? 'Create account' : 'Sign in';
  authPassword.autocomplete = signingUp ? 'new-password' : 'current-password';
  authModeButton.textContent = signingUp
    ? 'Already have an account? Sign in'
    : 'New to SkillSync? Create an account';
  setAuthMessage('');
}

function updateProfile(user) {
  const email = user.email || 'Learner';
  const name = email.split('@')[0];
  const initials = name.split(/[._-]/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  document.getElementById('profileName').textContent = name;
  document.getElementById('profileAvatar').textContent = initials || 'SS';
}

async function handleAuthSession(session) {
  const user = session && session.user;
  if (!user) {
    authRevision += 1;
    activeUserId = undefined;
    loadedUserId = undefined;
    pendingUserId = undefined;
    clearState();
    applyTheme('dark');
    showAuthScreen();
    return;
  }

  if (loadedUserId === user.id || pendingUserId === user.id) return;

  const currentRevision = ++authRevision;
  pendingUserId = user.id;
  activeUserId = user.id;
  try {
    await loadState(user);
    if (currentRevision !== authRevision || activeUserId !== user.id) return;

    loadedUserId = user.id;
    updateProfile(user);
    if (!appInitialized) {
      initSearch(navigate, state);
      initTheme(state, saveState);
      window.setInterval(updateDashboardDate, 60_000);
      appInitialized = true;
    } else {
      applyTheme(state.theme);
    }

    authScreen.hidden = true;
    app.hidden = false;
    navigate('dashboard');
  } catch (error) {
    if (currentRevision !== authRevision) return;
    activeUserId = undefined;
    loadedUserId = undefined;
    clearState();
    applyTheme('dark');
    showAuthScreen(error.message, 'error', true);
  } finally {
    if (pendingUserId === user.id) pendingUserId = undefined;
  }
}

async function signOut() {
  const { error } = await getSupabaseClient().auth.signOut();
  if (error) {
    showBackendStatus(`Could not sign out: ${error.message}`, 'error');
  }
}

document.querySelectorAll('.sidebar [data-route]').forEach(button => {
  button.addEventListener('click', () => navigate(button.dataset.route));
});
document.getElementById('menuButton').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});
document.getElementById('sidebarBackdrop').addEventListener('click', () => {
  document.getElementById('sidebar').classList.remove('open');
});
document.getElementById('signOutButton').addEventListener('click', () => {
  signOut().catch(error => showBackendStatus(`Could not sign out: ${error.message}`, 'error'));
});
authSignOutButton.addEventListener('click', () => {
  signOut().catch(error => setAuthMessage(`Could not sign out: ${error.message}`, 'error'));
});

authModeButton.addEventListener('click', () => {
  authMode = authMode === 'sign-in' ? 'sign-up' : 'sign-in';
  updateAuthMode();
});

authForm.addEventListener('submit', async event => {
  event.preventDefault();
  authSubmitButton.disabled = true;
  setAuthMessage(authMode === 'sign-up' ? 'Creating your account…' : 'Signing in…');

  try {
    const auth = getSupabaseClient().auth;
    if (authMode === 'sign-up') {
      const { data, error } = await auth.signUp({
        email: authEmail.value.trim(),
        password: authPassword.value,
        options: { emailRedirectTo: window.location.origin }
      });
      if (error) throw error;
      if (!data.session) {
        authMode = 'sign-in';
        updateAuthMode();
        setAuthMessage('Account created. Check your email to confirm the account, then sign in.');
      } else {
        setAuthMessage('Account created. Loading your SkillSync dashboard…');
      }
    } else {
      const { error } = await auth.signInWithPassword({
        email: authEmail.value.trim(),
        password: authPassword.value
      });
      if (error) throw error;
      setAuthMessage('Signed in. Loading your SkillSync dashboard…');
    }
  } catch (error) {
    setAuthMessage(error.message || 'Authentication failed. Please try again.', 'error');
  } finally {
    authSubmitButton.disabled = false;
  }
});

async function startApp() {
  try {
    authSubmitButton.disabled = true;
    const supabase = await initializeSupabase();
    authSubmitButton.disabled = false;
    supabase.auth.onAuthStateChange((_event, session) => {
      window.setTimeout(() => {
        handleAuthSession(session).catch(error => showAuthScreen(error.message, 'error'));
      }, 0);
    });

    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    await handleAuthSession(data.session);
  } catch (error) {
    authSubmitButton.disabled = true;
    showAuthScreen(error.message, 'error');
  }
}

startApp();
