# Linguaforge Deployment

Linguaforge is a Next.js app and can be deployed as a real public web app on Vercel, Netlify, Render, Railway, or any Node.js host.

## Current Production Status

The app currently stores learner progress in browser `localStorage`. This is fine for a public beta, but it means:

- users can use the app without accounts
- progress stays on the same browser/device
- clearing browser data removes progress
- progress does not sync across devices

For a full production learning platform, add authentication and a database later.

## Recommended Hosting: Vercel

Vercel is the simplest deployment target for this Next.js app.

1. Create a GitHub repository.
2. Push this project to GitHub.
3. Create a Vercel account.
4. Import the GitHub repository in Vercel.
5. Keep the default Next.js settings:
   - Install command: `npm install`
   - Build command: `npm run build`
   - Start/output: Vercel auto-detects Next.js
6. Deploy.

## Local Production Check

Run these before deploying:

```powershell
npm run validate:content
npm run typecheck
npm run lint
npm run build
```

All four should pass before publishing.

## Optional Custom Domain

After the first deployment, add a custom domain in the Vercel project settings and follow Vercel's DNS instructions.
