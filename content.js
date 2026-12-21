/* =====================================================================
   MICHAEL CEVOLI — SITE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to update the website.
   Every section, project, video, skill and link is read from here.

   Rules of thumb
   • status: "published" shows an entry to visitors. "draft" hides it.
   • Leave a field as "" (empty) or [] (empty list) and it simply won't
     render — no empty boxes, no broken images.
   • Owner preview: press  Shift + D  on the site to see draft entries
     (marked DRAFT). Press it again to hide them. Visitors never see
     drafts unless they know the shortcut, and drafts are labelled.
   • Full instructions: docs/CONTENT-GUIDE.md
   ===================================================================== */

window.SITE_CONTENT = {

  /* ---------------------------------------------------------------
     IDENTITY
     --------------------------------------------------------------- */
  person: {
    name: "Michael Cevoli",
    firstName: "Michael",
    lastName: "Cevoli",
    title: "Digital Marketing & Creative Strategist",
    disciplines: ["Marketing", "Content", "Strategy", "Analytics"],
    tagline: "Creativity backed by data.",
    location: "New Jersey, USA",
    locationLong: "New Jersey, United States",
    email: "michael@cevoli.net",
    // Paste your full LinkedIn URL here, e.g. "https://www.linkedin.com/in/your-handle/".
    // While empty, LinkedIn links stay hidden.
    linkedin: "https://www.linkedin.com/in/michaelcevoli573/",
    portrait: "assets/portrait.webp",
    portraitAlt: "Illustrated portrait of Michael Cevoli in a blue and cyan ink style",
  },

  /* ---------------------------------------------------------------
     SITE SETTINGS
     --------------------------------------------------------------- */
  site: {
    // Your live address once deployed. Used for canonical URLs, sitemap and social previews.
    url: "https://cevoli.net/",
    // The opening sequence plays once per browser session and can always be skipped.
    introOncePerSession: true,
  },

  /* ---------------------------------------------------------------
     BACKGROUND MUSIC (optional)
     Plays through YouTube's own player when a visitor turns sound on.
     Sound is always OFF until the visitor presses the speaker button.
     The player stays visible in a small "Now playing" window, as
     YouTube's embed rules require; visitors can stop it any time.
     Music pauses automatically while a portfolio video plays.
     Leave youtube "" to use the built-in synthesized ambience instead.
     --------------------------------------------------------------- */
  music: {
    youtube: "https://youtu.be/t9TdQCdtUeo",
    title: "",     // optional, e.g. "Song Title — Artist" (shown in the window)
    volume: 35,    // 0–100
  },

  /* ---------------------------------------------------------------
     CONTACT FORM DELIVERY
     provider:
       "none"      – form opens the visitor's email app with the message
                     filled in (works everywhere, no account needed).
       "netlify"   – Netlify Forms. Works automatically once deployed on
                     Netlify; turn on email notifications in Netlify.
       "formspree" – set endpoint to your Formspree form URL,
                     e.g. "https://formspree.io/f/abcdwxyz".
       "web3forms" – set accessKey to your Web3Forms access key.
     --------------------------------------------------------------- */
  contactForm: {
    provider: "none",
    endpoint: "",
    accessKey: "",
  },

  /* ---------------------------------------------------------------
     ANALYTICS (optional, privacy-friendly)
     provider: "none" | "plausible" | "ga4"
       plausible → id is your domain, e.g. "cevoli.net"
       ga4       → id is your Measurement ID, e.g. "G-XXXXXXX"
     Tracked: project views, video plays/completions, résumé downloads,
     contact clicks, form submissions, section views, outbound links.
     No names, emails or messages are ever sent to analytics.
     --------------------------------------------------------------- */
  analytics: {
    provider: "none",
    id: "",
  },

  /* ---------------------------------------------------------------
     RÉSUMÉ
     Drop your PDF into /resume/ and put its path here, e.g.
     "resume/Michael-Cevoli-Resume.pdf". Replace the file any time —
     keep the same name and nothing else needs to change.
     While empty, the Résumé section shows the web résumé below, with a
     "Save as PDF" button.
     --------------------------------------------------------------- */
  resume: {
    pdf: "",
    updated: "",
  },

  /* ---------------------------------------------------------------
     MAIN MENU — order, labels and the line shown when highlighted
     --------------------------------------------------------------- */
  menu: [
    { id: "profile",    label: "Profile",    line: "Meet the strategist behind the work." },
    { id: "experience", label: "Experience", line: "Explore my professional journey." },
    { id: "portfolio",  label: "Portfolio",  line: "Discover the campaigns, concepts and creative work." },
    { id: "videos",     label: "Videos",     line: "Watch my creative work in motion." },
    { id: "skills",     label: "Skills",     line: "Explore my marketing and technical capabilities." },
    { id: "results",    label: "Results",    line: "See the numbers behind the strategy." },
    { id: "foundation", label: "Foundation", line: "Discover the mission that matters to me." },
    { id: "resume",     label: "Resume",     line: "Review my professional qualifications." },
    { id: "contact",    label: "Contact",    line: "Let's create something together." },
  ],

  /* ---------------------------------------------------------------
     PROFILE
     --------------------------------------------------------------- */
  profile: {
    headline: "I build marketing that people notice — and numbers that prove it worked.",
    bio: [
      "I'm Michael Cevoli, a New Jersey-based marketer who works where creative instinct meets measurable performance. My career has taken me through legal services, manufacturing, media, recruitment marketing, business operations and nonprofit leadership — and in every one of those rooms, my job has come down to the same thing: getting the right message in front of the right people, then reading the results honestly.",
      "Most recently, as temporary Marketing Director for a New Jersey law firm, I ran its content program across the website, blog and social channels. Within 90 days, organic impressions were up more than 2,300% and social engagement up more than 17,000%. Before that I led social strategy for INDASA USA, grew audiences for Hunt Scanlon Media and ran recruitment campaigns for national employers at Kelly OCG.",
      "I studied marketing and finance at Fairfield University, and that pairing still shapes how I work. I've managed billing, budgets, forecasts and a $6 million operating account, so I think about campaigns the way a business owner does: what does it cost, what does it return and what do we do next. On the hands-on side, I've been editing video for seven years and have run social channels, paid social and events for about five.",
    ],
    mission: "Since 2019 I've led The Nicholas Negron Mental Health Foundation, which I founded to help end the stigma around mental illness — through awareness campaigns, community events and scholarships. We've raised more than $40,000 so far. It's the work that keeps me honest about why communication matters: the right message, delivered well, can reach someone who needs it.",
    expertise: [
      "Multi-platform content campaigns",
      "Organic social media growth",
      "SEO and website content",
      "Editorial planning",
      "Recruitment marketing",
      "Performance reporting and analysis",
      "Budgeting, forecasting and financial reporting",
      "Nonprofit leadership and community outreach",
      "Paid social and A/B testing",
      "Event marketing, hosting and planning",
      "Video editing and print production",
    ],
    interests: [
      "Short-form video and storytelling",
      "Using data to sharpen creative decisions",
      "AI-assisted creative workflows",
      "Mental health awareness",
    ],
    education: [
      { school: "Fairfield University", degree: "Bachelor's degree, Marketing & Finance", detail: "2016 – 2020" },
    ],
    leadership: [
      "Founder / Treasurer / Social Media Manager, The Nicholas Negron Mental Health Foundation (2019 – present)",
      "Marketing Director (Temporary), Sarno da Costa D'Aniello Maceri Webb LLC (2026)",
      "Director of Finance & Marketing (Consultant), Hunt Scanlon Media (2025)",
    ],
  },

  /* ---------------------------------------------------------------
     EXPERIENCE — newest first
     --------------------------------------------------------------- */
  experience: [
    {
      id: "sarno",
      company: "Sarno da Costa D'Aniello Maceri Webb LLC",
      short: "Sarno da Costa",
      role: "Marketing Director (Temporary)",
      dates: "January 2026 – May 2026",
      location: "Roseland, NJ",
      industry: "Legal services",
      highlights: [
        "Increased organic impressions by more than 2,300% within 90 days.",
        "Increased social media engagement by more than 17,000% within 90 days.",
      ],
      duties: [
        "Developed multi-platform content campaigns.",
        "Managed website, blog and social media content.",
        "Created attorney profiles and testimonial content.",
        "Managed editorial calendars.",
        "Supported SEO and online reputation initiatives.",
        "Conducted lead-generation research.",
        "Evaluated campaign performance.",
      ],
      skills: ["Content strategy", "Organic social", "SEO", "Editorial planning", "Reputation management", "Performance analysis"],
      projects: ["law-firm-organic-growth", "law-firm-social-graphics", "legal-content-seo", "attorney-video-content"],
    },
    {
      id: "hunt-scanlon",
      company: "Hunt Scanlon Media",
      short: "Hunt Scanlon",
      role: "Director of Finance & Marketing (Consultant)",
      dates: "September 2025 – November 2025",
      location: "Greenwich, CT",
      industry: "Media & publishing",
      highlights: [],
      duties: [
        "Developed email, social media, SEO and branded content campaigns.",
        "Supported subscriber growth and audience engagement.",
        "Analyzed marketing and financial performance.",
        "Supported executive decision-making.",
        "Directed financial reporting, budgeting and forecasting.",
        "Supported CRM initiatives.",
      ],
      skills: ["Email marketing", "Branded content", "SEO", "CRM", "Financial reporting", "Forecasting"],
      projects: ["hunt-scanlon-audience"],
    },
    {
      id: "indasa",
      company: "INDASA USA",
      short: "INDASA",
      role: "Accounting & Marketing Manager",
      dates: "April 2024 – September 2025",
      location: "Fairfield, NJ",
      industry: "Manufacturing",
      highlights: [
        "Increased social engagement and viewership by 60%.",
        "Managed a $6 million operating account.",
      ],
      duties: [
        "Led social media strategy.",
        "Coordinated trade shows and digital promotions.",
        "Administered customer credit lines and billing.",
        "Supported marketing campaigns and customer relationships.",
        "Worked in Salesforce and Marketo.",
      ],
      skills: ["Social strategy", "Trade shows", "Digital promotions", "Billing", "Credit administration", "Salesforce", "Marketo"],
      projects: ["indasa-social-growth", "trade-show-marketing"],
    },
    {
      id: "kelly",
      company: "Kelly OCG",
      short: "Kelly OCG",
      role: "Marketing Specialist & Operations Manager",
      dates: "August 2022 – December 2023",
      location: "",
      industry: "Recruitment marketing",
      highlights: [],
      duties: [
        "Executed recruitment marketing campaigns.",
        "Supported email, social media, SEO and paid advertising initiatives.",
        "Managed job-advertising activities.",
        "Supported client accounts including Toyota, Nissan, John Deere, Beckman Coulter, Aldevron and L'Oréal.",
        "Managed marketing operations in Salesforce and Marketo.",
      ],
      skills: ["Recruitment marketing", "Paid media support", "Email", "SEO", "Job advertising", "Salesforce", "Marketo", "Operations"],
      projects: ["recruitment-campaigns"],
    },
    {
      id: "foundation",
      company: "The Nicholas Negron Mental Health Foundation",
      short: "NNMH Foundation",
      role: "Founder / Treasurer / Social Media Manager",
      dates: "2019 – Present",
      location: "",
      industry: "Nonprofit",
      highlights: ["Raised more than $40,000 in fundraising revenue."],
      duties: [
        "Founded and developed the organization's digital presence.",
        "Manage mental health awareness campaigns.",
        "Coordinate fundraising and community outreach.",
        "Promote scholarship opportunities.",
        "Develop social media content.",
        "Organize and promote community events.",
        "Manage the foundation's treasury.",
      ],
      skills: ["Nonprofit leadership", "Campaign management", "Fundraising", "Community outreach", "Event marketing", "Treasury"],
      projects: ["mental-health-awareness", "foundation-fundraising-events", "scholarship-awareness"],
    },
  ],

  /* ---------------------------------------------------------------
     PORTFOLIO
     categories: use any of the filter keys below.
     Optional fields (leave empty to hide): challenge, audience, strategy,
     execution, tools, results, gallery, videos, links, downloads.
     gallery: [{ src: "media/projects/file.jpg", alt: "Describe the image" }]
     links:   [{ label: "View campaign", url: "https://…" }]
     downloads: [{ label: "Campaign brief (PDF)", url: "media/projects/brief.pdf" }]
     videos:  list of video ids from the VIDEOS list below
     concept: true marks independent/concept work with a visible label.
     --------------------------------------------------------------- */
  portfolioFilters: [
    { key: "all",       label: "All work" },
    { key: "social",    label: "Social media" },
    { key: "video",     label: "Video production" },
    { key: "digital",   label: "Digital marketing" },
    { key: "design",    label: "Graphic design" },
    { key: "copy",      label: "Copywriting" },
    { key: "seo",       label: "SEO & website content" },
    { key: "email",     label: "Email marketing" },
    { key: "strategy",  label: "Campaign strategy" },
    { key: "nonprofit", label: "Nonprofit" },
    { key: "ai",        label: "AI & creative experiments" },
  ],

  projects: [
    {
      id: "law-firm-organic-growth",
      status: "published",
      title: "Law Firm Organic Social Growth",
      org: "Sarno da Costa D'Aniello Maceri Webb LLC",
      categories: ["social", "strategy", "digital"],
      date: "2026",
      thumbWord: "+17,000%",
      overview: "A multi-platform organic content program for a New Jersey law firm, built and run over a 90-day window while I served as temporary Marketing Director.",
      challenge: "",
      audience: "",
      strategy: "",
      role: [
        "Developed multi-platform content campaigns.",
        "Managed website, blog and social media content.",
        "Created attorney profiles and testimonial content.",
        "Managed the editorial calendar.",
        "Evaluated campaign performance.",
      ],
      execution: "",
      tools: [],
      results: [
        { value: "+2,300%", label: "More than 2,300% growth in organic impressions, within 90 days" },
        { value: "+17,000%", label: "More than 17,000% growth in social engagement, within 90 days" },
      ],
      gallery: [], videos: [], links: [], downloads: [],
    },
    {
      id: "legal-content-seo",
      status: "published",
      title: "Legal Content & SEO Strategy",
      org: "Sarno da Costa D'Aniello Maceri Webb LLC",
      categories: ["seo", "copy", "digital"],
      date: "2026",
      thumbWord: "SEO",
      overview: "Website, blog and reputation content for a law firm, organised around an editorial calendar and supported by SEO and lead-generation research.",
      challenge: "", audience: "", strategy: "",
      role: [
        "Managed website and blog content.",
        "Supported SEO and online reputation initiatives.",
        "Conducted lead-generation research.",
        "Managed editorial calendars.",
      ],
      execution: "", tools: [], results: [],
      gallery: [], videos: [], links: [], downloads: [],
    },
    {
      id: "law-firm-social-graphics",
      status: "published",
      title: "Law Firm Social Graphics",
      org: "Sarno da Costa D'Aniello Maceri Webb LLC",
      categories: ["design", "social"],
      date: "February – April 2026",
      thumbWord: "GRAPHICS",
      thumbnail: "media/projects/sarno-super-lawyers-top100.jpg",
      thumbnailAlt: "Graphic announcing three attorneys selected to the 2026 New Jersey Super Lawyers Top 100 list",
      overview: "Branded graphics for the firm's LinkedIn: webinar promotions, 2026 Super Lawyers recognition, appellate-decision announcements and event coverage, all in one consistent firm look.",
      challenge: "", audience: "", strategy: "",
      role: ["Created branded social graphics and posts for the firm's LinkedIn.", "Created attorney profile, recognition and announcement content.", "Managed the editorial calendar these posts ran on."],
      execution: "", tools: [], results: [],
      gallery: [
        { src: "media/projects/sarno-super-lawyers-top100.jpg", alt: "Selected to 2026 New Jersey Super Lawyers Top 100 List: Jerry S. D\u2019Aniello, Angelo Sarno and Joseph V. Maceri" },
        { src: "media/projects/sarno-webinar-banner.jpg", alt: "Free webinar banner: When Matrimonial Law Meets Estate Planning, with matrimonial attorney Tanya N. Helfand" },
        { src: "media/projects/sarno-webinar-flyer.jpg", alt: "Vertical webinar flyer: When Matrimonial Law Meets Estate Planning \u2014 Are You Coordinating or Colliding?" },
        { src: "media/projects/sarno-super-lawyers-top5-family.jpg", alt: "Top 5 List \u2013 Family Law, 2026 New Jersey Super Lawyers: Angelo Sarno, Founder and Managing Partner" },
        { src: "media/projects/sarno-super-lawyers-top50-women.jpg", alt: "Selected to 2026 New Jersey Super Lawyers Top 50 Women\u2019s List: Albertina Webb and Adelaide Riggi Cutalo" },
        { src: "media/projects/sarno-super-lawyers-rising-stars.jpg", alt: "Selected to 2026 New Jersey Super Lawyers Rising Stars: five associates" },
        { src: "media/projects/sarno-super-lawyers-top-lists.jpg", alt: "Angelo Sarno and Paul M. da Costa on the 2026 New Jersey Super Lawyers Top 5 lists for Family Law and Personal Injury" },
        { src: "media/projects/sarno-appellate-victory-pdva.jpg", alt: "Announcement of Angelo Sarno\u2019s appellate victory in a PDVA matter, with his quote" },
        { src: "media/projects/sarno-appeal-decision-arbitration.jpg", alt: "New appeal decision graphic: Appellate Division affirms arbitration appointment in a family matter" },
        { src: "media/projects/sarno-njaj-awards-dinner.jpg", alt: "Photo collage from the New Jersey Association for Justice awards dinner" },
        { src: "media/projects/sarno-mcba-installation-dinner.jpg", alt: "Firm attorneys at the MCBA Installation Dinner 2026, with branded title" },
      ],
      videos: [], links: [{ label: "The firm's LinkedIn graphics", url: "https://www.linkedin.com/in/sarnolawfirm/recent-activity/images/" }], downloads: [],
    },
    {
      id: "attorney-video-content",
      status: "draft",
      title: "Attorney Profile & Testimonial Content",
      org: "Sarno da Costa D'Aniello Maceri Webb LLC",
      categories: ["video", "copy", "social"],
      date: "2026",
      thumbWord: "COUNSEL",
      overview: "Attorney profiles and testimonial content created for the firm's website and social channels.",
      challenge: "", audience: "", strategy: "",
      role: ["Created attorney profiles and testimonial content."],
      execution: "", tools: [], results: [],
      gallery: [], videos: [], links: [], downloads: [],
      note: "TO COMPLETE: add samples or videos (with the firm's permission), then set status to published.",
    },
    {
      id: "indasa-social-growth",
      status: "published",
      title: "INDASA Social Media Growth",
      org: "INDASA USA",
      categories: ["social", "strategy"],
      date: "2024 – 2025",
      thumbWord: "+60%",
      overview: "Social media strategy for INDASA USA, an abrasives manufacturer, as part of a combined accounting and marketing role.",
      challenge: "", audience: "", strategy: "",
      role: ["Led social media strategy.", "Supported marketing campaigns and customer relationships."],
      execution: "", tools: [],
      results: [{ value: "+60%", label: "Social engagement and viewership" }],
      gallery: [], videos: ["indasa-academy-surface-prep", "indasa-fuller-moto-build", "indasa-mixing-cups"], links: [{ label: "INDASA USA on Instagram", url: "https://www.instagram.com/indasausa/" }], downloads: [],
    },
    {
      id: "trade-show-marketing",
      status: "published",
      title: "Trade Show & Digital Promotions",
      org: "INDASA USA",
      categories: ["strategy", "digital"],
      date: "2024 – 2025",
      thumbWord: "EXPO",
      overview: "Trade show coordination paired with digital promotions to extend each show's reach before and after the event.",
      challenge: "", audience: "", strategy: "",
      role: ["Coordinated trade shows and digital promotions."],
      execution: "", tools: [], results: [],
      gallery: [], videos: ["indasa-northeast-show-teaser"], links: [], downloads: [],
    },
    {
      id: "hunt-scanlon-audience",
      status: "published",
      title: "Hunt Scanlon Audience Development",
      org: "Hunt Scanlon Media",
      categories: ["email", "seo", "strategy", "digital"],
      date: "2025",
      thumbWord: "AUDIENCE",
      overview: "Email, social, SEO and branded content campaigns supporting subscriber growth and engagement for a recruiting-industry publisher.",
      challenge: "", audience: "", strategy: "",
      role: [
        "Developed email, social media, SEO and branded content campaigns.",
        "Supported subscriber growth and audience engagement.",
        "Analyzed marketing and financial performance.",
        "Supported CRM initiatives.",
      ],
      execution: "", tools: [], results: [],
      gallery: [], videos: [], links: [], downloads: [],
    },
    {
      id: "recruitment-campaigns",
      status: "published",
      title: "Recruitment Marketing Campaigns",
      org: "Kelly OCG",
      categories: ["digital", "email", "strategy"],
      date: "2022 – 2023",
      thumbWord: "HIRING",
      overview: "Recruitment marketing and job advertising supporting client accounts including Toyota, Nissan, John Deere, Beckman Coulter, Aldevron and L'Oréal.",
      challenge: "", audience: "", strategy: "",
      role: [
        "Executed recruitment marketing campaigns.",
        "Supported email, social media, SEO and paid advertising initiatives.",
        "Managed job-advertising activities.",
      ],
      execution: "", tools: [], results: [],
      gallery: [], videos: [], links: [], downloads: [],
    },
    {
      id: "mental-health-awareness",
      status: "published",
      title: "Mental Health Awareness Campaigns",
      org: "The Nicholas Negron Mental Health Foundation",
      categories: ["nonprofit", "social", "copy"],
      date: "2019 – Present",
      thumbWord: "AWARE",
      overview: "Ongoing awareness campaigns and social content for the foundation I founded in 2019.",
      challenge: "", audience: "", strategy: "",
      role: ["Manage mental health awareness campaigns.", "Develop social media content."],
      execution: "", tools: [], results: [],
      gallery: [], videos: [], links: [{ label: "Foundation on Instagram", url: "https://www.instagram.com/nnmhfoundation/" }, { label: "nnmhf.org", url: "https://www.nnmhf.org/" }], downloads: [],
    },
    {
      id: "foundation-fundraising-events",
      status: "published",
      title: "Fundraising & Event Marketing",
      org: "The Nicholas Negron Mental Health Foundation",
      categories: ["nonprofit", "strategy"],
      date: "2019 – Present",
      thumbWord: "TOGETHER",
      overview: "Promotion and coordination for the foundation's community events and fundraising, including the annual Skirmish for a Smile paintball fundraiser, the foundation's team at the AFSP Out of the Darkness Walk and trivia nights.",
      challenge: "", audience: "", strategy: "",
      role: ["Coordinate fundraising and community outreach.", "Organize and promote community events."],
      execution: "", tools: [], results: [{ value: "$40,000+", label: "Raised in fundraising revenue" }],
      gallery: [], videos: ["skirmish-for-a-smile-4", "foundation-trivia-night"], links: [{ label: "Foundation events", url: "https://www.nnmhf.org/events" }], downloads: [],
    },
    {
      id: "scholarship-awareness",
      status: "published",
      title: "Scholarship Awareness Campaigns",
      org: "The Nicholas Negron Mental Health Foundation",
      categories: ["nonprofit", "social", "copy"],
      date: "2019 – Present",
      thumbWord: "SCHOLAR",
      overview: "Campaigns that make students aware of the foundation's scholarship opportunities.",
      challenge: "", audience: "", strategy: "",
      role: ["Promote scholarship opportunities."],
      execution: "", tools: [], results: [],
      gallery: [], videos: [], links: [{ label: "Scholarship details", url: "https://www.nnmhf.org/scholarship" }], downloads: [],
    },
    {
      id: "short-form-video",
      status: "published",
      title: "Short-Form Video Production",
      org: "INDASA USA · The Nicholas Negron Mental Health Foundation",
      categories: ["video", "social"],
      date: "2025 – 2026",
      thumbWord: "REEL",
      overview: "Vertical and landscape short-form video for Instagram: product spots and behind-the-scenes builds for INDASA USA, and event promos for the foundation's fundraisers.",
      challenge: "", audience: "", strategy: "",
      role: ["Created short-form videos for brand and nonprofit Instagram channels."],
      execution: "", tools: ["Sony Vegas Pro"], results: [],
      gallery: [], videos: ["indasa-academy-surface-prep", "skirmish-for-a-smile-4", "indasa-fuller-moto-build", "foundation-trivia-night", "indasa-mixing-cups", "indasa-northeast-show-teaser"], links: [], downloads: [],
    },
    {
      id: "ai-creative",
      status: "draft",
      concept: true,
      title: "AI-Assisted Creative Projects",
      org: "Independent",
      categories: ["ai", "design"],
      date: "",
      thumbWord: "AI",
      overview: "",
      challenge: "", audience: "", strategy: "",
      role: [], execution: "", tools: [], results: [],
      gallery: [], videos: [], links: [], downloads: [],
      note: "TO COMPLETE: add concept pieces and describe your process. This entry is labelled CONCEPT WORK when published.",
    },
  ],

  /* ---------------------------------------------------------------
     VIDEOS
     platform: "youtube" | "vimeo" | "tiktok" | "instagram" | "file"
       youtube   → any YouTube or YouTube Shorts link
       vimeo     → any vimeo.com link
       tiktok    → a tiktok.com/@user/video/123… link
       instagram → an instagram.com/reel/… or /p/… link
       file      → an .mp4 or .webm path (e.g. "media/videos/clip.mp4")
                   or a cloud URL ending in .mp4/.webm
     aspect: "16:9" | "9:16" | "1:1" | "4:5"
     thumbnail: optional image path. YouTube thumbnails load automatically.
     captions: optional .vtt file for "file" videos.
     metrics: leave a value "" to hide it.
     order: lower numbers appear first.
     --------------------------------------------------------------- */
  videoFilters: [
    { key: "all",      label: "All" },
    { key: "brand",    label: "Brand" },
    { key: "social",   label: "Social" },
    { key: "nonprofit",label: "Nonprofit" },
    { key: "legal",    label: "Legal" },
  ],

  // The showreel slot sits above the gallery. Add a video id once you have a reel.
  showreel: { videoId: "", title: "Showreel", line: "Two minutes of work, start to finish." },

  videos: [
    {
      id: "skirmish-for-a-smile-4",
      status: "published",
      title: "Skirmish for a Smile 4 — Event Promo",
      description: "Promo for the foundation's annual mental health paintball fundraiser at Anchor Paintball & Golf Center in Whippany, NJ, on August 17: paintball, golf and family activities, all to help end the stigma.",
      platform: "instagram",
      url: "https://www.instagram.com/p/DMdbyGoRZex/",
      thumbnail: "media/thumbs/skirmish.jpg",
      captions: "",
      aspect: "16:9",
      category: ["nonprofit"],
      client: "The Nicholas Negron Mental Health Foundation",
      date: "July 2025",
      featured: true,
      order: 1,
      contribution: "Created the video",
      metrics: { views: "", engagement: "", results: "" },
    },
    {
      id: "indasa-academy-surface-prep",
      status: "published",
      title: "INDASA Academy — Surface Prep",
      description: "Hands-on surface prep at the INDASA Academy: custom cabinets dialed in with INDASA's sanding lineup, from raw wood to final finish.",
      platform: "instagram",
      url: "https://www.instagram.com/p/DIykZjwxRLw/",
      thumbnail: "media/thumbs/indasa-academy.jpg",
      captions: "",
      aspect: "9:16",
      category: ["brand"],
      client: "INDASA USA",
      date: "April 2025",
      featured: true,
      order: 2,
      contribution: "Created the video for INDASA USA's Instagram",
      metrics: { views: "", engagement: "", results: "" },
    },
    {
      id: "foundation-trivia-night",
      status: "published",
      title: "Foundation Trivia Night — Event Promo",
      description: "Day-of promo for the foundation's Trivia Night at Alpha Wave Studios in Whippany: trivia, prizes, raffle baskets and walk-ins welcome.",
      platform: "instagram",
      url: "https://www.instagram.com/p/DhGWm0XB0Xj/",
      thumbnail: "media/thumbs/trivia.jpg",
      captions: "",
      aspect: "9:16",
      category: ["nonprofit"],
      client: "The Nicholas Negron Mental Health Foundation",
      date: "December 2026",
      featured: false,
      order: 3,
      contribution: "Created the video",
      metrics: { views: "", engagement: "", results: "" },
    },
    {
      id: "indasa-northeast-show-teaser",
      status: "published",
      title: "NorthEast Show Booth Teaser",
      description: "Sneak peek from the INDASA Academy of the custom build made for INDASA's booth at the NorthEast Show.",
      platform: "instagram",
      url: "https://www.instagram.com/p/DHEo3T-yVXC/",
      thumbnail: "media/thumbs/indasa-northeast.jpg",
      captions: "",
      aspect: "9:16",
      category: ["brand"],
      client: "INDASA USA",
      date: "March 2025",
      featured: false,
      order: 4,
      contribution: "Created the video for INDASA USA's Instagram",
      metrics: { views: "", engagement: "", results: "" },
    },
    {
      id: "indasa-fuller-moto-build",
      status: "published",
      title: "Fuller Moto Build Highlights",
      description: "Highlights from a custom build with Fuller Moto, featuring INDASA's surface prep products in the shop.",
      platform: "instagram",
      url: "https://www.instagram.com/p/DGd_FYpS2kP/",
      thumbnail: "media/thumbs/indasa-fullermoto.jpg",
      captions: "",
      aspect: "9:16",
      category: ["brand"],
      client: "INDASA USA",
      date: "February 2025",
      featured: false,
      order: 5,
      contribution: "Created the video for INDASA USA's Instagram",
      metrics: { views: "", engagement: "", results: "" },
    },
    {
      id: "indasa-mixing-cups",
      status: "published",
      title: "Mixing Cups Product Spot",
      description: "Short product spot for INDASA's paint mixing cups: measure, mix and spray for cabinets, cars and more.",
      platform: "instagram",
      url: "https://www.instagram.com/p/DFLWmVJpJO_/",
      thumbnail: "media/thumbs/indasa-mixing.jpg",
      captions: "",
      aspect: "9:16",
      category: ["brand"],
      client: "INDASA USA",
      date: "January 2025",
      featured: false,
      order: 6,
      contribution: "Created the video for INDASA USA's Instagram",
      metrics: { views: "", engagement: "", results: "" },
    },
    {
      id: "first-edit-tiktok",
      status: "published",
      title: "My First Edit (Personal Project)",
      description: "A personal fan edit on TikTok — fast cuts, effects and pacing built around anime footage. Made for fun, outside of client work.",
      platform: "tiktok",
      url: "https://www.tiktok.com/@rickomode6/video/7593515758546701598",
      thumbnail: "",
      captions: "",
      aspect: "9:16",
      category: ["social"],
      client: "Personal project",
      date: "January 2026",
      featured: false,
      order: 7,
      contribution: "Editing",
      metrics: { views: "", engagement: "", results: "" },
    },
    {
      id: "site-ident",
      status: "draft",
      title: "MC Ident — Sample Clip",
      description: "An original four-second brand sting made for this site. It's here so you can test the player; replace it with real work and delete this entry.",
      platform: "file",
      url: "media/videos/mc-ident.mp4",
      thumbnail: "",
      captions: "",
      aspect: "16:9",
      category: ["brand"],
      client: "Michael Cevoli",
      date: "2026",
      featured: true,
      order: 99,
      contribution: "Concept, motion design",
      metrics: { views: "", engagement: "", results: "" },
    },
    /* EXAMPLES — copy one, fill it in, set status to "published".
    {
      id: "firm-testimonial",
      status: "published",
      title: "Client Testimonial Series",
      description: "…",
      platform: "youtube",
      url: "https://www.youtube.com/watch?v=VIDEO_ID",
      aspect: "16:9",
      category: ["legal"],
      client: "…",
      date: "2026",
      featured: false,
      order: 1,
      contribution: "Script, shoot direction, edit",
      metrics: { views: "", engagement: "", results: "" },
    },
    { … platform: "youtube",   url: "https://youtube.com/shorts/ID", aspect: "9:16" },
    { … platform: "vimeo",     url: "https://vimeo.com/123456789" },
    { … platform: "tiktok",    url: "https://www.tiktok.com/@user/video/7300000000000000000", aspect: "9:16" },
    { … platform: "instagram", url: "https://www.instagram.com/reel/ABC123/", aspect: "9:16" },
    { … platform: "file",      url: "media/videos/walk-recap.mp4", captions: "media/videos/walk-recap.vtt" },
    */
  ],

  /* ---------------------------------------------------------------
     SKILLS — each category lists where the skill was actually used
     --------------------------------------------------------------- */
  skills: [
    {
      id: "strategy", name: "Marketing Strategy", glyph: "STR",
      items: ["Digital Marketing", "Campaign Development", "Brand Awareness", "Audience Growth", "Market Research", "Competitor Analysis", "Lead-Generation Research"],
      evidence: [
        { text: "Built the multi-platform campaigns behind a more than 2,300% rise in organic impressions in 90 days.", ref: "sarno" },
        { text: "Conducted lead-generation research for a law firm.", ref: "sarno" },
        { text: "Supported subscriber growth and audience engagement for a media publisher.", ref: "hunt-scanlon" },
      ],
    },
    {
      id: "creative", name: "Creative", glyph: "CRE",
      items: ["Content Creation", "Social Media Strategy", "Copywriting", "Video Content", "Video Editing", "Creative Direction", "Editorial Planning", "Website Content", "Print Production", "3D Modeling"],
      evidence: [
        { text: "Managed website, blog and social content plus editorial calendars.", ref: "sarno" },
        { text: "Created attorney profiles and testimonial content.", ref: "sarno" },
        { text: "Led social media strategy for a manufacturer, lifting engagement and viewership 60%.", ref: "indasa" },
      ],
    },
    {
      id: "analytics", name: "Analytics", glyph: "ANA",
      items: ["Google Analytics 4", "Power BI", "Excel", "SQL (working knowledge)", "Campaign Reporting", "Performance Analysis", "A/B Testing", "Financial Reporting"],
      evidence: [
        { text: "Evaluated campaign performance across channels.", ref: "sarno" },
        { text: "Analyzed marketing and financial performance for executive decisions.", ref: "hunt-scanlon" },
        { text: "Certified in Google Analytics 360, Advanced Google Analytics and Google Analytics for Power Users.", ref: "certs" },
      ],
    },
    {
      id: "channels", name: "Digital Channels", glyph: "CHN",
      items: ["SEO", "Email Marketing", "Organic Social Media", "Paid Social", "Google Ads", "Subscription Performance Marketing", "Recruitment Marketing", "CRM & Marketing Automation"],
      evidence: [
        { text: "Ran email, social, SEO and branded content campaigns.", ref: "hunt-scanlon" },
        { text: "Supported email, social, SEO and paid advertising for recruitment clients.", ref: "kelly" },
        { text: "Supported SEO and online reputation initiatives.", ref: "sarno" },
      ],
    },
    {
      id: "business", name: "Business & Leadership", glyph: "LDR",
      items: ["Project Coordination", "Budget Management", "Billing", "Executive Reporting", "Event Marketing, Hosting & Planning", "Cross-Functional Collaboration", "Nonprofit Leadership"],
      evidence: [
        { text: "Managed a $6 million operating account and administered customer credit lines.", ref: "indasa" },
        { text: "Directed financial reporting, budgeting and forecasting.", ref: "hunt-scanlon" },
        { text: "Founded a mental health nonprofit in 2019 and serve as its treasurer; it has raised more than $40,000.", ref: "foundation" },
      ],
    },
  ],

  /* Tools & platforms, with years only where confirmed. */
  tools: [
    { group: "Social", items: ["Instagram", "TikTok", "Facebook", "YouTube", "X (Twitter)", "Sprout Social · 3 yrs", "Hootsuite · 3 yrs", "Later · 3 yrs"] },
    { group: "Ads & analytics", items: ["Google Ads · 3 yrs", "Google Analytics 4", "Meta Ads", "Excel · 5+ yrs", "SQL · working knowledge"] },
    { group: "CRM & automation", items: ["Salesforce · 2 yrs", "Marketo · 2 yrs", "HubSpot · 2 yrs"] },
    { group: "Web & creative", items: ["WordPress · 5 yrs", "Adobe Creative Suite", "Microsoft Office", "Sony Vegas Pro · 7 yrs", "Blender (3D)"] },
  ],
  experienceYears: [
    { value: "5", label: "years in marketing" },
    { value: "7", label: "years editing video" },
    { value: "5", label: "years managing social media" },
    { value: "5+", label: "years in paid social & A/B testing" },
    { value: "5", label: "years in event marketing" },
    { value: "3", label: "years in subscription performance marketing" },
  ],

  certifications: [
    { name: "Google Analytics 360", issuer: "Google" },
    { name: "Advanced Google Analytics", issuer: "Google" },
    { name: "Google Analytics for Power Users", issuer: "Google" },
    { name: "Amazon Ads Advanced Retail Certification", issuer: "Amazon Ads" },
    { name: "Amazon DSP Advanced Certification", issuer: "Amazon Ads" },
    { name: "LinkedIn SEO Foundations", issuer: "LinkedIn Learning" },
    { name: "Mental Health First Aider", issuer: "" },
  ],

  /* ---------------------------------------------------------------
     RESULTS — verified figures only
     kind: "marketing", "nonprofit" or "financial" (shown in separate bands)
     multiplier: used for the scale graphic (after ÷ before).
     --------------------------------------------------------------- */
  results: [
    {
      kind: "marketing", value: 2300, prefix: "+", suffix: "%",
      label: "Organic impressions", sub: "Up more than 2,300% within 90 days",
      org: "Sarno da Costa D'Aniello Maceri Webb LLC", multiplier: 24,
      context: "As temporary Marketing Director, I ran the firm's content program across website, blog and social channels. A 2,300% increase means the firm's organic impressions grew to roughly 24 times their starting level within 90 days.",
      project: "law-firm-organic-growth",
    },
    {
      kind: "marketing", value: 17000, prefix: "+", suffix: "%",
      label: "Social media engagement", sub: "Up more than 17,000% within 90 days",
      org: "Sarno da Costa D'Aniello Maceri Webb LLC", multiplier: 171,
      context: "Same firm, same 90 days. Attorney profiles, testimonial content and a steady editorial calendar took social engagement to about 171 times where it began.",
      project: "law-firm-organic-growth",
    },
    {
      kind: "marketing", value: 60, prefix: "+", suffix: "%",
      label: "Social engagement & viewership", sub: "Up 60%",
      org: "INDASA USA", multiplier: 1.6,
      context: "Leading social media strategy for an industrial abrasives manufacturer, I grew engagement and viewership by 60% — 1.6 times the previous level — alongside trade show and digital promotion work.",
      project: "indasa-social-growth",
    },
    {
      kind: "nonprofit", value: 40000, prefix: "$", suffix: "+",
      label: "Raised for mental health", sub: "More than $40,000 in fundraising revenue",
      org: "The Nicholas Negron Mental Health Foundation", multiplier: 0,
      context: "As founder and treasurer of The Nicholas Negron Mental Health Foundation, I've helped the foundation raise more than $40,000 in fundraising revenue — money that funds its work to end the stigma around mental illness.",
      project: "foundation-fundraising-events",
    },
    {
      kind: "financial", value: 6000000, prefix: "$", suffix: "",
      label: "Operating account managed", sub: "Financial and operational responsibility",
      org: "INDASA USA", multiplier: 0,
      context: "In my accounting role at INDASA USA I managed a $6 million operating account and administered customer credit lines. This is financial stewardship — not advertising spend, revenue generated or a marketing budget.",
      project: "",
    },
  ],

  /* ---------------------------------------------------------------
     FOUNDATION
     --------------------------------------------------------------- */
  foundation: {
    name: "The Nicholas Negron Mental Health Foundation",
    founded: "2019",
    role: "Founder / Treasurer / Social Media Manager",
    logo: "assets/nnmhf-logo.webp",
    // The head symbol from the logo, used as the floating background graphic in the Foundation section.
    mark: "assets/nnmhf-head-v2.webp",
    mission: "The foundation is dedicated to ending the stigma around mental illness — through awareness, community events, mental health education and scholarships.",
    personal: "I started the foundation in 2019 and have run its digital presence and its treasury ever since — the campaigns, the events, the fundraising and the conversations that happen around them. Together we've raised more than $40,000.",
    // From nnmhf.org. Edit freely; "link" is optional.
    initiatives: [
      { name: "Skirmish for a Smile", text: "Annual mental health paintball fundraiser held every August, with all proceeds going to mental health research and programs.", link: "https://www.nnmhf.org/events" },
      { name: "Out of the Darkness Walk", text: "A foundation team walking in the AFSP Out of the Darkness Walk in Bergen County, NJ." },
      { name: "Break the Stigma games", text: "Sponsored Waldwick high school basketball games during Mental Health Awareness Week." },
      { name: "Mental Health First Aid", text: "Eight-hour certification course that teaches people how to help someone in a mental health crisis." },
      { name: "Campus & school partners", text: "Fundraisers and awareness events with Johnson & Wales, High Point University and local elementary schools." },
      { name: "Scholarships", text: "Scholarship opportunities for students in the community.", link: "https://www.nnmhf.org/scholarship" },
      { name: "Trivia nights", text: "Community fundraisers that are as much about connection as about the cause." },
      { name: "Community lawn signs", text: "Positive mental health messages placed around the community." },
    ],
    // Add event recaps here. Each can have photos and video ids.
    // { status: "published", title: "Community Walk 2026", date: "May 2026",
    //   text: "…", photos: [{ src: "media/foundation/walk-1.jpg", alt: "…" }], videos: [] }
    events: [],
    future: "",
    website: "https://www.nnmhf.org/",
    donate: "https://www.nnmhf.org/support-us",
    instagram: "https://www.instagram.com/nnmhfoundation/",
    linkedin: "https://www.linkedin.com/company/the-nicholas-negron-mental-health-foundation/",
    email: "contact@nnmhf.org",
  },
};
