# Decision register

The baseline was recorded on 28 November 2026. Use CONFIRMED for an approved decision, PROPOSED for a draft and OPEN for a question that needs a decision. Append dated entries to preserve history.

D53–D56 replace D11–D17 in this review draft. [Original D11–D17 entries](https://github.com/efrgdgr0024345/music/blob/e7bd11f91ca75f38557b6d75111ebb9b7acdebc3/DECISIONS.md#L17-L23)

| ID | Status | Decision |
|---|---|---|
| D01 | CONFIRMED | Standalone artist-owned music ecosystem; no other project integration |
| D02 | CONFIRMED | ılIıı Bandwidth, exact Unicode symbol, share prefix, exact tagline; supersedes @Bandwidth@ |
| D03 | CONFIRMED | Shared starter infrastructure, easy move to own provider, open delivery standards |
| D04 | CONFIRMED | Zero-cost entry for people without money; access from shared PC/laptop |
| D05 | CONFIRMED | Familiar listening, no Spotify clone; prebuffer next song directly |
| D06 | CONFIRMED | Counterbalance popular artists in automatic discovery; give emerging talent exposure |
| D07 | CONFIRMED | Artist stories, culture, beliefs, history, events, ticket sales |
| D08 | CONFIRMED | Kindness button for short encouragement messages |
| D09 | CONFIRMED | Enable established artists to fund promising emerging artists and positive promotion |
| D10 | PROPOSED | Voluntary Forward Fund, no deductions without consent; independent review, non-financial mentoring |
| D18 | CONFIRMED | Central public website strictly black and white/greyscale until signup; users choose colour panels after signup; personal themes replace the earlier corporate palette |
| D19 | CONFIRMED | Artist controls the complete artist website, directly served from their cloud/service; central platform footprint must be minimal; free-start accommodation remains |
| D20 | CONFIRMED | Dedicated creator algorithm feedback section; each person has equal voting weight; AI synthesises views of artists, poets and writers to evolve discovery |
| D21 | PROPOSED | Human-reviewed AI summaries, explicit ballots, published policy versions, testing and rollback; no AI vote or unilateral deployment |
| D22 | OPEN | Governance charter, eligibility including younger creators and band members, quorum, thresholds, identity verification, oversight and transition of authority |
| D23 | PROPOSED | Independent artist origin navigation and optional sandboxed integration; exact theme panels and customisation controls |

Historical note. D18 superseded the D12 default palette and kept it as optional personal-theme inspiration.

| D24 | CONFIRMED | Explore artist-controlled cryptographic evidence of creative provenance and later verification; research side note, not a claim of conclusive copyright proof |
| D25 | CONFIRMED | Explore voluntary listener check-ins at local live performances to support human creativity and small venues; research side note |
| D26 | PROPOSED | Signing keys, trusted timestamps, portable verification, signed event codes and bounded creator-approved discovery signals; see RESEARCH_NOTES.md. Protocols and scoring remain open. No expansion of M1 scope. |

| D27 | CONFIRMED | Explore artist-controlled Open Studios where audiences voluntarily observe artists creating music together live; future research, not an M1 requirement |
| D28 | PROPOSED | Independent live delivery, consent-based collaboration, optional kindness/questions, portable signed creative history and artist-controlled archives; protocols and costs remain open |

## Prototype delivery — 28 November 2026

The founder requested Bandwidth’s usual one-file cPanel loader. The preview uses a checked GitHub commit and SHA-256 manifest to install the site and update the loader together. The AI Admin Research workspace is the temporary launch point. The website and installer use a dedicated child directory. This preserves the independent Bandwidth repository and the confirmed brand and hosting commitments (C09–C13).

## Design rationale — 29 November 2026

| ID | Status | Decision |
|---|---|---|
| D29 | CONFIRMED | Use [Why These Choices Matter](WHY_CHOICES_MATTER.md) as core design guidance and explain it publicly. The guide covers voluntary platform support, community-run marketplaces and artist-controlled portable identity alongside the founding commitments. |

The software licence, financial arrangements and identity implementation still require decisions. Any transfer involving listener data must respect their consent and privacy.

## Guest appearance — 29 November 2026

| ID | Status | Decision |
|---|---|---|
| D30 | CONFIRMED | The homepage’s Why choice matters button is the sole colour accent on the guest view. It draws a different colour from the existing palettes on each guest load. |

## Signup preferences — 29 November 2026

| ID | Status | Decision |
|---|---|---|
| D31 | CONFIRMED | Keep signup minimal and optional. Reveal music genres, poetry and wider interests on request. A selected interest opens a slider, and high ratings can offer more specific styles or topics. |
| D32 | CONFIRMED | Start signup with palette selection and the existing colour wash. Present the Kennedy quote, the Bandwidth wordmark and the artist-control message in an automatic sequence, followed by the optional interests. |
| D33 | CONFIRMED | Include poets alongside other creators under For artists and remove their separate homepage section and menu item. |
| D34 | CONFIRMED | Begin the quote in the last half-second of the wash. Lead the interest screen with Local artists and let interest buttons make space for their sliders and finer choices. |
| D35 | CONFIRMED | Shorten the quote scene from 7.8 to 6.24 seconds and clear the demo preferences on homepage reload for fresh testing. |
| D36 | CONFIRMED | Label the signup sliders Less and More above their tracks, and give signup a slimmer scrollbar. |

## Signup message — 1 December 2026

| ID | Status | Decision |
|---|---|---|
| D37 | CONFIRMED | Close the signup introduction with “Free the artist. Free the world.” |
| D38 | CONFIRMED | Place “Free the artist. Free the world.” above the signup wordmark, then show “100% Royalties to artists” and the line about who owned the presses, stages and airwaves on the next screen. |
| D39 | CONFIRMED | Hold the final signup scene for 1.5 seconds longer and ease the transitions into preferences and between categories, sliders and finer choices. |
| D40 | CONFIRMED | Follow the preferences step with a signup form offering email, phone number and wallet ID, a moving Bandwidth wordmark, and the animated privacy line above Continue. |

## Privacy message — 3 December 2026

| ID | Status | Decision |
|---|---|---|
| D41 | CONFIRMED | Type the entire privacy sentence at a natural cadence before popping each word from “never” through “sold” in sequence. |
| D42 | CONFIRMED | Type “your data.......”, pause, then type the second line at a human pace. After a second pause, pop only “never” and “sold”. |

## Privacy message — 4 December 2026

| ID | Status | Decision |
|---|---|---|
| D43 | CONFIRMED | Type “Your data.......”, then flash the caret three times before “Never Bought Borrowed Or Sold”. Give “Never” a quick, large pop and let “Sold” slowly brighten and end slightly larger. |
| D44 | CONFIRMED | Add post-signup Settings, click-to-apply custom colours, profile pictures and avatars, and a demo shop for artist-made avatar listings and simulated purchases. |
| D45 | CONFIRMED | Add a temporary signup bypass for testing. Expand Settings with the signup palettes and top-corner wash, per-text styling and CSS download, sample backgrounds, listening preferences and an interactive discovery explanation. |
| D46 | CONFIRMED | Put the temporary Bypass in the Kennedy quote scene. Keep the appearance controls open above the colour wave, and give Settings a wider frosted-glass panel. |
| D47 | CONFIRMED | Give palettes supporting colours and a development style guide. Keep image backgrounds under a consistent light-grey overlay and add full-frame music imagery. |
| D48 | CONFIRMED | Rename For artists to Creators. Add a visual art showcase with links to creator-owned shops and a local or worldwide collaboration preview. |
| D49 | CONFIRMED | Place the label “AI created placeholders” in the lower-left corner of generated images. |

## Change template
Date / proposed by / decision ID / status / context / alternatives / consequences / affected constitution clauses / approval evidence / rollback. Record approval evidence before marking a proposal CONFIRMED.

## Documentation structure — 4 December 2026

| ID | Status | Decision |
|---|---|---|
| D50 | CONFIRMED | Use [AGENTS.md](AGENTS.md) as the short agent entry point, [CONSTITUTION.md](CONSTITUTION.md) for founding commitments, this register for decision status and [ROADMAP.md](ROADMAP.md) for milestone scope. Cite the governing C and D IDs and state the status at the start of each major domain section. Keep later research outside M1. |

The 4 December Phase 1 instructions approved this structure for AGENTS.md, README.md, ROADMAP.md, ARCHITECTURE.md, COMMUNITY.md, DISCOVERY.md and PERSONALISATION.md. The guides distinguish the M1 static prototype from M2 independent-origin proof and trace binding requirements to C01–C14 and confirmed decisions. Mechanisms for payments, settlement, ownership proofs and portable identity remain OPEN.

The rationale and research consolidation require a separate go-ahead after review of the Phase 1 diff and agent guide. Reverting the documentation commits restores the earlier layout.

## Animated logo — 4 December 2026

| ID | Status | Decision |
|---|---|---|
| D51 | CONFIRMED | Use the existing moving five-bar mark for Bandwidth UI wordmarks. Keep a single scalable [SVG reference](reference/bandwidth-logo.svg) for its shape and motion. Preserve the exact brand text and sharing convention in C11 and D02. |

The 4 December branding instruction approved the moving logo and the shared reference. Use the resting pose for reduced motion and static formats, and keep the exact Unicode symbol available as text.

## Constitution revisions for review — 4 December 2026

| ID | Status | Decision |
|---|---|---|
| D52 | PROPOSED | Revise C02–C05, C08, C10, C13 and authority in [CONSTITUTION.md](CONSTITUTION.md) to cover artist-controlled cloud hosting, proportional network contributions, listener-led discovery, voluntary platform support and equal-vote community governance. |

If adopted, the artist cloud replaces D19’s complete-website requirement. D03’s shared starter can support artist-controlled instances. Artist-to-artist support under D09 is separate from voluntary platform donations. The download threshold, capacity calculation, safe device support, boost duration, donation administration and governance charter remain OPEN.

## Artist entry points and open standards — 4 December 2026

| ID | Status | Decision |
|---|---|---|
| D53 | PROPOSED | Each artist-run instance is a public entry point to the ecosystem. Distribute discovery and delivery across independent instances to remove dependence on one public marketplace page or operator. |
| D54 | PROPOSED | Keep the initial shared interface black and white until the visitor chooses a theme. Artists control how they present their work. Visitors choose how the interface looks and how they interact with it. |
| D55 | PROPOSED | Make the source code, live discovery rules and weights, proposed changes, and decision history publicly accessible to everyone at all times. Protect personal data and secrets. |
| D56 | PROPOSED | Share network resources over encrypted connections. An open standard lets independent providers offer optional fiat or cryptocurrency payments and set their own fees. Show the provider’s fees, the total cost and the artist’s proceeds before approval. |

D54 proposes a change to C12, D18 and D30 for the artist-run ecosystem. The choice of payment and settlement technology remains OPEN. [Research notes](RESEARCH_NOTES.md#4-shared-resources-and-lower-energy-payments)
