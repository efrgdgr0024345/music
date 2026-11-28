# Architecture — proposed, not implemented

## Separation
Control plane: minimum necessary marketplace accounts, opt-in searchable catalogue pointers, playlists, discovery, event pointers, permissions, payment references, health status and creator governance data. Minimise central storage and requests; collect no unnecessary site activity.
Data plane: browser/player fetches audio directly from artist-controlled storage or the shared starter bucket. No marketplace audio proxy by default. Shared accounts still incur platform costs.
Artist owns files and hosting account, not the public internet itself. The artist's complete website (HTML/CSS/assets and music) is served directly by their cloud/service. Optional exportable templates; no mandatory central runtime or branding. Isolated free-start site hosting is the temporary exception. Migrate website and audio together. Never execute artist code in marketplace origin or forward marketplace credentials. See PERSONALISATION.md and GOVERNANCE.md. Stable catalogue identifiers are independent of provider URLs.

## Provider strategy
Start with Cloudflare R2 Standard as a candidate for shared hosting (historically attractive egress pricing; recheck terms, request costs and quotas). Later adapters/templates for AWS S3, Backblaze B2, DigitalOcean Spaces, cPanel and ordinary HTTPS servers. No provider lock-in. Avoid requiring a VPS per artist.
Illustrative audio estimate: four minutes at 192 kbps = 5.76 MB per full play; 50 tracks = 288 MB; one million full plays = 5.76 TB. Excludes overhead, uploads, masters, artwork, requests, compute, backup and tax. Never promise zero costs. Obtain actual provider quotes; show AUD estimates with FX date, request assumptions and limits.

## Onboarding and migration
1. Register, confirm rights, upload within starter quota; isolate artist namespaces and enforce limits.
2. Show real usage, estimated cost, provider options and setup guide.
3. Artist creates own account and scoped revocable credentials, never shares root keys.
4. Copy files and metadata, verify SHA-256 and sizes, run range/CORS/playback tests, switch catalogue atomically.
5. Keep old version until explicit approval and verified success; rollback on failure; delete only after approved retention window.
6. Support re-migration and export; preserve IDs, links, follows, playlists and purchase records. Export catalogue, artwork, stories and rights/payment references subject to privacy law.

## Open delivery contract
Versioned JSON manifest; permanent artist/album/track IDs; title, artist, duration, encoding, MIME, size, SHA-256, artwork, HTTPS delivery URL or authorised URL resolver, licence/rights, price/currency and playback/preload permissions. Use established interoperability formats where practical rather than inventing one unnecessarily.
HTTPS, correct MIME, range responses (206/Content-Range), CORS for permitted origins and browser APIs, health checks, signed expiring URLs for private/paid assets. Public manifests contain no secrets. Provide a Test My Hosting validator.

## Player
Persistent play/pause/seek/skip, queue, shuffle/repeat, volume, quality, optional crossfade and gapless transitions. Candidate implementation: two audio elements or controlled range buffering; browser preload is only a hint. Bound prefetch by byte/time limits; cancel on queue change; respect artist opt-out, data saver and user controls. Test autoplay restrictions, mobile background playback, codecs, CORS, range support, slow networks and expired signed URLs. Don't claim gapless until measured. Buffering is not a play; distinguish requested bytes, playback started, qualified listen, completed and purchase.

## Security and privacy
Least privilege, tenant isolation, server-only secrets, signed uploads/downloads, upload size/type checks, safe audio processing, rate limiting, quotas, budget alerts, audit trail, secure sessions, CSRF protection, access controls, MFA for admins, backups and restore tests. Validate remote URLs and prevent SSRF (including private/link-local addresses, DNS rebinding and redirects); never execute remote catalogue content. Escape HTML and validate metadata. Direct delivery exposes listener IP to hosting providers; disclose, minimise referrer and identifiers, no cross-site tracking. Never store credentials in GitHub or browser code. Payment via hosted checkout and verified webhooks, idempotency and explicit entitlements; do not handle card details.
## Deployment
Static GitHub Pages may host a prototype only; real authentication, secure upload signing, payments and secrets need a backend. Existing cPanel/PHP is a candidate, not mandatory. Keep portable interfaces and document environment variables. No paid resources or production deployment without approval.
