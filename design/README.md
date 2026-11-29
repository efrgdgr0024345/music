# Bandwidth visual design pack

**ılIıı Bandwidth** — **Your Bandwidth - Your ideas - Your Royalties**

Reference assets and panel styling, not a production application or a mandatory artist-site template. The exact wordmark, public monochrome rule, post-signup personal colours and full artist control in BRAND.md / PERSONALISATION.md take precedence over any aesthetic proposal.

Use [Why These Choices Matter](../WHY_CHOICES_MATTER.md) to guide product and design choices.

## Visual references
- [Reconstructed conversation gallery](gallery.html) — 39 HTML/SVG concepts including historical branding, playback, calculators, dashboards, personal themes, kindness, governance and Open Studios; not a production app. Exact transient original photographs are unavailable.
- [Guest home and persistent player](guest-home.svg)
- [Signup colour selection](theme-panels.svg)
- [Artist ownership dashboard](artist-dashboard.svg)
- [Open Studios](open-studios.svg)
- [Panel styling tokens](tokens.css)
- [Photography and credits](PHOTOGRAPHY.md)

The four SVGs are original editable vector wireframes with intentionally illustrative artwork, not screenshots of implemented software. All identities, track names and numbers are fictional. Open Studios is future research, not M1 scope. No live functionality is implied. These reference files can be viewed directly in GitHub.

## Visual principles
Public shell is black #000000, white #FFFFFF and neutral greys only, including photos, album thumbnails, live indicators, focus and interaction states. Do not use red live badges or corporate accent colour before signup. Artist-owned external sites may use their own colours. After signup give users previewable theme panels; monochrome remains available. Store preferences without using them as personality/ranking signals. Suggested palettes are not corporate branding or required artist designs.
Keep the exact five Unicode logo characters ılIıı (U+0131 U+006C U+0049 U+0131 U+0131); don't substitute bars. Accessible label Bandwidth. Use text as source, not raster logo. Fonts: system sans/Inter candidate for interface, optional editorial serif for artist-authored stories. No paid fonts required.
A human independent record-store / editorial feeling: candid photography, expressive artist artwork, clear functional controls, no heavy shadows, decorative gradients or aggressive marketing. Use 8px spacing rhythm, 12–16px panel radius, 1px neutral borders, readable 16px body and 14px minimum secondary labels; no excessive nested cards. Target 44px touch controls, visible keyboard focus, WCAG AA contrast, reduced motion. On mobile, stack panels and retain player above bottom nav without obscuring content.
Guest home: top wordmark/search/sign-in; concise mission; emerging voices first; artist stories and local events next; library/queue and persistent transport. Use familiar play/pause/skip/seek/volume/shuffle but do not clone Spotify.
Artist dashboard: three sections matching tagline — hosting and bandwidth, ideas and catalogue/website, royalties and payments (distinguish sales proceeds). Show truthful ownership status, free starter limits, export, migration and governance access. Label simulated values. No forced colour or layout for artist-owned sites.
Open Studios: two video panes (single room optional), session title, artist links, visible consent/live status, optional captions, audio-only, quality, kindness, questions if enabled, support and share; no public viewer leaderboard. Monochrome guest indicators. Studio imagery is illustrative, not proof of live activity.
## Build guidance
Use local assets where permitted; responsive AVIF/WebP or JPEG, meaningful alt text, dimensions, lazy loading below fold, neutral fallbacks. Strip unneeded location metadata. No external tracking pixels, no arbitrary third-party scripts or forced photo downloads. Use optional photo source references in PHOTOGRAPHY.md to acquire properly licensed demo assets; do not label stock subjects as real Bandwidth members. Original artist images ultimately come from artist-owned origin and consented catalogue thumbnails.
