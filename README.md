# Appia Foundation: Governance and Membership

> **Status: DRAFT for Steering Committee review.** Items marked **TO CONFIRM** are listed on the Open questions page (`docs/reference/open-questions.md`).

A member-facing guide for organisations joining Appia, organised around the member journey: **before you join**, **joining** (apply and sign) and **onboarding**, followed by how Appia is governed and reference material. It explains the Appia Membership Agreement Package (JDF v6.0, APPIA 1.0, 2 April 2026) page by page and clause by clause, in plain language.

## Layout

| Path | Contents |
| --- | --- |
| `src/pages/index.js` | Home page: the three-stage journey, "signed as is" rule, the nine joining steps, "Where are you?" and leadership |
| `src/components/JoiningFlow/steps.js` | The nine joining steps, actors and key links (application, registration form, PDF). Edit here; the home and joining pages pick it up. |
| `src/components/PageMap/index.js` | One tile per PDF page of the agreement package |
| `src/components/OrgChart/index.js` | The organisation chart |
| `docs/getting-started.md` | Start here |
| `docs/onboarding/` | Levels and fees, how joining and signing work, after you join, technical orientation |
| `docs/membership-agreement/` | Understanding the agreement, intellectual property, page-by-page walkthrough, and the agreement in detail (Membership Agreement, Project Charter, Working Group Charter and appendices, Appendix C, Sponsorship Agreement) |
| `docs/governance/` | Overview and Steering Committee, Working Groups, decision making |
| `docs/reference/` | FAQ, glossary, open questions |
| `static/files/` | Blank, non-executable Appia Membership Agreement Package |

Pages from the first version of this site (`/docs/faq`, `/docs/onboarding` and so on) redirect to their new addresses, so links already sent in emails keep working.

## Colours

The palette is the Appia brand (navy, blue, teal, amber) at reduced saturation, set in `src/css/custom.css`. Progress colours run amber → teal → steel blue; the function is `progressHue` in `src/components/Visual/index.js`.

## Working locally

```bash
npm install
npm start       # http://localhost:3000/membership_and_governance/
npm run build   # static output in build/; broken links and anchors fail the build
```

## Publishing

Every push to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`. In the repository settings, under Pages, set the source to **GitHub Actions**. The site is then at https://appia-foundation.github.io/membership_and_governance/.

## Conventions

- British English, UK date formats.
- Roles, not names.
- Clause references are to the non-executable package. The executed documents control.
- The draft banner is in `src/theme/DocItem/Content/index.js`. Remove it there once the guide is approved.
