# MakerVault | Build Planner

CSC 436 — Project 2: React Fundamentals

A local, responsive maker project planner with a silver and translucent blue Y2K interface. No images, accounts, external APIs, or backend. State is in memory: reloading the page clears the current build. Currency is USD.

## Run locally

1. Install Node.js 22 (22.12 or newer) and Git if you do not have them.
2. Extract the ZIP into a folder. Open that folder in VS Code and open a terminal there (the folder containing `package.json`).
3. Run `npm install` to download dependencies. This creates `package-lock.json`; commit it along with your source files. On the next stage, run `npm install` again if needed.
4. Run `npm run dev` and open the local URL shown in the terminal (usually http://localhost:5173).
5. To stop the server, press Ctrl+C.

For a production check, run `npm run build`, then `npm run preview`, and open the URL it prints. The generated `dist/` folder is not committed.

## Git and Netlify

These ZIPs are cumulative snapshots, not a Git repository. Use a single new repository for Project 2, rather than overwriting Project 1. Read the code, make any changes you want, and test each stage before you commit it. Do not fabricate dates or present generated code as independently authored. Follow your course's AI rules and be ready to explain every line.

For the first stage, initialize Git (`git init`), then run `git add .` and commit. For the next stages, extract to a separate temporary folder and copy all files (including hidden files) over the existing project. Keep the original `.git` directory and `package-lock.json`; do not nest another project folder. Stop the dev server before copying. Review `git diff`, run the app, and commit the changes. Use `git status` to see what will be included.

Once the final stage works, create a GitHub repository and follow GitHub's instructions to add your remote and push. In Netlify, import that repository, choose the branch you pushed, set the build command to `npm run build` and the publish directory to `dist`. Leave the base directory blank if `package.json` is at the repository root. `netlify.toml` already contains those settings and Node 22. Deploy, then test the live page in an incognito window. No deployment has been performed for you.

**Live URL:** Not deployed yet — replace this line with your actual Netlify URL and commit the README update. Submit your GitHub repository URL and live Netlify URL in Brightspace.

## Stage 2 — Material management

Suggested commit: `add material creation editing and removal`

Includes Stage 1 layout and controlled settings. `App` now owns the materials array. `MaterialForm` owns its draft inputs, `MaterialList` renders the array, and `MaterialRow` owns temporary edit fields. `BuildSummary` also receives the material count. Stable IDs are assigned when adding using a `useRef` counter, and array updates use spread, map and filter rather than mutation.

Test: add a material with quantity 2 and price 12.50; edit its quantity and save; cancel another edit; add a second row and remove the first. Confirm the other row stays intact and the count updates. Remove the last row to see the empty state. Invalid negative prices, zero quantities and blank fields must not be accepted. Budget calculations arrive in Stage 3.

## Verification performed

Passed: All stage 1 checks, add/edit/save/cancel/remove, stable remaining row, material count, zero quantity rejection, empty state, mobile at 375px and 320px, and no runtime console errors.

The source was transpiled offline and exercised in Chromium using the locally available React 19.1.1 runtime. The npm registry was unreachable in the test environment, so `npm install`, the Vite dev server, and the actual Vite production build could not be verified. Run the local and production checks above on your machine before committing and deploying. The offline test harness is not part of the application.
