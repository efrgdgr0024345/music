# Roadmap — small, demonstrable milestones

**M1 is the current focus.** Use the [Constitution](CONSTITUTION.md) and [Decisions](DECISIONS.md) for rules and decision status, and [Acceptance](ACCEPTANCE.md) for evidence and release gates.

## M0 — documentation baseline

The founding documents, constitution, threat model, requirements, decision register and contribution process are committed.

## M1 — browser prototype, GitHub Pages compatible

- Build a responsive static home/discover screen, artist pages, library and queue, and a persistent player with working controls. Use relative paths, fictional profiles and original or expressly licensed demo audio.
- Use the confirmed brand and appearance (C11–C12, D02, D18, D30). Keep the signup and Settings demos aligned with their confirmed decisions and the [preview walkthrough](docs/PREVIEW.md).
- Show the zero-cost starter path, artist ownership dashboard and migration concept. Use labelled, portable artist-site fixtures with artist-defined design.
- Show emerging-artist discovery, Kindness, Forward Fund and creator proposals and equal voting as labelled demonstrations. Accounts, public uploads, message delivery, live AI, live votes and real payments are outside the static demo.

**Exit evidence.** Keyboard and mobile checks, permitted audio playback, readable brand, meaningful navigation, screenshots and run instructions. Founder reviews the experience before expanding scope.

## M2 — distributed delivery laboratory

- Use authorised test origins, including a shared starter origin and at least two independently controlled HTTPS origins where feasible. Trace complete artist websites and audio to their origins and verify session isolation.
- Test manifests, range support, CORS, seek, bounded prebuffer, skip, cancellation and error recovery. Verify stable IDs and links across migration with hashes, rollback and explicit cleanup approval.
- If test hosts are unavailable, label local fixtures and the evidence still needed. Get approval before provisioning paid resources.

**Exit evidence.** Network traces and test results, with browser and device limits and costs documented.

## M3 — secure minimum backend

Plan accounts, scoped permissions, quotas, upload signing, file safety, catalogue validation, abuse reporting, secure sessions, saved profile settings and deletion/export. Provide the no-credit-card starter path and safe shared-device sign-out.

**Exit evidence.** Security and restore tests, threat review, privacy and rights review, and a sustainable budget before public signup.

## M4 — fair discovery and community

Implement approved exposure policy and creator governance, with deliberate listener choices protected. Test with simulations before pilot data. Add artist-controlled stories and events and safe Kindness delivery. [Discovery](DISCOVERY.md) · [Governance](GOVERNANCE.md)

**Exit evidence.** Fairness tests, published metric definitions, opt-outs, moderation and reporting tests, youth safeguards and founder review.

## M5 — financial sandbox

Exercise artist-selected prices, simulated checkout, refunds, entitlements and Forward Fund consent and accounting. Distinguish royalties, gross sales and net proceeds. Payment and settlement mechanisms, fees, and the fund’s legal and accounting arrangements remain OPEN (D16).

**Exit evidence.** Reconciled sandbox ledger, consent and opt-out tests, and legal, tax, rights and safeguarding review before any real payments or transfers.

## M6 — limited pilot, only after approval

Invite a small consenting artist and listener group. Monitor reliability, costs, fairness, moderation and support capacity. Agree on stopping conditions, budget and rollback.

**Exit evidence.** Meet the applicable [release gates](ACCEPTANCE.md#release-gates) and obtain approval before public production.

## Scope boundaries

Mechanisms for ownership proofs and portable identity remain OPEN. Provenance, live check-ins, Open Studios and artist-owned PC hosting are outside M1. [Research notes](RESEARCH_NOTES.md) · [Decisions, D17, D24–D29](DECISIONS.md)

Initial scope excludes native mobile apps, custom payment processing, compulsory subscriptions, paid recommendation placement, advertising networks, unrelated sites and extensive microservices. Prefer compatible licensed work with attribution. Domain and trademark remain OPEN (D14).
