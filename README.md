# Krisna Bali Tour & Transport

A one-page Next.js site for a private driver service in Bali. Clients pick a route, tour or
wedding car, and every booking and payment goes through WhatsApp or WeChat.

Stack: Next.js 16 (App Router), React 19, TypeScript. Styling is one plain CSS file with no
CSS framework.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export into ./out
```

This project was written without running `npm install` or `next build`, so run a build once
before deploying and fix anything it reports. The previous repo's `AGENTS.md` says this
Next.js version has breaking changes; check `node_modules/next/dist/docs/` if the build
complains about an API.

## The look

The page is a walk through a Balinese temple:

- The hero is a split gate (candi bentar) with a stepped-gable photo frame.
- Black-and-white poleng cloth bands mark each threshold.
- Airport fares are carved plaques with a frangipani (kamboja) mark.
- Tours sit on paras sandstone.
- The booking message is a lontar palm-leaf manuscript.
- Wedding cars sit in a red-and-gold courtyard under a stepped peak.

## Where to edit things

| What | File |
| --- | --- |
| Business name, WhatsApp number, WeChat ID, email | `src/lib/contact.ts` |
| Airport fares, tours, wedding cars | `src/lib/data.ts` |
| Colors (the `:root` block), spacing, every section's style | `src/app/globals.css` |
| Fonts | `src/app/layout.tsx` |
| Photos | `public/assets/` |

Prices are written as thousands of rupiah (`"250"` shows as IDR 250k). Tours and wedding
cars have no price on purpose; their buttons send a prefilled WhatsApp message asking for
the price, and the WeChat button copies the WeChat ID.

## How booking works

- Every WhatsApp button opens `https://wa.me/<number>?text=<message>` with a message
  already written for that route, tour or car.
- The "Book your ride in one message" section builds a message from the date, passengers,
  flight and hotel the client types. It can be sent on WhatsApp or copied for WeChat.
- The WeChat buttons copy the WeChat ID. If the browser refuses, the button asks the client
  to select the text, and the ID is always shown as text nearby.

## Guest reviews

Visitors send a star rating and a written review from the "What our guests say" section.
Nothing shows publicly until you publish it at `/admin`. Reviews are stored in Supabase.
Setup, the admin login and how the access rules work are in [`supabase/README.md`](./supabase/README.md).
The form always shows. Until the two `NEXT_PUBLIC_SUPABASE_*` variables are set, sending a
review fails with a short message and `/admin` says it is not set up.
