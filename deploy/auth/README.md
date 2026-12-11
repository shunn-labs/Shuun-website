# Shared Google sign-in (`auth.shunnlabs.in`)

One Google sign-in for every internal app under `*.shunnlabs.in`:

| Site | What |
|---|---|
| `shunnlabs.in/apps` | Public page on Vercel; shows who is signed in and links to the apps |
| `auth.shunnlabs.in` | [oauth2-proxy](https://oauth2-proxy.github.io/oauth2-proxy/) on the VPS, does the Google login |
| `satellite.shunnlabs.in` | Satellite analytics, gated (`satellite-analytics-platform/deploy/satellite.caddy`) |
| `canopy.shunnlabs.in` | Photogrammetry live app on the GPU PC, gated (`photogrammetry-pipeline/deploy/canopy.caddy`) |

Caddy checks every request to a gated site with oauth2-proxy (`forward_auth`).
The session cookie `_shunn_sso` is set on `.shunnlabs.in`, so signing in once
covers all of them. Only Google accounts listed in `emails.txt` get in.

## Files

| File | Goes to (VPS) |
|---|---|
| `compose.yaml` | `/srv/stacks/auth/compose.yaml` |
| `.env.example` | `/srv/stacks/auth/.env` (fill in) |
| `emails.txt.example` | `/srv/stacks/auth/emails.txt` (fill in) |
| `auth.caddy` | `/srv/stacks/_proxy/50-auth.caddy` |
| `google-sso.caddy-snippet` | `/srv/stacks/_proxy/.google-sso` |

## One-time setup

1. **Google Cloud Console** (console.cloud.google.com)
   1. Create a project, e.g. *Shunn Labs SSO*.
   2. *APIs & Services → OAuth consent screen*: user type **External**,
      publishing status **Testing**. Under **Test users** add your account and
      the test account. In Testing mode Google itself rejects everyone else,
      a second gate on top of `emails.txt`.
   3. *Credentials → Create credentials → OAuth client ID*, type **Web
      application**. Authorized redirect URI:
      `https://auth.shunnlabs.in/oauth2/callback`.
      Copy the client ID and secret.
2. **DNS** for `shunnlabs.in`: A records `auth` and `canopy` → `194.61.31.182`
   (DNS only / grey cloud). Point `shunnlabs.in` and `www` at Vercel and add
   the domain to the Vercel project.
3. **VPS**
   ```sh
   stack new auth                       # creates /srv/stacks/auth
   # copy compose.yaml, then create .env and emails.txt from the examples
   chmod 600 /srv/stacks/auth/.env
   stack compose auth up -d
   cp auth.caddy /srv/stacks/_proxy/50-auth.caddy
   cp google-sso.caddy-snippet /srv/stacks/_proxy/.google-sso
   stack proxy reload
   ```
   Then install the app snippets from the other two repos and reload again.

## Day to day

- **Add or remove a person**: edit `/srv/stacks/auth/emails.txt`, then
  `stack restart auth`. oauth2-proxy watches the file, but editors that save by
  replacing the file aren't seen through the bind mount, so restart to be sure.
  While the consent screen is in Testing mode, also add them as a Test user in
  Google Cloud.
- **Sign everyone out**: change `OAUTH2_PROXY_COOKIE_SECRET` and
  `stack compose auth up -d`.
- **Check it**: `curl -s -o /dev/null -w '%{http_code}\n' https://auth.shunnlabs.in/oauth2/auth`
  gives `401` when signed out.

## Known limits

- The return address after sign-in keeps the path but may drop a query string
  with several `&` parameters (Caddy can't URL-encode it). The user lands on
  the right page and can repeat the action.
- If oauth2-proxy is down, the gated apps return an error. They stay closed,
  not open.
