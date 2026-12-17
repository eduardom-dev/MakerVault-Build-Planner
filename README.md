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

## Stage 3 — Budget and live totals

Suggested commit: `add live budget totals and overspending warning`

All earlier features are included. Enter a build name, select a category, set a budget and add materials with whole-number quantities and unit prices. Edit or remove any row; saved changes immediately update the total, remaining budget and budget bar. Draft edits are not counted until saved. A blank budget is treated as $0, free materials are allowed, and negative prices or quantities are not allowed. The bar is capped at 100% visually, while the label can exceed 100%. Amounts are calculated in integer cents to avoid ordinary floating-point currency errors.

## Component tree and React concepts

```text
App (buildName, category, materials, budget)
├── Header
├── BuildSettings (values and change callbacks)
├── MaterialList (materials and callbacks)
│   ├── MaterialForm (controlled draft inputs)
│   └── MaterialRow (one per material, edit draft state)
├── BuildSummary (name, category, count)
├── BudgetPanel (calculated budget and total)
└── Footer
```

- **Components:** Seven separate component files plus `BudgetPanel` (eight components in `src/components/`); `App` is the ninth component.
- **Props:** `BuildSettings`, `MaterialList`, `MaterialForm`, `MaterialRow`, `BuildSummary` and `BudgetPanel` all receive and use props.
- **State:** `App` has four independent `useState` values. Inputs in the add and edit forms also have local state.
- **Lifted state:** `App` passes shared build details to the settings and summary; the materials array drives both the list and the budget calculations.
- **Controlled inputs:** Each input uses `value` and `onChange`; the category is a controlled select.
- **Lists and keys:** Material rows use `map` and an ID assigned once when the material is added. A `useRef` counter keeps the next ID across renders. Array indexes are not used as keys.
- **Conditional rendering:** Empty list, edit mode, fallback build name, and budget warning depend on state.
- **Derived data:** `reduce` adds line costs; `BudgetPanel` receives the results as props. No extra state is used for totals, so totals cannot drift out of sync.
- **Styling:** CSS Grid lays out the workspace and forms, Flexbox arranges buttons and row elements, and media queries stack the layout on smaller screens. No image assets are needed.

Run `npm test` for the included currency calculation tests (Node’s built-in test runner).

## Manual test checklist

1. Set the build name to `LED display` and category to Electronics; confirm the summary matches.
2. Set budget to 50. Add `LED strip`, quantity 2, unit price 12.50. Total $25.00, remaining $25.00, bar 50%.
3. Add `Controller`, quantity 1, unit price 30.00. Total $55.00, warning $5.00 over budget, bar full, label 110%.
4. Edit Controller to 20.00 and save. Total $45.00, remaining $5.00, warning disappears.
5. Cancel an edit; confirm totals do not change. Remove LED strip; total $20.00. Remove Controller; total $0.00 and empty state appears.
6. Check blank budget, zero budget, free material, exact budget and invalid values (empty name, negative price, zero quantity). Try the mobile viewport and keyboard navigation.
7. Check for browser console errors; run `npm run build` and `npm run preview` before submitting.

## Verification performed

Passed: All stage 2 checks, 50% budget, 110% overspending warning and capped bar, totals after editing and removal, exact budget, zero and blank budget, free material, responsive layout, and no runtime console errors. Two Node currency calculation tests passed.

The source was transpiled offline and exercised in Chromium using the locally available React 19.1.1 runtime. The npm registry was unreachable in the test environment, so `npm install`, the Vite dev server, and the actual Vite production build could not be verified. Run the local and production checks above on your machine before committing and deploying. The offline test harness is not part of the application.
