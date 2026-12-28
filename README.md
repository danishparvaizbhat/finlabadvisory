# FinLab Advisory website

Marketing site for FinLab Advisory, built with Next.js (App Router), TypeScript and Tailwind CSS. Every page is static except the contact form, which sends email through Resend.

## Setup

You need Node.js 22 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Development mode shows draft articles and dashed TODO notes. Production hides both.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint, including a check for hard-coded colours in components |
| `npm run typecheck` | TypeScript check |
| `npm run build` | Production build |
| `npm run start` | Serves the production build |

TypeScript is held at 6.0 and ESLint at 9 because `eslint-config-next` does not support newer major versions yet.

If OneDrive slows installs or locks files, move the project outside OneDrive, for example to `C:\dev\finlab-advisory`.

## Editing content

Search the project for `TODO` to find everything still waiting on a decision.

| To change | Edit |
| --- | --- |
| Page titles, descriptions, menus, location | `content/site.ts` |
| Home page copy and FAQ | `content/home.ts` |
| Services | `content/services.ts` |
| Bio, credentials, headshot, LinkedIn | `content/about.ts` |
| Contact page wording | `content/contact.ts` |
| Privacy policy | `content/privacy.ts` |

A few page headings and short introductions sit in the page files under `app/`.

### Add an article

1. Create `content/insights/your-article.mdx`. Start with body text, not a title.
2. Add an entry to the list in `content/insights/index.ts`.
3. Keep `draft: true` until it is ready. Set it to `false` to publish.

While nothing is published, the Insights page is marked `noindex` and left out of the sitemap.

### Change the headshot

Replace `assets/danish-parvaiz.jpg` with a portrait photo in 4:5 shape, ideally at least 1000 x 1250 px. The current one is 631 x 789 px.

### Publish the privacy policy

After legal review, complete the bracketed TODOs in `content/privacy.ts`, set `lastUpdated`, and change `draft` to `false`. That removes the banner, allows indexing and adds the page to the sitemap.

### Change colours or add a logo

- Colours: `app/globals.css`, plus the matching values in `lib/brand.ts` (used for social images). They were sampled from the logo in `brand/`.
- Logo: replace `public/logo.png` (header, on white) and `assets/logo-mark.png` (circle only, transparent; footer and social images). Favicons: `app/icon.png` and `app/apple-icon.png`. An SVG version of the logo would be sharper than the current crops from a small JPG.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | API key from Resend |
| `CONTACT_TO_EMAIL` | Inbox that receives enquiries |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend, e.g. `FinLab Advisory <website@finlabadvisory.com>` |
| `NEXT_PUBLIC_BOOKING_URL` | Full `https://` link to your booking page |

- Never commit `.env.local`. Git already ignores it.
- If any of the first three is missing, the form tells visitors the message was not sent.
- Without a booking link, "Book a consultation" goes to the contact form. The link is read at build time, so redeploy after changing it.

### Contact form protection

The form has a hidden bot-trap field and allows five messages per 10 minutes from one IP address. That count is held in memory by each server instance, so on Vercel it slows abuse but does not fully stop it. For a hard limit, replace `lib/rate-limit.ts` with a shared store such as Upstash Redis.

## Deploy to Vercel

1. Put the project in a private GitHub repository.
2. In Vercel, choose **Add New > Project** and import it. Keep the detected Next.js settings.
3. Add the four environment variables under **Settings > Environment Variables**.
4. Deploy, then send a real test message through the form.

Check that your Vercel plan allows commercial use.

## Connect the Cloudflare domain

Before you start, note your existing DNS records, especially `MX` and `TXT`. They run your email, so don't delete them.

1. In Vercel, open **Settings > Domains** and add `finlabadvisory.com` and `www.finlabadvisory.com`.
2. Make `finlabadvisory.com` the primary domain and redirect `www` to it. The site's canonical addresses use the version without `www`.
3. In Cloudflare, open **DNS > Records** and add exactly the records Vercel shows you. Replace only old `A`, `AAAA` or `CNAME` records for the same two names.
4. Set the proxy status of both records to **DNS only** (grey cloud). Vercel handles certificates, and the contact form's limit needs each visitor's real IP address.
5. Wait until Vercel shows both domains as valid, then open the site on both addresses.

### Verify the domain in Resend

1. In Resend, add your domain and copy the DNS records it gives you into Cloudflare as **DNS only**.
2. Add them beside your existing records. A name can have only one SPF record, so if one already exists for the same name, merge them.
3. Once verified, set `CONTACT_FROM_EMAIL` to an address on that domain.

## Security headers

They are set in `next.config.ts`. The content security policy blocks third-party scripts, frames and connections. If you later embed a booking widget or add analytics, you need to allow that service there, and update the privacy policy.
