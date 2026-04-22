/* =================================================================
   data.js — Portfolio Content Data
   =================================================================
   HOW TO ADD YOUR OWN WORK:
   1. Drop your image / GIF into  assets/images/
   2. For animations/videos paste a YouTube embed URL in mediaUrl.
   3. Copy one of the objects below, update the fields, save. Done!
   ================================================================= */

const portfolioData = [

  // ── GRAPHIC DESIGNS ──────────────────────────────────────────────
  {
    type: 'design',
    title: 'Brand Identity — Luna Coffee Co.',
    badge: 'Branding',
    badgeColor: 'rgba(99,102,241,0.80)',   // indigo
    description:
      'Full brand identity system designed in Adobe Illustrator & Photoshop — logo suite, colour palette, typography guide, packaging mockups, and social-media templates for a premium specialty-coffee startup.',
    tags: ['Illustrator', 'Photoshop', 'Branding'],
    // Replace with your own image path, e.g. 'assets/images/luna_coffee.jpg'
    mediaUrl: 'assets/images/photo1.png',
  },
  {
    type: 'design',
    title: 'Event Poster Series — Neon Gala 2025',
    badge: 'Print Design',
    badgeColor: 'rgba(236,72,153,0.80)',   // pink
    description:
      'A three-part event-poster series built in Adobe Photoshop using layered neon-light effects, custom typography, and bold gradient overlays. Designed for both digital and large-format print (A2).',
    tags: ['Photoshop', 'Typography', 'Print'],
    mediaUrl: 'assets/images/photo2.png',
  },
  {
    type: 'design',
    title: 'Social Media Kit — Fitness Brand',
    badge: 'Social Media',
    badgeColor: 'rgba(20,184,166,0.80)',   // teal
    description:
      'Complete Instagram & Facebook content kit — 12 post templates, 6 story frames, and a highlights cover set — designed in Figma and exported as editable Canva templates for the client\'s team.',
    tags: ['Figma', 'Canva', 'Social Media'],
    // Placeholder — replace with your real image
    mediaUrl: '',
  },
  {
    type: 'design',
    title: 'Product Label — Artisan Hot Sauce',
    badge: 'Packaging',
    badgeColor: 'rgba(245,158,11,0.80)',   // amber
    description:
      'Premium product label designed in Adobe Illustrator with hand-drawn chilli illustration, foil-stamp concept, and die-cut silhouette — printed in 4-colour CMYK on textured kraft paper.',
    tags: ['Illustrator', 'Packaging', 'CMYK'],
    // Placeholder — replace with your real image
    mediaUrl: 'assets/images/photo3.png'
  },

  // ── 2D ANIMATIONS & VIDEO EDITS ──────────────────────────────────
  {
    type: 'animation',
    title: 'Animated Logo Reveal — TechFlow SaaS',
    badge: '2D Animation',
    badgeColor: 'rgba(139,92,246,0.80)',   // violet
    description:
      'A 5-second kinetic logo reveal animation created in Adobe After Effects. Uses motion blur, easing curves, and particle burst effects to bring the brand mark to life for use in video intros and presentations.',
    tags: ['After Effects', 'Motion Graphics', 'Logo'],
    // Paste your YouTube embed ID, e.g. 'https://www.youtube.com/embed/YOUR_ID'
    mediaUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1',
  },
  {
    type: 'animation',
    title: 'Commercial Ad — Ice Cream Product Launch',
    badge: 'Video Edit',
    badgeColor: 'rgba(34,197,94,0.80)',    // green
    description:
      'A 30-second animated product commercial produced in Adobe After Effects and Premiere Pro. Features hand-crafted 2D character animation, dynamic text overlays, upbeat sound design, and colour-graded footage.',
    tags: ['After Effects', 'Premiere Pro', '2D Anim'],
    mediaUrl: 'assets/videos/8d9bab03ff197dd94118f7801cead902.mp4',
  },
  {
    type: 'animation',
    title: 'Explainer Video — FinTech App Walkthrough',
    badge: 'Explainer',
    badgeColor: 'rgba(59,130,246,0.80)',   // blue
    description:
      'A 90-second animated explainer video using flat 2D vector characters and smooth transitions — designed in Adobe Illustrator and animated in After Effects, narrated with professional VO and mixed audio.',
    tags: ['After Effects', 'Illustrator', 'Explainer'],
    // Replace with your YouTube embed URL
    mediaUrl: '',
  },
  {
    type: 'animation',
    title: 'Short Film Edit — "Echoes" (Cinematic)',
    badge: 'Video Edit',
    badgeColor: 'rgba(239,68,68,0.80)',    // red
    description:
      'A cinematic short-film edit assembled in Adobe Premiere Pro — multi-camera sync, colour grade in DaVinci Resolve, Foley sound design, and original score composition. Festival-format 4K export.',
    tags: ['Premiere Pro', 'DaVinci', 'Colour Grade'],
    // Replace with your YouTube embed URL
    mediaUrl: '',
  },
  {
    type: 'animation',
    title: 'Short Film Edit — "Echoes" (Cinematic)',
    badge: 'Video Edit',
    badgeColor: 'rgba(239,68,68,0.80)',    // red
    description:
      'A cinematic short-film edit assembled in Adobe Premiere Pro — multi-camera sync, colour grade in DaVinci Resolve, Foley sound design, and original score composition. Festival-format 4K export.',
    tags: ['Premiere Pro', 'DaVinci', 'Colour Grade'],
    // Replace with your YouTube embed URL
    mediaUrl: '',
  },
];
