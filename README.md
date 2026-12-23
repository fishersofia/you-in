# You In?

Landing page of the creative social network, transferred from version 87 of the original project. The visual design and interactions are retained.

## Change and publish
1. Open this repository with GitHub Desktop, or open its local folder with Codex.
2. Run `pnpm install --frozen-lockfile`, then `pnpm dev` for preview.
3. Edit `index.html`, `src/landing/style.css`, `src/landing/main.js` or the content files according to the task.
4. Run `pnpm build` and check the result. Commit and push to main. When GitHub Pages is enabled with GitHub Actions, the included workflow builds and publishes the change.

## Before live launch
- Fill in the project-owned Yandex Metrica counter ID and public contact email in `src/landing/site-config.js`, and the approved contact in `public/privacy.html`.
- Ensure the backend allows POST and CORS preflight from the exact published GitHub Pages origin. The existing private waitlist database must stay server-side; never expose or commit submissions.
- Create a JavaScript event goal named `early_access_submit` in Yandex Metrica. The page calls it only after successful backend acceptance and only with analytics consent. No name or email is sent in the goal.
- Enable the workflow in repository Settings → Pages → Source → GitHub Actions. Verify the deployed URL, image loading, form and consent behavior.
