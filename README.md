# Como template

A website template for small local businesses: B&Bs, restaurants, tradespeople and shops. Built with Astro and Tailwind. It produces plain HTML, so there is no server or database to look after.

It is an early version. The sample businesses are invented and the photos are placeholders.

## What it does

- Four pages: home, offer (rooms, menu, services or products), about and contact
- Italian and English, with German ready to switch on
- WhatsApp, phone and booking buttons, always in reach on phones
- Opening hours, address and business details in the format Google reads
- No JavaScript in the browser, no cookies, fonts served from the site itself
- A build that stops when demo data, photos or translations are missing

## Start

You need [Node](https://nodejs.org) 22.23.4 or newer.

```
npm install      # downloads what the project needs
npm run dev      # opens a preview at http://localhost:4321
```

## Make a site for a business

1. In `src/business`, copy the closest sample (`bnb`, `restaurant`, `trade` or `shop`) and rename it.
2. Point the one line in `src/settings.ts` at your new file.
3. Fill in the new file. It holds the details, texts, colours and which sections to show.
4. Put the photos in `src/assets/photos`, named as in the file: `hero.jpg`, `about.jpg` and so on.
5. Change `name` in `wrangler.jsonc` if you deploy to Cloudflare Workers.
6. When everything is real, set `live: true` and run `npm run build`. If something is missing, it lists what.

While `live` is `false`, the site asks search engines not to list it.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Preview while you work |
| `npm run build` | Makes the finished site in `dist` |
| `npm run check` | Looks for placeholder text, dead links and stock phrases in `dist` |

`npm run check` reports `example.com` on the samples. That is expected: they are demo addresses.

## Deploy to Cloudflare Workers

Connect the GitHub repo in the Cloudflare dashboard. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.

## Good to know

- **Contact form:** off by default. It needs a form service that accepts a plain HTML form, and a privacy policy. Send yourself a test message before launch.
- **German:** add `'de'` to `languages`. Have a native speaker check the texts.
- **Reviews:** use real ones, with permission.

## Licence

MIT. The fonts, Bodoni Moda and Archivo, are under the SIL Open Font License.
