# SkillSync

SkillSync is a responsive learning dashboard built with HTML, CSS, browser-native JavaScript modules, and a small Node.js web server. Learner accounts and progress are stored in Supabase; the server does not store a service-role key or learner data.

Use Node.js 20.6 or newer so Node can load the ignored `.env` file.

## Set up Supabase

1. Create a Supabase project.
2. In the Supabase SQL Editor, run [`supabase/schema.sql`](./supabase/schema.sql). It creates the learner-state table and row-level security rules so each signed-in learner can access only their own row.
3. In the Supabase project settings, copy the Project URL and the publishable key (or legacy `anon` key). Do **not** use or share the `service_role` key.
4. In Supabase Authentication URL settings, allow the URL you will use to open SkillSync, such as `http://127.0.0.1:8000`. If you will also use a phone, add the PC's LAN URL too.
5. Create a local `.env` file in the SkillSync folder with the Project URL and publishable/anon key:

```text
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

The `.env` file is ignored by Git. In PowerShell, open the SkillSync folder and start the server with `node --env-file=.env server.mjs`.

Open `http://127.0.0.1:8000`, create an account, and sign in. Use the same email and password on your PC and phone; Supabase keeps the data attached to that account, while each device keeps its own sign-in session. Supabase may require email confirmation depending on your project's Authentication settings. The browser loads the Supabase JavaScript client from `esm.sh`, so an internet connection is required.

When an account has no saved row, SkillSync starts with an empty state and asks whether to import the old `skillsyncState` saved in that browser. Each learner's state is stored in their own Supabase row.

## Deploy SkillSync to Vercel

The local `server.mjs` runs on your PC; Vercel uses [`api/config.js`](./api/config.js) to provide the Supabase configuration endpoint.

1. In Vercel, open the SkillSync project and go to **Settings → Environment Variables**.
2. Add `SUPABASE_URL` with your Supabase Project URL, and `SUPABASE_ANON_KEY` with your publishable key (or legacy `anon` key). Set them for **Production** and **Preview** if you use preview deployments. Never use a `service_role` or secret key.
3. Redeploy the project so the function and environment variables take effect.
4. Confirm `https://your-site/api/config` returns JSON with `url` and `anonKey` fields, then sign in on the deployed site.
5. In Supabase Authentication URL settings, allow your deployed site URL for redirects.

## Open SkillSync on a phone

Connect the phone and PC to the same trusted Wi-Fi. Find the PC's Wi-Fi IPv4 address with `ipconfig`, then set `HOST` before starting the server:

```powershell
$env:HOST = '192.168.x.x'
node --env-file=.env server.mjs
```

Set `HOST` to the PC's actual Wi-Fi IPv4 address, and open `http://192.168.x.x:8000` on the phone using that same address. Add this exact URL to Supabase's allowed redirect URLs for email confirmation. If the server is already running, stop it with Ctrl+C before restarting with these settings. If Windows Firewall prompts you, allow Node.js on **Private networks only**. The server defaults to `127.0.0.1`, which keeps it accessible only from the PC unless you opt in to a LAN address. Avoid public or untrusted Wi-Fi; this local demo uses HTTP and is not designed for public hosting.

## Project structure

- `index.html` — page shell, account form, and app entry point.
- `assets/images/logo.svg` — SkillSync brand mark.
- `css/` — shared and page-specific styles, including `auth.css`.
- `js/main.js` — initializes authentication, account state, navigation, search, theme, and page interactions.
- `js/supabase.js` — loads the public Supabase configuration and initializes the client.
- `js/state.js` — loads and saves learner state in the authenticated user's Supabase row.
- `js/pages/` — page templates grouped by feature area.
- `js/data/` — Learning Module and Career Compass content.
- `js/features/` — search and page-specific interaction handlers.
- `js/router.js` — route rendering.
- `server.mjs` — local static-file server and public Supabase configuration endpoint.
- `api/config.js` — Vercel function for the public Supabase configuration endpoint.
- `supabase/schema.sql` — learner-state table and per-user row-level security policies.

The Supabase publishable/anon key is intended for browser use. Row-level security is required; never place a Supabase `service_role` key in frontend code or expose it through the local server.
