# Codex project instructions

Read README.md, FOUNDATION.md, ARCHITECTURE.md, DISCOVERY.md and BRAND.md before changing code. Founder requirements take precedence over proposed implementation details. This is a standalone project. Preserve the exact UTF-8 logo and tagline. Do not clone Spotify. Keep humans in control and make exit/migration easy.

## First task: working proof of concept, not a production marketplace
Inspect repository first. Build a responsive, accessible static prototype (GitHub Pages compatible, relative paths) using the proposed visual system. Include home/discover, artist page, persistent player, queue, discovery control and artist dashboard/migration concept. Use clearly marked fictional artists and original generated tones or explicitly licensed demo audio only, with provenance. Avoid fake functional controls; label simulated data and functions. Provide run instructions, screenshots where possible, decision log and tests.
Then prove direct audio delivery from at least two independently controlled HTTPS origins plus shared starter origin, using approved test accounts only. Show network evidence; demonstrate bounded prebuffer, seek, skip, and failure recovery. Prove manifest validation and stable IDs across migration. Do not claim success without tests.
## Subsequent milestones
1. Secure minimal backend and artist onboarding with quotas.
2. Provider adapter + reversible migration; export.
3. Fair discovery implementation and tests; transparency dashboard.
4. Artist stories and events; stable share previews.
5. Payment sandbox only; rights/legal review before production commerce.
6. Small real-world pilot after approval.
## Guardrails
No paid provisioning, real transactions, live production deployment, credentials in commits or unauthorised music. No unrelated projects, mobile apps, cryptocurrency or custom payment processor in initial scope. Avoid overengineering. Reuse licensed upstream work where suitable and credit it. Record assumptions and open decisions; do not silently change founding principles.
## Acceptance criteria
Exact brand renders/copies; intuitive mobile/desktop navigation; player actually plays permitted demo audio; no hidden audio proxy; next-track buffering distinct from play metrics; provider failure handled; stable share links; artist can see ownership state; exposure balancing never modifies direct user choices; no secrets; accessible controls; tests and limitations documented.
## Handoff
Work in reviewable commits/PRs. Report what changed, tests run, failures, decisions and next smallest useful step. Maintain project history in repo. Ask founder before consequential paid, legal, branding or production decisions.
