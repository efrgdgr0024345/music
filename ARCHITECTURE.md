# Architecture

See the [roadmap](ROADMAP.md) for scope, [security](SECURITY.md) for trust boundaries, and [acceptance](ACCEPTANCE.md) for delivery evidence.

## Direct delivery and portable sites

Status: CONFIRMED

| Implication for implementers | Authority |
|---|---|
| Serve the complete artist site from the artist’s own origin. Fetch audio, including next-track prebuffer, directly from the selected artist host or shared starter origin. Keep artist sites and audio out of central relays. | [Constitution, C02–C03, C13](CONSTITUTION.md), [Decisions, D03, D05, D19](DECISIONS.md) |
| Keep the central catalogue small and preserve links when an artist changes providers. Keep the starter path available and migration reversible. | [Constitution, C01–C03, C10, C13](CONSTITUTION.md), [Decisions, D03–D04, D19](DECISIONS.md) |

M1 uses labelled local fixtures. M2 tests independent site and audio origins, including requests made without the central site or a privileged marketplace session. Keep marketplace credentials off artist origins and secrets out of public manifests. [Roadmap](ROADMAP.md) · [Personalisation](PERSONALISATION.md) · [Security](SECURITY.md)

## Catalogue and delivery contract

Status: PROPOSED

| Part | Candidate design |
|---|---|
| Central catalogue | Minimum necessary opt-in pointers, accounts, playlists, permissions, discovery, event, governance and host health data |
| Versioned manifest | Provider-independent artist, album and track IDs, title, artist, duration, artwork, encoding, MIME type, size, SHA-256, rights, price and currency, playback and preload permissions, and an HTTPS delivery URL or authorised resolver |
| Host checks | Correct MIME type, range responses (206 and Content-Range), CORS for permitted origins, health checks and a Test My Hosting validator |
| Private media | Scoped, expiring URLs |

Prefer established interoperable formats. Follow the trust model for untrusted URLs and metadata, and disclose direct-host exposure of listener IP addresses. [Security](SECURITY.md)

## Starter hosting

Status: PROPOSED

D11 names Cloudflare R2 Standard as a candidate for shared hosting. Evaluate compatible providers, including AWS S3, Backblaze B2, DigitalOcean Spaces, cPanel and ordinary HTTPS servers. Compare cost and portability without requiring each artist to run a server. [Decisions](DECISIONS.md)

At 192 kbps, a four-minute full play is about 5.76 MB, 50 tracks about 288 MB, and one million full plays about 5.76 TB. Add requests, overhead, compute, uploads, masters, artwork, backup and tax to any estimate. Check current provider rates and quotas, and document AUD estimates, exchange-rate date and usage assumptions.

## Onboarding and migration

Status: PROPOSED

1. Confirm rights and isolate uploads within starter quotas. Show actual usage, estimated costs and artist-selected provider options.
2. Have the artist create and control their account with scoped, revocable credentials. Keep root keys out of the workflow.
3. Copy site, audio and metadata together. Check SHA-256, sizes, CORS, ranges and playback before switching catalogue pointers atomically.
4. Preserve IDs, links, follows, playlists and purchase records. Retain the previous version for rollback and obtain approval before deletion after the retention window.
5. Support repeat migration and export of the site, catalogue, artwork, stories and permitted rights and payment references.

## Player and buffering

Status: PROPOSED

For D05’s direct next-track prebuffer, evaluate two audio elements or controlled range buffering. Bound requests by bytes and time, cancel when the queue changes, and respect artist opt-out, listener controls and data saver. Browser preload is a hint. [Decisions](DECISIONS.md)

**Implications for implementers.** Measure start, seek, transitions and failure recovery across mobile, codecs, slow networks and expired URLs. Qualify any gapless or crossfade claim with results. Track preloaded bytes, playback starts, qualified listens, completion and purchases separately.

## Open service choices

Status: OPEN

The static preview and its checked cPanel updater have their own run instructions. D11 leaves the backend choice open and lists cPanel/PHP as a candidate. Live accounts, signed uploads and private credentials require backend controls. [Preview](docs/PREVIEW.md) · [Security](SECURITY.md)

Mechanisms for payments, settlement, ownership proofs and portable identity remain open. Keep research and later financial work outside the M1 delivery contract. [Decisions, D14–D17 and D24–D29](DECISIONS.md) · [Research notes](RESEARCH_NOTES.md)
