# Water Resource Site

Static multi-page website built with plain HTML, CSS, and TypeScript.

This project is a customized site based on the visual style of the Nature-based Solutions Initiative page. It now includes:

- a homepage for `CIROH-NbS InEvalTool`
- a shared navigation and footer across pages
- a `Partners` dropdown menu
- a `Tool` navigation page
- a customized contact/footer section for UH Manoa / Oleson Lab

## Weekly Progress

Use this section to record what was completed each week.

### Week 1

- Built the website template and shared multi-page layout
- Customized navigation labels and project-specific buttons
- Added the `Partners` dropdown menu and section-based navigation
- Built and formatted the `Partners` page content
- Replaced the homepage hero image with the project image
- Updated the footer contact information and organization labels

### Week 2

- Built a frontend prototype for the `Tool` page with chatbot-style interaction
- Added a clickable flood map module to the homepage for future data overlays
- Expanded the homepage layout to support a wider interactive map section
- Refined the map styling to better match the site’s visual language
- Polished the shared footer styling and applied it consistently across pages

### Week 3

- Added a first-visit homepage persona modal with role-based cards and a manual reopen entry in the navigation
- Built the new `Evaluate` page and connected the `Researcher / evaluator` persona flow to it
- Added the upper `Evaluate` hero section, action buttons, and program metric cards
- Built the `Evaluation Toolkit — 8 Steps` section and connected the page flow to it
- Created a separate `Case Studies` page and updated navigation links to point to it
- Built the case studies layout with left-side filters and a right-side results/map area

### Week 4

- Connected the case studies filters to real data from `Oahu_public_data.xlsx`
- Grouped and normalized `FieldName`, `AnswerType`, `DataType`, and `Definition` values for cleaner browsing
- Added interactive case study result rendering and a first map integration on the `Case Studies` page
- Reworked the `Evaluate` page into a step-based flow with a `Ready?` transition, Step 1 intake form, and generated Step 1 summary
- Redesigned the `Partners` page into a single-page scroll experience with summary sections, restored partner lists, and a right sidebar newsletter block
- Refined typography, spacing, cards, and shared styling to better align the `Partners` and `Evaluate` pages


## Tech Stack

- HTML
- CSS
- TypeScript

The site is static and has no runtime framework. TypeScript source files are compiled to browser-ready JavaScript before deployment. On Vercel, the contact form also uses a standalone serverless function.

## Development

Install the development and test dependencies:

```bash
npm ci
npm ci --prefix tooling/react-prototype
python3 -m venv .venv
.venv/bin/python -m pip install -r scripts/requirements-hcdp.txt
```

The maintained browser source lives in `src/`. Compiled files are written to `assets/js/` so the existing static HTML pages and GitHub Pages deployment continue to use the same script URLs.

```bash
npm run typecheck  # Check the static site, contact endpoint, and React prototype
npm run build      # Compile src/*.ts to assets/js/*.js
npm test           # Run TypeScript checks and the contact and Python test suites
npm run check      # Type-check, build, and run all tests
```

After changing a static-site TypeScript file in `src/`, run `npm run build` and include the corresponding generated `assets/js/` update with the source change.

The shared `src/landing-theme-init.ts` script is loaded from the document head, before the page renders, so the saved light theme is restored without waiting for the main script.

The React map prototype (`app/map/page.tsx` and `components/DataDrivenMap.tsx`) is checked through `tsconfig.react-prototype.json` with its own locked dependencies under `tooling/react-prototype/`. It does not emit JavaScript or participate in static-site deployment. Use `npm run typecheck:prototype` to check it alone, or `npm run typecheck:static` to check only `src/`.

### Enable the contact form on Vercel

