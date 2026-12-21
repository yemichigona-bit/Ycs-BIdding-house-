# YC's Bidding House

An online auction marketplace for small sellers and niche communities. Hosts list items, buyers place bids, and both sides track their activity from their own dashboards.

> **Status:** early stage. The frontend is built and runs on demo data, with a mock login. A live waitlist collects early interest. A real backend, authentication and payments are next.

## Features

**Buyers**
- Browse the marketplace and view item details
- Place bids and track them
- Keep a watchlist
- View orders

**Hosts**
- Create, edit and manage listings, including visibility settings
- Track orders
- View waitlist sign-ups

**General**
- Role-based routes: buyer and host areas are protected separately
- Waitlist page with form submissions handled by Formspree

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- Deployed on Vercel (single-page app rewrite in `vercel.json`)

## Run locally

```bash
git clone https://github.com/yemichigona-bit/ycs-bidding-house.git
cd ycs-bidding-house
npm install
npm run dev
```

Then open the URL that Vite prints (usually http://localhost:5173).

Build for production with `npm run build`; output goes to `dist/`.

## Project structure

```
src/
  contexts/   Auth state (demo users for now)
  data/       Mock listings, bids and users
  pages/      Marketplace, login, waitlist
    buyer/    Dashboard, bids, watchlist, orders
    host/     Dashboard, listings, orders, waitlist
  types/      Shared TypeScript types
```

## Roadmap

- [ ] Real database and API in place of mock data
- [ ] Secure authentication (hashed passwords, sessions, rate limiting)
- [ ] Real-time bid updates
- [ ] Bid integrity checks (anti-sniping rules, shill-bid detection)
- [ ] Payments
- [ ] Tests
- [ ] Public beta for waitlist members

## Author

Built by Yemson Chigona, BSc Computer Science with Cyber Security student at the University of Brighton.
