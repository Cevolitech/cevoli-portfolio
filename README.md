# Michael Cevoli — Portfolio

An interactive portfolio styled like a JRPG pause menu, with a Classic View for recruiters.
It's a static site: HTML, CSS and plain JavaScript. There is no build step and nothing to install.

```
index.html        Page shell, all styles, SEO tags, structured data
app.js            Behaviour: menu, sections, video player, form, sound, Classic View
content.js        ALL CONTENT. The only file you normally edit.
assets/           Portrait, social share image, favicon
fonts/            Self-hosted fonts (Anton, Barlow Condensed, Inter — all SIL Open Font License)
media/videos/     Your video files (MP4/WebM) and caption files (.vtt)
media/projects/   Project images and downloadable PDFs
media/foundation/ Foundation event photos
resume/           Your résumé PDF
docs/             CONTENT-GUIDE.md (how to update everything) and DEPLOY.md
netlify.toml / vercel.json / robots.txt / sitemap.xml
```

## Preview it on your computer
Opening `index.html` by double-clicking works in most browsers, but videos and fonts behave best from a local server:

```
cd michael-cevoli-portfolio
python3 -m http.server 8000
```
Then open http://localhost:8000

## Keys
- **↑ ↓** (or mouse wheel) move through the menu · **Enter** opens · **Esc** returns · **Alt + ← →** previous/next section
- **Shift + D** — owner's draft preview. Shows entries marked `"draft"` with a yellow DRAFT label. Press again to hide.

## Shareable links
Every section and item has its own address: `/#results`, `/#experience`, `/#project-law-firm-organic-growth`, `/#video-your-video-id`.
Browser Back/Forward work throughout.

## Next steps
1. Read `docs/CONTENT-GUIDE.md` and fill in the items under "What you still need to provide".
2. Deploy using `docs/DEPLOY.md` (free on Netlify or Vercel).
