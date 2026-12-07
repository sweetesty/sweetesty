<img src="assets/header.svg" alt="Ajanaku Queen Esther — Full-stack & mobile developer" width="100%" />

<p align="center">
  <a href="https://my-portfolio-website-taupe-mu.vercel.app"><img src="https://img.shields.io/badge/Portfolio-1F5E4B?style=for-the-badge&logoColor=white" alt="Portfolio" /></a>
  <a href="mailto:estherolukorede12@gmail.com"><img src="https://img.shields.io/badge/Email-B8720E?style=for-the-badge&logoColor=white" alt="Email" /></a>
  <img src="https://img.shields.io/badge/Abuja,%20Nigeria-2B5C8A?style=for-the-badge&logoColor=white" alt="Abuja, Nigeria" />
</p>

---

## What a team can evaluate quickly

| | |
|---|---|
| **Role** | Full-stack & mobile developer |
| **Frontend** | React 18/19, Next.js, TypeScript, Tailwind, Framer Motion, ShadCN — responsive, animated, accessible |
| **Backend** | Node.js, Express, Supabase, PostgreSQL, MongoDB — REST APIs, auth, real-time, row-level security |
| **Mobile** | React Native (Expo), Flutter/Dart, Telegram Mini Apps — shipped to Android and Telegram |
| **Shipped** | E-commerce · marketplaces · social · real estate · LMS · booking · real-money fintech |

I work across the whole stack — the interface people touch and the services behind
it — and I like the problems where both halves have to agree.

---

## Signal

<img src="assets/signal.svg" alt="Contributions, merged pull requests, commits and repositories contributed to" width="100%" />

<sub>Regenerated daily from the GitHub API by
[`.github/workflows/stats.yml`](.github/workflows/stats.yml) — not typed in by hand, and
every figure is on this profile.</sub>

---

## Selected work

Most of this is client work in private repositories — so these are the **live
products**, which you can open.

### [Lokal Shops](https://lokalshops.co.uk/) — UK local-commerce marketplace
`React · TypeScript · Supabase · Stripe · PGlite` — **258 of 595 commits**, ~22 months

Independent merchants and nearby customers across storefronts, bookings, delivery,
messaging and loyalty. Full-stack, frontend through to database:

- **Stripe subscription billing end to end** — tiered plans, checkout, billing portal,
  entitlements resolver, server-side quota enforcement
- **Merchant App Store** with atomic install/uninstall RPCs, eligibility enforced at
  the database boundary
- **Loyalty points and rewards** on a real transaction ledger — multi-currency
  earn/redeem with checkout redemption
- Webhook hardened against **duplicate and out-of-order events** — stale states,
  double-subscribe races, billing-interval drift
- Resolved production audit findings (XSS, arbitrary-recipient abuse, over-broad
  grants) and left **automated security regression tests in CI**

### [AutoGo](https://www.autogo.ng/) — car rental platform, Abuja
`React · Tailwind · JavaScript · Flutter · Dart`

Rental and hire for individuals and businesses, with flexible rental periods and
vehicle selection — plus **two separate Flutter apps**, one for customers and one for
partner operators.

### Poker Wealth — real-money poker, Telegram & React Native
`React Native · TypeScript · Node.js · USDT/TRC-20 · AWS KMS` — **247 of 670 commits**,
largest contributor

Four services: mobile client, real-time game server, web frontend, and a Financial
Core settling USDT on TRON. Live multiplayer tables over WebSockets, a double-entry
ledger in integer micro-units, HD-derived deposit addresses with a confirmation-gated
chain watcher, and Telegram auth via HMAC-validated `initData`. I wrote ~50 of the
test files.

### [Dan Lami Real Estate](https://danlamirealestate.com/) — luxury property platform
`React · Next.js · Tailwind` — **32 of 40 commits**, largest contributor. Premium
listings, signature developments, investment advisory, consultation booking.

### Love Meet — social matching on Telegram
`React · TypeScript · Supabase · Telegram Mini Apps` — **52 of 184 commits**.
Telegram WebApp `initData` exchanged server-side for a Supabase session, deep-link
routing between surfaces, social feed, push permissions, in-feed advertising.