The **Join us** form posts to `/api/contact`. The function sends a plain-text notification through [Resend](https://resend.com/docs/api-reference/emails/send-email), with the visitor’s email as the reply-to address. It does not maintain a mailing list. Until the function is configured, visitors can copy the address using **or email us**. Static-only hosts do not run the function.

1. [Verify a sender domain](https://resend.com/docs/dashboard/domains/introduction) in the Resend account approved for the site and create an API key with sending access.
2. In the Vercel project’s [environment settings](https://vercel.com/docs/environment-variables), set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (an address on the verified domain), and `CONTACT_TO_EMAIL` (the new mailbox designated for submissions). Keep the API key server-side. Do not add it to HTML or commit it.
3. Redeploy after saving the settings. To verify delivery, submit a test from an authorized deployment and confirm that it arrives in the configured mailbox. `npm run test:contact` tests the function with a simulated provider and sends no real email.

### Preview the React map locally

The preview requires Node.js 20.9 or later. From the repository root, install the isolated preview dependencies and start the preview:

```bash
npm ci --prefix tooling/react-prototype
npm run preview:prototype
```

Open [http://127.0.0.1:8766/map](http://127.0.0.1:8766/map). If that port is busy, run `npm run preview:prototype -- --port 8767` and open the URL printed by the command. Press Ctrl+C to stop. The preview copies the prototype into a temporary directory at startup, so restart it after editing either source file. No preview files are generated in the static site.

1. Confirm the map shows four region boundaries and the sidebar prompts you to select a region. The OpenStreetMap basemap tiles require internet access.
2. Hover over a region. Its border should thicken and its name should appear.
3. Click a region, then select a different one. The popup should show the selected name and risk score, and the sidebar should update to the same region. North Harbor has a risk score of 24.
4. Click South Creek to verify the no-data view. Close the popup and click the region again to confirm it reopens.

## Project Layout

```text
waterresources/
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── images/
│   │   └── partners-tool-demo.png
│   └── js/
│       └── main.js                 # generated browser output
├── src/
│   ├── globals.d.ts                # shared browser and domain types
│   └── main.ts                     # maintained TypeScript source
├── pages/
│   ├── about.html
│   ├── bibliography.html
│   ├── case-study-platform.html
│   ├── conferences.html
│   ├── education.html
│   ├── evidence-tool.html
│   ├── join-us.html
│   ├── knowledge-hub.html
│   ├── nbs-guidelines.html
│   ├── news.html
│   ├── outputs.html
│   ├── privacy-policy.html
│   ├── partners.html
│   ├── strategic-partners.html
│   ├── support.html
│   ├── team.html
│   ├── technical-partners.html
│   └── tool.html
├── index.html
├── README.md
└── .gitignore
```

## Main Pages

- `index.html`: homepage
- `pages/partners.html`: Partners page
- `pages/tool.html`: Tool page
- `pages/evidence-tool.html`: CIROH-NbS InEvalTool placeholder page

## Navigation Notes

The top navigation includes:

- Partners
- Outputs
- Education
- Team
- News
- About
- Join Us
- Tool
- Support

The `Partners` menu includes a dropdown with:

- Strategic partners
- Technical partners
- aina group

These dropdown items currently jump to sections inside:

- `pages/partners.html`

## Partners Page

The Partners page currently contains three sections:

- Strategic partners
- Technical partners
- aina group

Each section includes an overview, the partners’ roles, and the associated partner list.

## Tutorial: How to Open and View This Website

This project is a static website. That means there is nothing to install just to view it.

If someone has no coding experience, use the steps below.

### Easiest Way: Download ZIP from GitHub and Open It

1. Open the GitHub repository in a browser:
   [Water-Resource-Site](https://github.com/xiaoyugan-777/Water-Resource-Site)
2. Click the green `Code` button.
3. Click `Download ZIP`.
4. Wait for the ZIP file to finish downloading.
5. Find the ZIP file in the `Downloads` folder.
6. Double-click the ZIP file to unzip it.
7. Open the unzipped folder named something like `Water-Resource-Site-main`.
8. Find the file named `index.html`.
9. Double-click `index.html`.
10. The website should open in the browser.

### Better Way: Open It with a Local Server

This method is better because navigation and images usually behave more reliably.

1. Download the project using the ZIP steps above.
2. Open the unzipped project folder.
3. Open Terminal.
4. Type `cd ` and then drag the project folder into the Terminal window.
5. Press `Enter`.
6. Run:

```bash
python3 -m http.server 8000
```

7. Open a browser and go to:

```text
http://localhost:8000
```

8. You should now see the homepage.

### For People Who Already Know Git

They can also use:

```bash
git clone https://github.com/xiaoyugan-777/Water-Resource-Site.git
cd Water-Resource-Site
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

### If the Website Does Not Open

- Make sure the file you open is `index.html`
- Make sure you are inside the correct project folder
- If `python3` does not work, Python may not be installed
- If the browser shows an old version, refresh the page

## Footer / Contact

The footer is currently customized to:

- Oleson Lab
- Department of Natural Resources and Environmental Management at UH Manoa
- 1910 East-West Rd Room 101
- Honolulu, HI 96822
- `koleson@hawaii.edu`

Copyright text:

- `© 2026 Oleson Ecological Economics Lab, UH Manoa`

## GitHub Workflow

Typical update flow:

```bash
git add .
git commit -m "Describe your change"
git push
```

Repository:

- [Water-Resource-Site](https://github.com/xiaoyugan-777/Water-Resource-Site)

## Deploy with GitHub Pages

1. Push the latest code to `main`.
2. Open the repository on GitHub.
3. Go to `Settings` -> `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select branch `main`.
6. Select folder `/ (root)`.
7. Save.

GitHub will then provide a public Pages URL.

## Original design references

The original CIROH-NbS collaboration poster is preserved in the repository as a design and content reference, even though it is no longer displayed as the homepage hero:

[View the original poster at full size](./assets/images/partners-tool-demo.png)

![Original CIROH-NbS collaboration poster](./assets/images/partners-tool-demo.png)

## Notes

- The published site is fully static and does not require Node.js or npm at runtime.
- Local development requires Node.js and npm to type-check and compile the TypeScript source.
- Several pages are still placeholders and can be filled with final content later.
