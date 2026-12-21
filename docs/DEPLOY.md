# Deploying

The site is plain static files, so any static host works. Both options below are free for a personal site. Nothing here costs money unless you choose a paid plan or buy a domain.

## Option A — Netlify (recommended: the contact form works with no extra account)

1. Create a free account at netlify.com.
2. *Add new site → Deploy manually* and drag the whole project folder onto the page. Done — you get a `something.netlify.app` address.
3. Contact form: set `contactForm.provider: "netlify"` in `content.js`, redeploy, then *Site configuration → Forms → Form notifications → Email notification* to `michael@cevoli.net`.
4. Better long-term: put the folder in a GitHub repository and choose *Import from Git*. Every change you push redeploys automatically.

## Option B — Vercel

1. Create a free account at vercel.com.
2. Put the folder in a GitHub repository, then *Add New → Project → Import*. Framework preset: **Other**. No build command. Output directory: `.`
3. For the contact form, use Formspree or Web3Forms (see CONTENT-GUIDE.md).

## Custom domain (e.g. cevoli.net)

You already appear to own `cevoli.net` (your email uses it). In your host:
- **Netlify:** *Domain management → Add a domain*. Netlify shows the DNS records to add.
- **Vercel:** *Project → Settings → Domains → Add*.

At your domain registrar, add the records the host gives you — typically:
- `A` record for `@` → the host's IP address (Netlify: `75.2.60.5`; Vercel: `76.76.21.21` — confirm on screen)
- `CNAME` for `www` → your `*.netlify.app` or `cname.vercel-dns.com`

**Important:** don't touch your existing `MX` records, or your email at cevoli.net will stop working.
HTTPS is issued automatically within a few minutes to a few hours.

## After going live

1. If the domain isn't `cevoli.net`, update it in `content.js` (`site.url`), `index.html` (canonical, og:url, og:image, JSON-LD), `sitemap.xml`, `robots.txt`.
2. Check the share preview: paste your URL into linkedin.com/post-inspector.
3. Submit `https://yourdomain/sitemap.xml` in Google Search Console.
