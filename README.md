# Raatkaril Site (Public GitHub Pages)

Public website and store-policy pages for **Raatkril Study Journal** (`https://raatkril.in`).
Keep your **app source code** in a separate **private** GitHub repository.

## Files Included
- `index.html` — Landing page with Android (`.apk`) and Windows (`.exe`) download buttons
- `privacy-policy.html` — Privacy Policy (Google Play & Microsoft Store)
- `terms.html` — Terms of Use
- `support.html` — Support, FAQ & Contact
- `data-deletion.html` — Data Deletion Instructions (Google Play Data Safety)
- `404.html` — Not found page
- `site.css` — Shared styling for support/legal pages
- `CNAME` — Custom domain (`raatkril.in`)
- `.nojekyll` — Serve static files directly on GitHub Pages
- `downloads/` — Put `raatkril-journal.apk`, `raatkril-journal-setup.exe`, and optional `timelapse.mp4` here

> **Note on file size:** GitHub limits individual files in a repo to **100 MB**. If your `.exe` or `.apk` is larger than 100 MB, upload them as a **GitHub Release** on this public repo and update the two download links in `index.html`.

## Setup Steps
1. Create a **public** GitHub repository (e.g. `raatkaril-site`) and upload everything in this folder.
2. Create a **private** GitHub repository (e.g. `raatkaril-journal`) for your app code (`raatkaril-journal` folder).
3. In the public repo go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: `main` / `/ (root)` → **Save**
4. When your domain goes live tomorrow, add these DNS records at your domain registrar:
   - **A records** for `@` pointing to:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **CNAME record** for `www` pointing to `<your-github-username>.github.io`
5. Back in **Settings → Pages**, enter `raatkril.in`, wait for DNS check to pass, and enable **Enforce HTTPS**.

## Store Listing URLs
- Website / Download: `https://raatkril.in/`
- Privacy Policy: `https://raatkril.in/privacy-policy.html`
- Terms of Use: `https://raatkril.in/terms.html`
- Support: `https://raatkril.in/support.html`
- Data Deletion: `https://raatkril.in/data-deletion.html`
