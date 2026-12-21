# Content guide

Everything on the site comes from **`content.js`**. Edit it in any text editor (VS Code is free and highlights mistakes).
After saving, refresh the page. If the site goes blank, you most likely removed a comma or quote — undo your last change.

Golden rules
- After editing `content.js` or `app.js`, bump the number in `index.html` (`content.js?v=3` → `?v=4`) so visitors' browsers load the new version immediately instead of a cached copy.
- Text goes inside quotes: `title: "My title",`
- Every entry in a list ends with a comma.
- Empty fields (`""` or `[]`) are hidden automatically. Nothing broken or empty is ever shown.
- `status: "draft"` hides an entry from visitors. `status: "published"` shows it.
- On the live site, press **Shift + D** to preview drafts. They're marked DRAFT.

---

## What you still need to provide

| Item | Where it goes | Until then |
|---|---|---|
| Résumé PDF | `resume/Michael-Cevoli-Resume.pdf`, then set `resume.pdf` (and add it to `sitemap.xml` if you want it indexed) | Web résumé with "Save as PDF" is shown |
| LinkedIn URL | `person.linkedin` | LinkedIn links are hidden |
| Real domain | `site.url`, plus the `cevoli.net` addresses in `index.html`, `sitemap.xml`, `robots.txt` | Set to `https://cevoli.net/` — change if different |
| Contact form service | `contactForm` (see below) | Form opens the visitor's email app with the message written |
| Videos | `videos` list | Videos section shows a "Reel in the edit bay" message |
| Showreel | `showreel.videoId` | Showreel slot stays hidden |
| Project details: challenge, audience, strategy, execution, tools, images | each project in `projects` | Those parts of each case study are hidden |
| Samples for the 3 draft projects (Attorney content, Short-form video, AI creative) | `projects` | Hidden as drafts |
| Foundation: website, donation link, social link, event recaps, photos | `foundation` | Only "Get in touch about the foundation" button is shown |
| Analytics ID (optional) | `analytics` | No tracking |
| Permission from former employers to show their work | — | Only facts from your résumé are shown |

---

## Add a video (no coding)

1. **Hosted on YouTube, Vimeo, TikTok or Instagram?** Copy the video's normal share link.
   **Your own file?** Export as MP4 (H.264). Put it in `media/videos/`. Keep files under ~50 MB; for longer pieces, upload to YouTube or Vimeo instead.
2. In `content.js`, find `videos: [` and paste this block inside the brackets:

```js
{
  id: "walk-recap-2026",            // short, unique, lowercase-with-dashes. Becomes the link: /#video-walk-recap-2026
  status: "published",
  title: "Community Walk Recap",
  description: "Two-minute recap of the foundation's community walk.",
  platform: "youtube",              // youtube | vimeo | tiktok | instagram | file
  url: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
  thumbnail: "",                    // optional image path; YouTube thumbnails load automatically
  captions: "",                     // optional .vtt file, for platform "file" only
  aspect: "16:9",                   // 16:9 | 9:16 | 1:1 | 4:5
  category: ["nonprofit"],          // any keys from videoFilters
  client: "The Nicholas Negron Mental Health Foundation",
  date: "2026",
  featured: false,                  // true = also listed under FEATURED
  order: 1,                         // lower = earlier
  contribution: "Shot, edited and scored",
  metrics: { views: "", engagement: "", results: "" },   // leave "" to hide
},
```

3. Save. The video appears in the gallery, gets a play button, opens in the cinematic player, and stops when closed.

Notes
- YouTube Shorts and TikTok/Reels: set `aspect: "9:16"`.
- Some creators disable embedding. The player always shows a "Watch on …" link as a fallback.
- **Edit/remove/reorder:** change the fields, delete the block, or change `order`.
- **Use in a project:** add the video's id to that project's `videos: ["walk-recap-2026"]`.
- **Showreel:** set `showreel: { videoId: "your-reel-id", … }`.
- Delete the sample `site-ident` entry once you have real videos (and `media/videos/mc-ident.mp4`).
- Captions: for your own files, add a `.vtt` file (YouTube Studio and most editors export one). YouTube embeds show YouTube's captions.

## Add or complete a portfolio project

Find `projects: [`. Copy an existing entry and change it. Fields:

