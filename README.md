<img src="assets/header.svg" alt="Ajanaku Queen Esther — Full-stack engineer, web and mobile" width="100%" />

<p align="center">
  <a href="https://my-portfolio-website-taupe-mu.vercel.app"><img src="https://img.shields.io/badge/Portfolio-1F5E4B?style=for-the-badge&logoColor=white" alt="Portfolio" /></a>
  <a href="mailto:estherolukorede12@gmail.com"><img src="https://img.shields.io/badge/Email-B8720E?style=for-the-badge&logoColor=white" alt="Email" /></a>
  <img src="https://img.shields.io/badge/Abuja,%20Nigeria-2B5C8A?style=for-the-badge&logoColor=white" alt="Abuja, Nigeria" />
</p>

---

## What a team can evaluate quickly

| Role fit | What I build | Where the depth is |
|---|---|---|
| Mid-level full-stack — web & mobile | Payment settlement, ledgers, booking engines, live multiplayer state | PostgreSQL, TypeScript, Next.js, Node, Paystack |

I build the parts of a product where being wrong is expensive. Most of my last two
years has been on systems that move real money.

---

## Signal

<img src="assets/signal.svg" alt="1,355 commits authored across 30+ repositories, 108 SQL migrations shipped, 5 repositories led as top contributor" width="100%" />

Every number there is reproducible — `git shortlog -sne` in the repositories, and
`ls supabase/migrations | wc -l` for the migrations. I would rather publish a figure you
can check than one you have to take on trust.

---

## Selected work

### Perch — accommodation marketplace, Nigeria-first
**Sole author.** Next.js 16 · Supabase / PostgreSQL 15 · Paystack · TypeScript strict

A two-sided marketplace with managed payments: guests book and pay, hosts receive
scheduled payouts, admins approve and moderate. The interesting parts are the
constraints, not the screens:

- **The browser is never believed about money.** A booking becomes paid in exactly one
  place — `settle_booking_payment()`, called from the Paystack webhook after an HMAC
  signature check *and* a server-side re-verification against Paystack's API.
- **Money is `amount_minor BIGINT` + `currency CHAR(3)`.** No floats, no `NUMERIC`.
- **Double-entry ledger.** Bookings and ledger rows are never deleted — a correction is
  another entry, never an edit.
- **Row Level Security enabled and forced on every table**, default deny.
- **108 forward-only migrations** are the authority on the schema, not an ORM model.
- Fee rates are **data, not code** — editable without a deploy.

→ [`my-current-hotel`](https://github.com/sweetesty/my-current-hotel)

### Car rental platform — client and API
**Sole author of both.** React · Node · Express · MongoDB

→ [`car-rental-website`](https://github.com/sweetesty/car-rental-website) ·
[`car-rental-website-backend`](https://github.com/sweetesty/car-rental-website-backend)

### Portfolio
React 19 · Vite · Tailwind v4 —
[live](https://my-portfolio-website-taupe-mu.vercel.app) ·
[`my-portfolio-website`](https://github.com/sweetesty/my-portfolio-website)

> A significant share of my work sits in **private client repositories** and is not
> visible here — including a real-money multi-game platform where I was the largest
> contributor by commit count (247 of 670), and a marketplace I co-maintained for
> roughly two years (258 of 595). Happy to walk through any of it.

---

## Technical toolkit

<img src="assets/stack.svg" alt="TypeScript 71%, JavaScript 15%, SQL 11%, Dart 4%" width="100%" />

**Shipped to real users** — TypeScript · JavaScript · React 18/19 · Next.js · Vite ·
Node.js · Express · MongoDB · Tailwind · WebSockets · React Native (Expo) · Jest ·
Vitest · Vercel · Netlify

**Built to completion, not yet launched** — PostgreSQL at depth (RLS, native enums,
`security definer` functions, pgTAP) · Supabase · Paystack · Next.js 16 App Router ·
zod · Sentry · GitHub Actions

I keep those two lists separate on purpose.

---

## How I work

- **Claim only what was checked.** "Tests pass" is not "it works" — I say which I did.
- **Verify what code does, not what a document says it does.** I have worked in a
  codebase whose handoff notes described security controls as enforced that nothing had
  implemented — and then shipped the same mistake in my own repository six weeks later.
- **Enforce invariants in the database, not in a route handler.** A unique index means a
  duplicate *cannot* be inserted. A check in one code path is bypassed by the next code
  path someone adds.
- **Commit messages name the symptom a user would report**, not the diff.
  *"A verified host, sent back to 'a bit about you' every time"* is findable in a year;
  *"fix onboarding bug"* is not.
- **I use AI tools daily and say so.** They are good at volume and bad at judgement. I
  do not hand them anything that moves money without reading every line.

---

<img src="assets/cta.svg" alt="Open to full-stack roles in payments, wallets and marketplace infrastructure" width="100%" />