### Also live
[Vibea](https://vibea-social-hub.vercel.app/) — social feed, stories, real-time DMs ·
[Foodie](https://foodie-hub-bay-ten.vercel.app/) — ordering with Paystack ·
[Opulent Threads](https://opulent-threads-ten.vercel.app/) — commerce with Paystack ·
[Classmate Connect](https://classmate-connect.vercel.app/) — QR attendance ·
[Healing Hearts](https://healing-hearts-two.vercel.app/) ·
[Trading Platform](https://trading-platform-flax.vercel.app/) ·
[GameNova](https://game-website-lemon.vercel.app/) ·
[Cool Flow Digital](https://cool-flow-digital.vercel.app/) ·
StudyCompanion — React Native, Android build on Expo

→ Full case studies, with features and stacks, at
**[my portfolio](https://my-portfolio-website-taupe-mu.vercel.app/projects)**

---

## Open source

**132 merged pull requests across 24 repositories** — my own, client orgs, and external
open-source projects. A sample of the external ones:

| Project | Language | What |
|---|---|---|
| [ILN-Smart-Contract](https://github.com/Invoice-Liquidity-Network/ILN-Smart-Contract) | Rust | Invoice Liquidity Network — Soroban smart contracts, 4 merged PRs |
| [stellarspend-contracts](https://github.com/stellarspend/stellarspend-contracts) | Rust | Stellar payments contracts, 2 merged PRs |
| [SubTrackr](https://github.com/Smartdevs17/SubTrackr) | TypeScript | Subscription tracking, 4 merged PRs |
| [flowfi](https://github.com/LabsCrypt/flowfi) | TypeScript | DeFi tooling, 4 merged PRs |
| [Shelterflex monorepo](https://github.com/Shelterflex/monorepo) | TypeScript | 4 merged PRs |
| [mobile-money](https://github.com/sublime247/mobile-money) | TypeScript | 3 merged PRs |
| [stellar-bounty-board](https://github.com/ritik4ever/stellar-bounty-board) · [Traqora](https://github.com/Traqora/Traqora) · [akkuea](https://github.com/akkuea/akkuea) · [OFFER-HUB](https://github.com/OFFER-HUB/offer-hub-monorepo) · [carbon-scribe](https://github.com/CarbonScribe/carbon-scribe) | TypeScript | 1–2 merged PRs each |

Working in other people's codebases — to their conventions, through their review — is
a different skill from building your own, and it is the one that transfers to a team.

---

## Technical toolkit

<img src="assets/stack.svg" alt="TypeScript 64%, JavaScript 20%, PL/pgSQL 5%, PHP and Laravel 4%, Python 2%, Dart 1%" width="100%" />

**Frontend** — React 18/19 · Next.js · Vite · TypeScript · Tailwind · Framer Motion ·
ShadCN UI · React Router · responsive and mobile-first

**Backend** — Node.js · Express · **PHP / Laravel** · Supabase · PostgreSQL · PL/pgSQL ·
MongoDB · REST APIs · authentication & RBAC · Row Level Security · WebSockets ·
Stripe · Paystack

**Mobile** — React Native (Expo) · Flutter / Dart · Telegram Mini Apps

**Also shipped** — Rust (Soroban / Stellar smart contracts) · Python (trading automation)

**Tooling** — Git · Jest · Vitest · GitHub Actions · Vercel · Netlify · Sentry · zod

---

## How I work

- **Across the stack, not either side of it.** Most of the bugs worth finding live
  where the interface and the service disagree about what happened.
- **Claim only what was checked.** "Tests pass" is not "it works" — I say which I did.
- **Verify what code does, not what a document says it does.** I have worked in a
  codebase whose handoff notes described security controls as enforced that nothing had
  implemented.
- **Enforce invariants in the database, not in a route handler.** A unique index means
  a duplicate *cannot* be inserted. A check in one code path is bypassed by the next
  code path someone adds.
- **Commit messages name the symptom a user would report**, not the diff.
  *"A verified host, sent back to 'a bit about you' every time"* is findable in a year;
  *"fix onboarding bug"* is not.

---

<img src="assets/cta.svg" alt="Open to full-stack and mobile roles" width="100%" />
