# Research side notes

Status: RESEARCH ONLY

The first notes were recorded on 28 November 2026. These topics are for exploration outside M1. Follow the Constitution and decision register for approved direction.

## 1. Artist-owned cryptographic identity and creative provenance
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

## 2. Live performance check-ins — human connection and small venues
Objective: allow listeners to voluntarily check in when they see a local artist perform, to recognise real-world creative activity and help audiences discover smaller local venues and performers. Use as one possible counterbalance to mass-produced low-effort AI content, not a definitive test of humanity.

Proposed design:
- Artist or participating venue publishes an event in its own catalogue. Listener scans a time-limited event QR code or enters a short code, with a no-smartphone/accessible alternative where practical. No purchase necessary where attendance is free.
- Event challenge can be signed by the artist/venue, scoped to event and time, with nonce/replay controls. Deduplicate per attendee/event where appropriate; avoid requiring public real names. Consider optional venue confirmation and proportionate anti-fraud controls; collusion, shared codes and remote scans remain possible.
- Listener can choose a private attendance receipt, send kindness, follow the artist or discover upcoming performances. Public sharing is optional. Default to aggregate, privacy-preserving venue/artist statistics, not a public location history. No continuous GPS, background tracking, mandatory selfies, facial recognition or device fingerprinting. Minimise retention and collect no precise location unless genuinely necessary and explicitly consented to. Protect minors, small groups and sensitive venues; suppress small aggregate counts when needed.
- Potential creator-approved algorithm signal: recent independently corroborated live activity, bounded and nonexclusive; separate local discovery, small-venue listings and support for emerging acts. No automatic popularity multiplier for big concerts; assess opportunity relative to venue capacity and exposure. Never change user-directed playback, search, follows or purchases. No paid promotion in ranking.
- Artists who cannot perform live, are remote, disabled, young, studio-based, anonymous, or lack local venues must retain equal opportunity and governance votes. A verified performance is not evidence that every track is human-created; no check-in does not imply AI creation. AI-assisted art and live human performance can coexist. Consider voluntary process/provenance disclosures separately, with creator review and appeals; avoid unreliable AI detectors and blanket bans.

## 3. Open Studios — live collaborative creation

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

## Later research gates
Prototype with synthetic signed manifests and fictional events; test tampering, wrong key, timestamp validation, rotation, offline verification, replay, shared codes, privacy and unequal access. Before production, review threat model, legal/privacy and youth safeguards, accessibility and venue workload. Any ranking impact must follow GOVERNANCE.md: creator proposals, AI-assisted summaries, equal votes, approved versioned tests and rollback. No live check-ins, actual keys, paid infrastructure or change to discovery policy in M1. Exact protocols, eligibility, retention and scoring remain open.

## 4. Shared resources and lower-energy payments

Status: RESEARCH ONLY

Draw on Bitcoin’s independently operated peers and signed records for inspiration. Explore encrypted connections for shared resources and independent verification of catalogue updates. Keep payment optional and evaluate settlement independently of music delivery and discovery. [Decisions, D53–D56](DECISIONS.md#artist-entry-points-and-open-standards--4-december-2026)

| Option | Fit for the ecosystem |
|---|---|
| Fiat payment providers | Support optional payments through existing bank rails. Compare provider availability, total fees and refund handling. Australia’s New Payments Platform is one example. [Reserve Bank of Australia](https://www.rba.gov.au/payments-and-infrastructure/new-payments-platform/) |
| Proof of stake | Offer optional crypto settlement through a network that uses staking to secure consensus. Compare fees, custody and validator concentration. [Ethereum energy overview](https://ethereum.org/en/energy-consumption/) |
| Quorum-based consensus | Use agreement among trusted groups of validators in place of mining. Compare payment-provider coverage and the concentration of trust. [Stellar Consensus Protocol](https://developers.stellar.org/docs/learn/fundamentals/stellar-consensus-protocol) |
| Bitcoin payment channels | Move transfers off-chain while retaining the underlying mining network for settlement. Use as a comparison for fees, liquidity and energy demand. [Lightning paper](https://lightning.network/lightning-network-paper.pdf) |

Compare the full payment path, including electricity use, emissions, fees, settlement, refunds and provider choice. Keep fee-setting with each provider and give artists and listeners clear quotes before they choose. Payment and settlement mechanisms remain OPEN.
