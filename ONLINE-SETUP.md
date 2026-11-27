# Put Parcours online + sync with your phone (≈ 20 minutes)

You'll create two free accounts. **Supabase** stores your progress in the cloud; **GitHub** hosts the website.
Your progress file (`data/`) is never uploaded to GitHub.

---

## Part 1 — Supabase (cloud progress) · ~10 min

1. Go to **https://supabase.com** → *Start your project* → sign up (GitHub or email).
2. *New project* → name it `parcours`, choose a strong database password (save it in your password manager), region close to you → *Create*. Wait ~2 min.
3. Left menu › **SQL Editor** → *New query* → open `supabase/setup.sql` from the FRENCH folder, copy everything, paste, click **Run**. You should see "Success. No rows returned".
4. Left menu › **Project Settings › API** (or the green *Connect* button). Copy:
   - **Project URL** (looks like `https://abcdxyz.supabase.co`)
   - **anon / publishable key** (a long text starting with `eyJ…` or `sb_publishable_…`) — ⚠️ *not* the `service_role` / secret key.
5. Send those two values to Claude (or paste them into `app/js/config.js` yourself).

## Part 2 — GitHub (the website) · ~10 min

1. Go to **https://github.com** → sign up (skip if you already have an account).
2. Top-right **+** → *New repository* → name `parcours-french` → **Public** → *Create repository* (don't add a README).
3. Tell Claude your GitHub username. Claude will push the code; a GitHub sign-in window will pop up — sign in there yourself.
4. In the repo: **Settings › Pages** → *Source*: **GitHub Actions**.
5. After ~1 minute your site is live at `https://<your-username>.github.io/parcours-french/`.

## Part 3 — Finish

1. Supabase › **Authentication › URL Configuration**: set *Site URL* to your GitHub Pages address and add it under *Redirect URLs* too.
2. Open Parcours on your computer → **Profile › Cloud sync** → *Create account* (email + password) → confirm the email → *Sign in*. Your existing progress is uploaded.
3. On your phone, open the GitHub Pages address → *Sign in to sync* → same email/password.
   - iPhone (Safari): Share › **Add to Home Screen**. Android (Chrome): ⋮ › **Install app**.
4. Optional but recommended: Supabase › Authentication › **Sign In / Providers** → turn off *Allow new users to sign up* (only you can use it).

### Notes
- Speaking practice on the phone works best in **Chrome (Android)** or **Safari (iPhone)**.
- Progress merges between devices item by item — studying offline on the phone is fine; it syncs when you're back online.