- `id` — unique, becomes `/#project-your-id`
- `title`, `org`, `date`, `categories` (keys from `portfolioFilters`)
- `thumbWord` — the big word on the generated cover. Or set `thumbnail: "media/projects/cover.jpg"` and `thumbnailAlt: "…"`
- `overview`, `challenge`, `audience`, `strategy`, `execution` — paragraphs
- `role` — list of your responsibilities
- `tools` — list, e.g. `["Canva", "Meta Business Suite", "Google Analytics"]`
- `results` — `[{ value: "+40%", label: "Email open rate, Q2" }]` (**only verified numbers**)
- `gallery` — `[{ src: "media/projects/law-1.jpg", alt: "Instagram carousel for …" }]`
- `links` — `[{ label: "View live post", url: "https://…" }]`
- `downloads` — `[{ label: "Campaign brief (PDF)", url: "media/projects/brief.pdf" }]`
- `concept: true` — labels independent work as CONCEPT WORK

Filters with no projects in them are hidden automatically.

## Update your résumé

1. Export your résumé as PDF named `Michael-Cevoli-Resume.pdf`.
2. Put it in the `resume/` folder (replace the old one).
3. First time only: in `content.js` set `resume: { pdf: "resume/Michael-Cevoli-Resume.pdf", updated: "June 2027" }`.

The Résumé section then shows the embedded viewer, Download and Open in new tab. The web résumé underneath is generated from your experience, results, certifications and skills in `content.js`, so keep both in step.

## Experience, skills, certifications, results

- `experience` — newest first. `highlights` appear as red callouts; `projects` links case studies.
- `skills` — each category has `items` and `evidence` (where you used it; `ref` is an experience id).
- `certifications` — `{ name, issuer }`.
- `results` — `kind: "marketing"` or `"financial"` (financial items show the "not ad spend" notice). `multiplier` drives the square graphic: after ÷ before (a +2,300% increase = 24).

## Foundation

Fill `website`, `donate`, `instagram` to show support buttons. Add `future` for upcoming plans.
Event recap example:

```js
events: [
  { status: "published", title: "Trivia Night 2026", date: "March 2026",
    text: "What happened, in two or three sentences.",
    photos: [{ src: "media/foundation/trivia-1.jpg", alt: "Teams at the trivia night" }],
    videos: ["trivia-recap"] },
],
```

Don't add attendance or money totals unless you can verify them.

## Images

- Use JPG or WebP, about 1600 px wide, under 400 KB each (squoosh.app is free).
- Always write `alt` text that says what the image shows.
- Replace the portrait: save a transparent PNG/WebP as `assets/portrait.webp` (same name) — the coloured ghost outlines follow its shape automatically.

## Background music

Set `music.youtube` to any YouTube link (currently set). It starts only when a visitor presses the speaker button, plays in a small visible "Now playing" window (YouTube requires its player to stay visible), loops, pauses while a portfolio video plays, and stops with the × button. Visitors can drag the window anywhere by its header (or focus the grip and use arrow keys); double-click the header to put it back. Add `music.title` to show the song name; change `music.volume` (0–100).
If the uploader has disabled embedding, the window shows YouTube's error and a "Listen on YouTube" link.
Rights: embedding through YouTube's player is allowed by YouTube's terms, but for a commercial track the safest choice for a professional site is music you own or have licensed (e.g. YouTube Audio Library, Epidemic Sound, Artlist). To switch back to the built-in original ambience, set `youtube: ""`.

## Contact form delivery

Set `contactForm.provider`:

- `"netlify"` — easiest if you host on Netlify. Deploy, then in Netlify → *Forms* → enable form detection and add an email notification. No keys needed.
- `"formspree"` — create a free form at formspree.io, paste its URL into `endpoint`.
- `"web3forms"` — get a free access key at web3forms.com, paste into `accessKey`.
- `"none"` (current) — the form opens the visitor's email app with their message written; nothing is claimed as sent.

Spam protection: hidden honeypot field + a minimum fill time. Formspree/Netlify add their own filtering.

## Analytics (optional)

- Plausible (privacy-friendly, paid): `analytics: { provider: "plausible", id: "cevoli.net" }`
- Google Analytics 4 (free): `analytics: { provider: "ga4", id: "G-XXXXXXX" }` — in the EU/UK you'll also need a cookie consent banner.

Events sent: Section View, Project View, Video Play, Video Complete (own files), Resume Download/Shortcut, Contact Click, Contact Form, Outbound Link, View Mode. No names, emails or messages are sent.

## Moving to a CMS later

`content.js` is plain structured data. To move to a headless CMS (Sanity, Contentful, Decap/Netlify CMS):
1. Recreate the same fields as content types (Project, Video, Experience, …).
2. Replace `<script src="content.js">` with a small script that fetches from the CMS and builds the same `window.SITE_CONTENT` object before `app.js` runs.
Decap CMS is the lightest option: it edits files in your Git repo through a web admin with proper login, no database. Convert `content.js` to `content.json` first, and load it with `fetch`.
