# AVX GROUP website

Single-page React/Vite site for AVX GROUP. Tailwind CSS, Motion and Lucide React are used in the frontend. Hosting needs no backend, database or paid domain.

## Local setup and checks

Use Node.js 22.23.4 (pinned in `.node-version`). Run these commands from this folder:

```bash
npm ci
npm run dev
npm run test
npm run lint
npm run build
```

On Windows PowerShell, use `npm.cmd` in place of `npm` if script execution policy blocks `npm.ps1`. Vite prints the local preview URL. `dist/` contains the deployable static files and is intentionally excluded from Git.

## Business contact and enquiry flow

The public email is configured in `src/lib/site.ts`: `avxgroup1234@gmail.com`. The enquiry form collects name, reply email, company, service, estimated budget and project description, then prepares a `mailto:` draft. The visitor reviews and sends it from their email app. The site does not store the details or claim that an enquiry was received. A direct email link provides a fallback. No placeholder WhatsApp number is published.

UpChat is labelled as an AVX GROUP product in active development. Previous implementation work is described with a verification caveat. No client results, app screenshots or download links are invented.

## Prepare a GitHub repository

This folder is the repository root. Create an empty repository on GitHub (for example `avx-group-website`) without adding a GitHub README or `.gitignore`. Then, in PowerShell from this folder:

The local `main` branch and initial commit are already prepared. If Git on this Windows machine reports `detected dubious ownership` (the folder was created by an Administrator process), trust this exact project folder once before running the commands below:

```powershell
git config --global --add safe.directory "C:/Users/Lenovo/Documents/Codex/2026-12-08/act-as-a-senior-frontend-engineer/outputs/avx-group"
```

```powershell
git remote add origin https://github.com/YOUR_USERNAME/avx-group-website.git
git push -u origin main
```

Replace `YOUR_USERNAME` and repository name with the values shown on GitHub. Git may open a browser for authentication. Do not put a personal access token into the repository or chat. The repository may be private; the deployed website will still be public.

## Deploy for free on Cloudflare Pages

1. Sign in to Cloudflare and open **Workers & Pages**.
2. Choose **Create application** → **Continue to Pages** → **Import an existing Git repository**.
3. Connect GitHub if prompted, grant access to the repository, select it and choose **Begin setup**.
4. Use these settings:

   | Setting | Value |
   | --- | --- |
   | Framework preset | React (Vite) |
   | Production branch | `main` |
   | Root directory | Repository root (leave blank or `/`) |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

5. Choose a Pages project name, then deploy. Cloudflare provides a public `https://PROJECT.pages.dev` URL. No custom domain is needed.
6. Once the actual URL is known, open **Settings → Variables and Secrets** and set the build variable `SITE_URL` to `https://PROJECT.pages.dev` (without a trailing path). Trigger a new deployment. This generates the canonical URL, Open Graph URL and sitemap for the real address. When a custom domain is added later, update `SITE_URL` and redeploy.

Cloudflare's Node version is pinned by `.node-version`. `public/_headers` adds basic security headers and long-lived caching for fingerprinted assets. No `localhost` URL is embedded in the production source or build.

After deployment, open the public URL on desktop and mobile, test the navigation and email links, confirm `robots.txt` and `sitemap.xml`, and inspect the Cloudflare build log if a deployment fails. Subsequent pushes to `main` deploy automatically. To revert a bad release, revert the Git commit and push the revert.
