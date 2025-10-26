FynprintRevamp — Run locally (Windows)

This README explains how to run the app locally on Windows (cmd.exe / PowerShell / WSL), which URL/file to open in Chrome, and basic troubleshooting.

Prerequisites
- Node.js (recommended: Node 18+). Install from https://nodejs.org/
- npm (comes with Node)

Quick start (cmd.exe)
1. Open a Command Prompt and change to the project root (where package.json is):

    cd /d "C:\Users\Dell\Downloads\FynprintRevamp\FynprintRevamp"

2. Install dependencies:

    npm install

3. Start the dev server (uses Vite middleware + the Express server):

    npm run dev

4. Open Chrome and go to:

    http://localhost:5000

Which file is served in the browser?
- You should open the URL above. The server serves the client `index.html` via Vite in development. Do NOT try to open `client/index.html` directly in the file system — modern ES imports and Vite middleware require running the dev server.

Alternate start (cmd.exe, without relying on package.json script):

    set "NODE_ENV=development" && npx tsx server/index.ts

(Change the port if you want: add `&& set "PORT=3000"` before the npx command.)

PowerShell alternative:

    $env:NODE_ENV = "development"; npx tsx server/index.ts

WSL / Git Bash:

    NODE_ENV=development npx tsx server/index.ts

Build and run production bundle

1. Build:

    npm run build

2. Start:

    npm start

Then open http://localhost:5000 (or the port you set in PORT env)

Notes
- The server storage implementation (`server/storage.ts`) uses in-memory storage (`MemStorage`). Data is not persisted across server restarts.
- In development the Express server uses Vite middleware to serve and hot-reload the React client; the server listens on the port given by the `PORT` environment variable (default 5000).

Vulnerability note
- A static scan flagged the `vite` dependency with a Windows path traversal/deny bypass warning. This is a vulnerability advisory, not a compile error. To remediate, update `vite` to a patched version after verifying compatibility:

    npm install --save-dev vite@latest

Then re-run `npm install` and `npm run dev` and test the app. If updating breaks other packages, you can check `npm audit` or pin a specific newer version instead of `latest`.

Troubleshooting
- "Command not found: tsx" — run `npm install` and retry, or use `npx tsx server/index.ts`.
- If `npm run dev` fails due to environment variable syntax on Windows, we updated `package.json` to use `cross-env`. If `cross-env` is missing, re-run `npm install`.
- If port is already in use, set `PORT` to another value before starting the server.
- If installations fail, delete `node_modules` and `package-lock.json`, then `npm install`.

If you run the commands and paste the terminal output here, I will help diagnose and fix any remaining errors.

