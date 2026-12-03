# Bandwidth technical reference

This is the reference for implementation, technical research and preview operations. Except where marked as implemented, the designs below are proposed. The [constitution](CONSTITUTION.md), [decision register](DECISIONS.md), [roadmap](ROADMAP.md) and [acceptance checks](ACCEPTANCE.md) define commitments, approval status, milestones and release evidence.

## Implemented prototype

The three music fixtures each have a standalone artist page, MP3, artwork and schema 1 JSON manifest with stable artist/track IDs, byte length and SHA-256. The downloadable Midnight Collective ZIP contains all four files. The fixture tests compare the manifests with the checked-in audio and check how relative audio URLs resolve after rebasing. A local HTTP check served the source directory and the extracted ZIP on separate origins and verified matching IDs and audio hashes. Independent public HTTPS hosting, cross-host discovery and failover remain unverified.

The preview player loads audio through a fixed JavaScript catalogue. The fixture tests verify hashes offline. Runtime manifest loading, artist signatures, key history, independent payment settlement and resource allocation across hosts are unimplemented. The wallet field and Forward Fund are simulated.

See [preview behaviour](docs/PREVIEW.md) for what listeners can try and [the deployment instructions below](#preview-deployment-and-local-checks) to run it.

## Separation
Control plane: minimum necessary marketplace accounts, opt-in searchable catalogue pointers, playlists, discovery, event pointers, permissions, payment references, health status and creator governance data. Minimise central storage and requests; collect no unnecessary site activity.
Data plane: browser/player fetches audio directly from artist-controlled storage or the shared starter bucket. No marketplace audio proxy by default. Shared accounts still incur platform costs.
Artist owns files and hosting account, not the public internet itself. The artist's complete website (HTML/CSS/assets and music) is served directly by their cloud/service. Optional exportable templates; no mandatory central runtime or branding. Isolated free-start site hosting is the temporary exception. Migrate website and audio together. Never execute artist code in marketplace origin or forward marketplace credentials. See [artist-site autonomy](PERSONALISATION.md) and [creator governance](GOVERNANCE.md). Stable catalogue identifiers are independent of provider URLs.

## Provider strategy
Start with Cloudflare R2 Standard as a candidate for shared hosting (historically attractive egress pricing; recheck terms, request costs and quotas). Later adapters/templates for AWS S3, Backblaze B2, DigitalOcean Spaces, cPanel and ordinary HTTPS servers. No provider lock-in. Avoid requiring a VPS per artist.
Illustrative audio estimate: four minutes at 192 kbps = 5.76 MB per full play; 50 tracks = 288 MB; one million full plays = 5.76 TB. Excludes overhead, uploads, masters, artwork, requests, compute, backup and tax. Never promise zero costs. Obtain actual provider quotes; show AUD estimates with FX date, request assumptions and limits.

## Onboarding and migration
1. Register, confirm rights, upload within starter quota; isolate artist namespaces and enforce limits.
2. Show real usage, estimated cost, provider options and setup guide. Support browser uploads over low-bandwidth connections, resumable uploads and safe sign-out on shared devices. Investigate optional PC hosting only through isolated HTTPS delivery. Do not require exposing a personal or shared device or router.
3. Artist creates own account and scoped revocable credentials, never shares root keys.
4. Copy files and metadata, verify SHA-256 and sizes, run range/CORS/playback tests, switch catalogue atomically.
5. Keep old version until explicit approval and verified success; rollback on failure; delete only after approved retention window.
6. Support re-migration and export; preserve IDs, links, follows, playlists and purchase records. Export catalogue, artwork, stories and rights/payment references subject to privacy law.

## Delivery lab

Use only approved test accounts. Test a shared starter origin and at least two independently controlled HTTPS origins where feasible. Capture network evidence of direct delivery for both the complete artist site and its audio. Verify manifest validation, range requests, CORS, bounded prebuffer, cancellation, seek, skip, failure recovery and stable IDs through migration. See the [M2 exit criteria](ROADMAP.md#m2--distributed-delivery-laboratory).

## Artist-site integration
Marketplace stores only minimum opt-in catalogue/index fields, stable IDs and hosting URL pointers, permission/availability and necessary account, discovery and governance data. Optional minimal artist preview from validated metadata; authoritative website on artist host. Prefer top-level navigation/new tab with a clearly labelled return; evaluate persistent audio player in central shell while artist site opens separately. Do not inject artist scripts into privileged platform origin, proxy site pages or share marketplace session tokens. Optional sandboxed embeds only with artist consent and explicit isolation, no arbitrary third-party access to credentials. Artist pages may be colourful regardless of central theme. Open versioned manifest and standard HTTPS; validate URLs, CORS and ranges; document independent operation and migration.

## Open delivery contract
Versioned JSON manifest; permanent artist/album/track IDs; title, artist, duration, encoding, MIME, size, SHA-256, artwork, HTTPS delivery URL or authorised URL resolver, licence/rights, price/currency and playback/preload permissions. Use established interoperability formats where practical rather than inventing one unnecessarily.
HTTPS, correct MIME, range responses (206/Content-Range), CORS for permitted origins and browser APIs, health checks, signed expiring URLs for private/paid assets. Public manifests contain no secrets. Provide a Test My Hosting validator.

## Sharing and link previews

Generate copyable plain label plus URL, escaped HTML anchor, QR code and Open Graph title/description/image. Ordinary Facebook posts cannot embed arbitrary HTML anchor text; share URL and preview instead. External sites control actual rendering. Use stable IDs/redirects independent of storage. Do not promise third-party automatic recognition of symbol. Normalize names safely but preserve exact logo; use separate collision-resistant IDs.

## Player
Persistent play/pause/seek/skip, queue, shuffle/repeat, volume, quality, optional crossfade and gapless transitions. Candidate implementation: two audio elements or controlled range buffering; browser preload is only a hint. Bound prefetch by byte/time limits; cancel on queue change; respect artist opt-out, data saver and user controls. Test autoplay restrictions, mobile background playback, codecs, CORS, range support, slow networks and expired signed URLs. Don't claim gapless until measured. Buffering is not a play; distinguish requested bytes, playback started, qualified listen, completed and purchase.

## Discovery implementation

### Candidate policy
Separate user-directed playback from automatic recommendations. Use recent qualified recommendation impressions per artist, not lifetime streams alone. Allocate an explicit exploration budget to eligible underexposed artists. Sample among relevant candidates with inverse exposure weighting, bounded minimum and maximum weights, per-artist caps and rotating exposure windows. Reserve some genuinely random discovery and human curated options. Treat all numeric settings as experiments.
Illustrative starting distribution for automatic discovery: 35% undiscovered, 25% emerging, 20% growing, 15% established, 5% major. Not fixed policy or guaranteed outcomes. Targets depend on eligible catalogue and audience size. Avoid forcing irrelevant tracks.

### Evaluation
Compare responses relative to opportunities, not raw totals: distinct listeners, qualified listens, voluntary replay, saves, follows, direct support. Use uncertainty-aware estimates for small samples; avoid systematically punishing long or experimental music. Distinguish exposure, preload and listens. Do not treat sensitive identity or beliefs as inferred ranking signals; artist-controlled cultural descriptors are optional.
Allow listener controls for familiar/discovery balance, language, genres, local exploration, experimental and random modes; explain why a song was suggested and allow disabling personalisation.
Monitor repeat-upload/Sybil abuse, bots, coordinated streams, identity duplication, exposure concentration and unfair outcomes. Rate-limit eligibility, use proportionate verification, appeal and correction processes. Never publish private listener data.

## Governance data

Artist-hosted opinion section where practical, optional consented proposal submission to a minimal governance service; store only necessary proposal, eligibility, ballot and audit data. Separate identity verification from ballot choices. No central collection of unrelated artist-site activity. Allow export and correction, defined retention, no public personal-data dumps. Publish algorithm code and non-sensitive rules; prevent ballot stuffing and coercion without mandatory public legal names.

## Financial integration

The M5 sandbox uses artist-selected prices, external hosted checkout, verified webhooks, idempotent payment handling, explicit entitlements, refunds, disputes and reconciliation. Keep card handling with the checkout provider. Separate royalties, gross sales and net proceeds. Keep the opt-in Forward Fund distinct from payments and discovery. Model consent, opt-out, independent selection and aggregate accounting in the sandbox. Provider, fee schedule, fund structure and live settlement policy are open. See [the financial milestone](ROADMAP.md#m5--financial-sandbox) and [Forward funding](COMMUNITY.md#forward-funding). Blockchain and custom payment processing are outside the initial scope.

## Security and privacy

### Trust model
Untrusted: all browser clients, uploaded files, remote artist hosts/catalogues, links, webhook payloads, user-generated text and artwork. Separate marketplace control plane, shared starter data plane, artist-owned hosts and external checkout. No root cloud keys, credentials or real personal data in public GitHub. Treat external audio as untrusted media. Do not install or expose a server on a borrowed/shared PC by default.

### Threats and controls
| Risk | Required mitigation before applicable launch |
|---|---|
| Cross-artist access | Server-side ownership checks, tenant isolation, scoped signed URLs, test cross-tenant requests |
| Account takeover | Strong authentication, rate limits, MFA for privileged accounts, session rotation and revocation |
| Shared device privacy | No saved secrets, explicit sign-out, revoke sessions, clear sensitive local state, avoid persistent private caches |
| Malicious uploads | Size limits, file signature/type validation, safe filenames, quarantine where needed, isolated processing, no executable uploads |
| Remote URL abuse | HTTPS validation, block private/link-local/metadata targets on server fetches, validate DNS and redirects, time/size limits, SSRF tests |
| XSS and unsafe links | Escape user text, sanitise allowed markup, CSP, safe external links, no script execution from artist hosts |
| Unexpected bills | Quotas, rate limits, usage visibility, alerts, bounded prefetch, approved spending controls; no guarantee of hard caps if provider cannot enforce |
| Compromised provider credentials | Scoped revocable access, secret storage, rotation and audit; prefer artist-side setup |
| Data loss | Backups, restore drills, verified migration, retention and rollback before deletion |
| Payment fraud | Hosted checkout, webhook signature verification, idempotency, reconciliation, refund/dispute handling |
| Harassment and grooming | Consent, one-way moderated kindness for minors, block/report, no contact details or unrestricted stranger DMs, review escalation |
| IP tracking | Disclose direct host connection and minimise identifiers/referrers; no tracking pixels or unnecessary personal data |
| Discovery manipulation | Rate limits, duplicate identity/track abuse checks, audit, transparent appeals; no donor advantage |

### Additional controls

Apply least privilege, server-only secret storage, signed uploads and downloads, safe audio processing, an audit trail, and CSRF protection. Validate metadata and guard remote requests against DNS rebinding. Direct delivery exposes the listener's IP to hosting providers. Disclose this, minimise referrers and identifiers, and avoid cross-site tracking. See [security policy and reporting](SECURITY.md) for release gates and incident handling.

## Deployment
Static GitHub Pages may host a prototype only; real authentication, secure upload signing, payments and secrets need a backend. Existing cPanel/PHP is a candidate, not mandatory. Keep portable interfaces and document environment variables. No paid resources or production deployment without approval.

## Appearance implementation

Use accessible design tokens and contrast checks for selectable and custom colours. Provide keyboard and screen-reader controls. Theme data must not affect recommendations or be used for personality profiling. See [appearance requirements](PERSONALISATION.md#public-platform) and [visual design references](design/README.md).

## Media implementation

Use local assets where permitted; responsive AVIF/WebP or JPEG, meaningful alt text, dimensions, lazy loading below fold, neutral fallbacks. Strip unneeded location metadata. No external tracking pixels, no arbitrary third-party scripts or forced photo downloads. Use optional photo source references in [the photography reference](design/PHOTOGRAPHY.md) to acquire properly licensed demo assets; do not label stock subjects as real Bandwidth members. Original artist images ultimately come from artist-owned origin and consented catalogue thumbnails.

## Preview deployment and local checks

### First install on EasyAI

1. For a fresh install, upload the [current loader.php](https://raw.githubusercontent.com/efrgdgr0024345/music/main/loader.php) into the **music/** directory under the EasyAI document root.
2. Open [the Bandwidth installer](https://easyai.com.au/music/loader.php) over HTTPS and set and confirm a 6–12 digit installer PIN. Sign in on the next visit.
3. Choose **Check GitHub** and **Install this checked commit**. Open [the Bandwidth preview](https://easyai.com.au/music/).

The installer needs PHP 8.1 or newer, cURL and ZIP, verified HTTPS access to GitHub, and writable private storage above the document root on the same filesystem.

### Updates

Use the same installer and PIN. The console shows the exact commit after its **bandwidth-site** GitHub Actions check passes. It reads main once that branch has a checked Bandwidth build. Until then, the checked bandwidth-preview branch can supply the first review release.

**Install this checked commit** downloads that immutable snapshot, checks the SHA-256 manifest, stages the complete website, replaces the root loader when its bytes changed, then switches the homepage. Both the website and loader can be restored with **Restore previous release**. Versioned assets are retained so open tabs and rollbacks still work. No GitHub token or new file upload is needed for ordinary updates.

### Run locally

From the repository root, run **python3 -m http.server 8000** and open **http://localhost:8000/**. The relative-path build also works in a static web directory. Publish just **index.html**, **why-choice-matters.html**, **assets/** and **artists/** when using static hosting.

Regenerate the tracked manifest with **node tools/release-manifest.mjs** whenever website or loader files change. Local checks:

- **node --check assets/app.js**
- **node --test tools/site.test.mjs**
- **node tools/release-manifest.mjs --check**
- **php -l loader.php**
- **php tools/loader.test.php**

## Interoperability research leads
- Faircamp: https://simonrepp.com/faircamp/ — independent artist websites.
- Fairplayer: https://fairplayer.org/ — interoperable independent music playback.
- Mirlo: https://mirlo.space/ — open-source music commerce.
- Funkwhale: https://www.funkwhale.audio/ — federated music.
- Bandcamp: https://bandcamp.com/ — direct artist sales.
- Whereditgo: https://docs.whereditgo.diamonds/ — independent catalogue discovery.
- TuneCamp: https://scobru.github.io/tunecamp/project-overview.html — self-hosted music.
These are research leads from the discussion, not a verified current feature matrix. Recheck status, licences and compatibility before reuse; credit upstream authors.

## Technical research

These founder-requested investigations are outside M1. See [research objectives](RESEARCH_NOTES.md) and the [decision register](DECISIONS.md) for their status.

### Artist-owned cryptographic identity and creative provenance
Objective: artists can use personalised cryptographic keys to establish evidence linking their identity to their artwork, music, writing and other creative work, and independently verify that evidence at a later date.

Proposed design:
- Generate a public/private signing key pair under the artist's control, ideally on a trusted personal device or hardware-backed keystore. Never require disclosure of the private key to Bandwidth or store it in GitHub, public metadata or on a shared PC. Do not derive keys from artist names or weak passwords.
- Distinguish digital signatures (authenticity and integrity) from encryption (confidentiality). Use established cryptographic libraries and standards; evaluate Ed25519 and SHA-256 rather than inventing a cipher.
- Sign a versioned manifest binding the exact file hash, work ID, creator public key fingerprint, asserted authorship/rights, version, and optional predecessor/collaborator references. Keep originals private if desired; publish only the evidence the creator authorises.
- Obtain an independent trusted timestamp (e.g. evaluate RFC 3161 timestamping) or independently verifiable append-only publication evidence. A local date or signature alone cannot establish when a file first existed. Consider interoperable provenance approaches such as C2PA where applicable; check support before adoption.
- Provide portable downloadable evidence and a standalone verifier that works without a Bandwidth account. Artist-hosted proofs and optional minimal public key/fingerprint directory; avoid a mandatory central archive or blockchain.
- Support multi-creator signatures, version history, key rotation, revocation and secure backup/recovery; preserve historical verification and distinguish signing-time key status where reliable. Lost keys must not silently invalidate existing evidence or grant a new key ownership of old works.
- Shared-device and no-money access: signing is optional and must not become a barrier to publication or fair exposure. Offer safe deferred signing or separately trusted devices, never persistent private keys on borrowed PCs.

Limitations: a signature proves control of a signing key and integrity of signed bytes; a trusted timestamp supports existence by a date. Neither establishes legal copyright, original human creation, authorship, consent, priority over every competing claimant, or permission to use third-party work. Someone may sign stolen or AI-generated work. Identity binding, independent evidence, collaboration records and a fair rights dispute process are necessary. Exact hashes change when media is edited or transcoded; link derivative versions explicitly. Do not market this as conclusive proof of ownership or AI detection.

### Live performance check-ins — human connection and small venues
Objective: allow listeners to voluntarily check in when they see a local artist perform, to recognise real-world creative activity and help audiences discover smaller local venues and performers. Use as one possible counterbalance to mass-produced low-effort AI content, not a definitive test of humanity.

Proposed design:
- Artist or participating venue publishes an event in its own catalogue. Listener scans a time-limited event QR code or enters a short code, with a no-smartphone/accessible alternative where practical. No purchase necessary where attendance is free.
- Event challenge can be signed by the artist/venue, scoped to event and time, with nonce/replay controls. Deduplicate per attendee/event where appropriate; avoid requiring public real names. Consider optional venue confirmation and proportionate anti-fraud controls; collusion, shared codes and remote scans remain possible.
- Listener can choose a private attendance receipt, send kindness, follow the artist or discover upcoming performances. Public sharing is optional. Default to aggregate, privacy-preserving venue/artist statistics, not a public location history. No continuous GPS, background tracking, mandatory selfies, facial recognition or device fingerprinting. Minimise retention and collect no precise location unless genuinely necessary and explicitly consented to. Protect minors, small groups and sensitive venues; suppress small aggregate counts when needed.
- Potential creator-approved algorithm signal: recent independently corroborated live activity, bounded and nonexclusive; separate local discovery, small-venue listings and support for emerging acts. No automatic popularity multiplier for big concerts; assess opportunity relative to venue capacity and exposure. Never change user-directed playback, search, follows or purchases. No paid promotion in ranking.
- Artists who cannot perform live, are remote, disabled, young, studio-based, anonymous, or lack local venues must retain equal opportunity and governance votes. A verified performance is not evidence that every track is human-created; no check-in does not imply AI creation. AI-assisted art and live human performance can coexist. Consider voluntary process/provenance disclosures separately, with creator review and appeals; avoid unreliable AI detectors and blanket bans.

### Open Studios — live collaborative creation

Founder research idea: artists can voluntarily open their studios to audiences, allowing people to watch Artist A and Artist B create music together live. The focus is the creative process, not a polished concert or competition for attention. Viewers can experience songwriting, improvisation, rehearsals, recording, poetry, discussion and collaboration across locations or cultures.

Proposed design:
- Artists jointly schedule or start an open studio session; list a short description, collaborators, availability, access rules and optional artist-selected price or free access. Discovery can list upcoming and live sessions from artist-owned event manifests.
- Each participating artist controls whether camera, microphone, screen, unreleased work or studio location is shared. Obtain informed agreement from all participants before broadcasting or recording; any participant can pause or leave. Private working sessions must remain available and off-air by default. Do not disclose private addresses or incidental personal information.
- Separate the musicians' collaboration channel from the audience broadcast. For remote co-creation, investigate low-latency audio tools; ordinary video conferencing may be unsuitable for tightly synchronised playing. The audience may receive a delayed mix from an artist-approved broadcast provider or artist-operated server.
- Evaluate interoperable live delivery (e.g. WebRTC for collaboration, HLS for audience playback) and simple optional studio templates. Artist controls hosting, stream credentials, recordings and bandwidth limits. The marketplace indexes session metadata and permitted playback links only; no central video relay or recording archive by default. Live video costs can exceed audio costs; show estimates and allow quality/attendance caps, audio-only and no-cost alternatives where feasible.
- Audience can send moderated Kindness messages or optional questions when artists enable them. No unrestricted private contact with minors, no compulsory chat or recording, no visible popularity competition. Artist moderation, rate limits, reporting, block/mute, youth safeguards and consent-based access.
- Optional archives, behind-the-song notes and signed, timestamped collaboration/version records can link to the finished release if all relevant creators agree. Agree songwriting credits, rights and revenue splits before publishing joint work. Recording or broadcasting does not grant Bandwidth or viewers ownership or reuse rights.
- Creative-process evidence may help audiences appreciate human activity, but it cannot conclusively establish authorship or absence of AI. No obligation to broadcast, no automatic ranking advantage or penalty for private, anonymous, disabled, remote or under-resourced creators. Any discovery policy change requires equal-vote creator governance and tested, reversible implementation.
- Encourage collaboration and learning rather than watch-time maximisation, surveillance or pressure to perform creativity for the camera. Offer captions or transcripts where feasible with consent; allow artists to disable them for unreleased work.

Research gates: test artist-origin streaming, consent withdrawal and stop controls, access isolation, latency, costs, privacy, rights, moderation and accessibility using approved fictional/consented sessions. No public broadcast, new paid services, or implementation requirement for M1. Exact protocols, storage, fees and recording policy remain open.

### Later research gates
Prototype with synthetic signed manifests and fictional events; test tampering, wrong key, timestamp validation, rotation, offline verification, replay, shared codes, privacy and unequal access. Before production, review threat model, legal/privacy and youth safeguards, accessibility and venue workload. Any ranking impact must follow GOVERNANCE.md: creator proposals, AI-assisted summaries, equal votes, approved versioned tests and rollback. No live check-ins, actual keys, paid infrastructure or change to discovery policy in M1. Exact protocols, eligibility, retention and scoring remain open.
