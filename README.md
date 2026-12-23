# Appia Foundation: Governance and Membership

> **Status: DRAFT, 23 December 2026.** Items marked **[TO CONFIRM]** are still being checked.

A lightweight, member-facing site for organisations looking to join Appia: how Appia is governed, what your organisation agrees to, how joining works, onboarding, and membership benefits. Modelled on the structure of the Margo governance page, with the same Docusaurus setup and look as [governance_and_process](https://github.com/appia-foundation/governance_and_process) and [Membership-Support](https://github.com/appia-foundation/Membership-Support).

The home page leads with the three-step journey: **understand the agreement**, **start your journey** (apply online), **onboard** (once the agreement is signed).

## Layout

| Path | Contents |
| --- | --- |
| `src/pages/index.js` | Home page: the three-step journey, key notices, section cards. Links (application, registration form, PDF) are constants at the top. |
| `docs/governance.md` | How Appia is governed: Steering Committee, decisions, Working Groups, IP framework, approval path |
| `docs/what-you-agree-to.md` | The Membership Agreement Package in plain English, for legal teams. Non-negotiable. |
| `docs/how-joining-works.md` | Application, DocuSign, countersignature, invoicing |
| `docs/onboarding.md` | Registration form, approved domains, groups, community links |
| `docs/membership-benefits.md` | Levels, fees and what each level gives |
| `docs/faq.md` | Short answers |
| `static/files/` | Blank, non-executable Appia Membership Agreement Package (JDF v6.0, APPIA 1.0, 2 April 2026) |

## Working locally

```bash
npm install
npm start       # http://localhost:3000/membership_and_governance/
npm run build   # static output in build/
```

## Publishing

Every push to `main` builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`. In the repository settings, under Pages, set the source to **GitHub Actions**. The site is then at https://appia-foundation.github.io/membership_and_governance/.

## Conventions

- British English, UK date formats.
- Roles, not names.
- Clause references are to the non-executable package. The executed documents control.
- The draft banner is in `src/theme/DocItem/Content/index.js`. Remove it there once the content is agreed.
