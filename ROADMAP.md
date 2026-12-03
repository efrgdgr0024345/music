# Roadmap — small, demonstrable milestones

## M0 — documentation baseline
Deliver founding documents, constitution, threat model, requirements, decision register and contribution process. Status: documentation committed; no assertion of working software. See [the technical reference](ARCHITECTURE.md) for the implementation and research details.

## M1 — browser prototype, GitHub Pages compatible
Build a responsive home/discover screen, artist pages, library/queue, persistent audio player, artist ownership dashboard and free-start onboarding. Use exact brand, monochrome public UI and post-signup colour selection. Include portable independent artist-site fixtures, artist-defined design and simulated creator proposal/equal-vote governance. Include emerging artist discovery, a kindness UI and an explicitly simulated Forward Fund. Use fictional artist profiles and original generated or expressly licensed demo audio. Player controls must actually work; mark other unavailable actions as demo. No secrets, login simulation that claims authentication, real message delivery or payments.
Exit: keyboard and mobile checks, permitted audio playback, readable brand, meaningful navigation, screenshots and simple run instructions. Founder reviews UX before expanding.

## M2 — distributed delivery laboratory
Use the [delivery lab](ARCHITECTURE.md#delivery-lab) to prove independent artist-site and audio delivery, origin isolation, and reversible migration with stable IDs and approved cleanup. No paid resources without approval.
Exit: measured evidence, not assertions; document browser/device limits and costs. If hosts are unavailable use local fixtures and label limitation.

## M3 — secure minimum backend
Accounts, scoped permissions, tenant quotas, upload signing, file safety, catalogue validation, abuse reporting, secure sessions and deletion/export. Provide no-credit-card free-start path, shared-device sign-out, optional safe self-hosting research. Establish sustainable budget before public signup.
Exit: security tests, restore test, threat review and privacy/rights review.

## M4 — fair discovery and community
Implement transparent exposure policy and approved creator governance workflow (equal ballots, reviewed AI summaries, versioned policy and human release approval) with user-directed playback untouched; simulate distribution, then test against pilot data. Implement artist-controlled stories, events and safe kindness workflow. No unrestricted minor DMs. Test opt-outs, moderation and reporting.
Exit: fairness tests, published metrics definitions, safeguards and founder review.

## M5 — financial sandbox
Prototype artist-selected prices and payments using the [financial integration design](ARCHITECTURE.md#financial-integration). Distinguish royalties, gross sales and net proceeds. Design opt-in Forward Fund with independent selection and public aggregate accounting. No real payments or transfers.
Exit: reconciled sandbox ledger, consent/opt-out tests, legal/tax/rights and safeguarding review before real funds.

## M6 — limited pilot, only after approval
Small consenting artist/listener group; monitor reliability, costs, fairness, moderation and support capacity. Agree stopping conditions, budget and rollback. Do not launch public production until all gates in ACCEPTANCE.md are met.

## Post-sign-in personalisation

- [x] In the signup preview, slide **Join Bandwidth** left to make room for a Settings cog and show a dismissible **“Personalize your experience”** tip with a bouncing arrow.
- [x] In Settings, let listeners pick any colour and click or tap anywhere in the page preview to apply it from that point.
- [x] Let listeners load a profile picture or choose an avatar in the preview.
- [x] Add **Buy avatar** at the bottom of Settings. Demo artists can brand and price local listings, and listeners can try a simulated purchase.
- [ ] Connect profile settings to signed-in accounts in M3 and prototype actual checkout in the M5 financial sandbox.

## Not in initial scope
Mobile native apps, custom payment processing, blockchain, compulsory subscriptions, paid recommendation placement, advertising networks, unrelated sites, extensive microservices. Prefer reuse and attribution of compatible open-source work. Domain and trademark unresolved.
