# Opportunity Home — AI Housing Stability Dashboard (Prototype)

A design prototype exploring how an AI-assisted housing stability dashboard could
present household risk signals to a public housing authority.

---

## ⚠️ This is a demonstration prototype using synthetic data

**Every number in this application is fabricated.** Risk scores, household counts,
occupancy rates, exit trends, property names, and the AI assistant's responses are
all invented for the purpose of demonstrating a user interface.

- **No real resident, household, or tenancy record is represented.**
- **Property names are real Opportunity Home developments, but every figure shown
  against them is invented.** No risk score, household count, occupancy rate, or
  "leading driver" here reflects the actual condition of any named property.
- **No real model exists.** References to "model v2.4.1" and its scores describe a
  hypothetical system, not a deployed or validated one.
- Nothing here should be cited as a finding, a statistic, or evidence about housing
  outcomes in San Antonio or anywhere else.

This repository demonstrates *interface design only*. It performs no analysis.

## Affiliation and trademark

This is an independent prototype and is **not an official Opportunity Home San Antonio
product**, nor is it endorsed by or affiliated with the organization.

The Opportunity Home name and logo are trademarks of Opportunity Home San Antonio.
The icon mark in the sidebar is a hand-redrawn vector approximation, included to
illustrate how the interface might be branded. It is not the official artwork.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Recharts

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | Description |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |

## Notes on the interface

- **Accessible color.** The risk ramp is a five-step ordinal blue scale checked for
  contrast against the card surfaces in both light and dark themes. Band position —
  not hue alone — carries the ordering, and every chart has a table view alternative.
- **Theming.** Light and dark are designed separately rather than inverted. Chrome
  runs a three-step surface ladder (sidebar / page plane / card) whose ordering flips
  between themes so the sidebar stays legible in both.
