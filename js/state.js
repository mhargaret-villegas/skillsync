import { getSupabaseClient } from './supabase.js';

const DEFAULT_STATE = {
  xp: 0,
  completed: [],
  readLessons: [],
  passedQuizzes: [],
  projectName: 'Personal Portfolio',
  projects: [],
  deletedProjectIds: [],
  theme: 'dark'
};

export const state = { ...DEFAULT_STATE };

let activeUserId;
let saveQueue = Promise.resolve();
let latestSave = 0;
let statusTimer;

export function showBackendStatus(message, kind = 'error', hideAfter = 0) {
  const status = document.getElementById('backendStatus');
  if (!status) {
    console.error(message);
    return;
  }

  window.clearTimeout(statusTimer);
  status.hidden = false;
  status.dataset.kind = kind;
  status.setAttribute('role', kind === 'error' ? 'alert' : 'status');
  status.textContent = message;

  if (hideAfter > 0) {
    statusTimer = window.setTimeout(() => {
      status.hidden = true;
    }, hideAfter);
  }
}

function normalizeState(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('The saved SkillSync data is not a valid state object.');
  }
  return { ...DEFAULT_STATE, ...value };
}

async function writeState(userId, value) {
  const { error } = await getSupabaseClient()
    .from('learner_state')
    .upsert({
      user_id: userId,
      state: value,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' });

  if (error) {
    throw new Error(error.message || 'Supabase could not save this learner state.');
  }
}

export async function loadState(user) {
  if (!user || typeof user.id !== 'string') {
    throw new Error('A signed-in learner is required to load progress.');
  }

  const { data, error } = await getSupabaseClient()
    .from('learner_state')
    .select('state')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load cloud progress: ${error.message}. Confirm that supabase/schema.sql was run in your Supabase project.`);
  }

  let savedState;
  if (data) {
    savedState = normalizeState(data.state);
  } else {
    savedState = { ...DEFAULT_STATE };
    const previousBrowserState = localStorage.getItem('skillsyncState');
    if (previousBrowserState && window.confirm('Copy this browser’s previous SkillSync progress, projects, and theme into this account? This copy belongs only to your signed-in account.')) {
      let parsedState;
      try {
        parsedState = normalizeState(JSON.parse(previousBrowserState));
      } catch (error) {
        throw new Error(`Previous browser data could not be migrated: ${error.message}`);
      }
      savedState = parsedState;
      await writeState(user.id, savedState);
      localStorage.removeItem('skillsyncState');
      showBackendStatus('Previous browser progress was copied to your Supabase account.', 'success', 3000);
    }
  }

  activeUserId = user.id;
  Object.assign(state, DEFAULT_STATE, savedState);
  return state;
}

export function clearState() {
  activeUserId = undefined;
  Object.assign(state, DEFAULT_STATE);
}

export function saveState() {
  if (!activeUserId) {
    return Promise.resolve();
  }

  const userId = activeUserId;
  const snapshot = JSON.parse(JSON.stringify(state));
  const saveNumber = ++latestSave;

  saveQueue = saveQueue.then(async () => {
    showBackendStatus('Saving changes to your Supabase account…', 'saving');
    await writeState(userId, snapshot);
    if (saveNumber === latestSave && activeUserId === userId) {
      showBackendStatus('Changes saved to Supabase.', 'success', 1800);
    }
  }).catch(error => {
    console.error('Could not save SkillSync state:', error);
    if (saveNumber === latestSave && activeUserId === userId) {
      showBackendStatus(`Save failed: ${error.message}`, 'error');
    }
  });

  return saveQueue;
}
