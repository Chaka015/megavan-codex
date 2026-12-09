# Putting the Codex online (Cloudflare Pages, free)

Jordan, Dec 9: skip the Google sign-in for now; the site can be public at an unshared address. Only section A is needed today. Section B adds Google sign-in later.

## A. Put it online (about 3 minutes)

1. Sign up free at dash.cloudflare.com.
2. **Workers & Pages > Create > Pages > Connect to Git**, and pick `Chaka015/megavan-codex`.
3. Build settings: production branch `main`, framework preset **Astro**, build command `npm run build`, output directory `dist`, project name `megavan-codex`. Save and deploy.
4. The site is live at `https://megavan-codex.pages.dev`, and every push to `main` rebuilds it in about a minute. Search engines are told not to index it.

## B. Later: lock it behind Google sign-in


About 15 minutes, all free. Do the steps in order. Nothing is public at any point: the site goes live only after step 3 locks it.

Sources: [Cloudflare Pages known issues (securing pages.dev)](https://developers.cloudflare.com/pages/platform/known-issues/), [Google as an identity provider](https://developers.cloudflare.com/cloudflare-one/integrations/identity-providers/google/), [Cloudflare Access free plan](https://www.cloudflare.com/en-au/products/cloudflare-access).

## 1. Cloudflare account and Zero Trust team

1. Sign up free at dash.cloudflare.com.
2. Open **Zero Trust** in the left menu and pick the **Free** plan. It asks for a team name; use `megavan` if it's free. Your sign-in domain becomes `megavan.cloudflareaccess.com`. (It may ask for a card on file; the Free plan costs $0.)

## 2. Google sign-in (Google Cloud Console)

1. Go to console.cloud.google.com and create a project called `Megavan Codex`.
2. **APIs & Services > OAuth consent screen**: choose **External**, app name `Megavan Codex`, your email as support and developer contact. Add your and Tony's Gmail as test users.
3. **APIs & Services > Credentials > Create credentials > OAuth client ID**, type **Web application**:
   - Authorized JavaScript origin: `https://<team>.cloudflareaccess.com`
   - Authorized redirect URI: `https://<team>.cloudflareaccess.com/cdn-cgi/access/callback`
4. Copy the **Client ID** and **Client secret**.
5. In Cloudflare **Zero Trust > Integrations > Identity providers > Add > Google**, paste both, save, then press **Test**.

## 3. Create the site and lock it

1. Cloudflare **Workers & Pages > Create > Pages > Connect to Git**, pick `Chaka015/megavan-codex`.
2. Build settings: production branch `main`, framework preset **Astro**, build command `npm run build`, output directory `dist`. Project name `megavan-codex` (gives `megavan-codex.pages.dev`). Save and deploy.
3. In the Pages project: **Settings > General > Enable access policy**. This first locks the preview links.
4. Select **Manage** on that policy. Under **Public hostname**, delete the `*` in the subdomain so it covers `megavan-codex.pages.dev` itself. Rename the application if it complains. Save.
5. Back in **Settings > General**, select **Enable access policy** again, so previews get their own lock. You should now see two Access applications.
6. On each application's policy: **Action Allow**, **Include > Emails**: your Gmail and Tony's Gmail. Under login methods, tick **Google** (and **One-time PIN** as a backup).
7. Open `https://megavan-codex.pages.dev` in a private window. You should get the Cloudflare sign-in, and only the two Google accounts get in.

From then on, every push to `main` rebuilds the site in about a minute.
