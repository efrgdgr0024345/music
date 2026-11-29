# Codex project instructions

The Bandwidth repository is `https://github.com/efrgdgr0024345/music/`. The EasyAI preview is `https://easyai.com.au/music/` and its checked updater is `https://easyai.com.au/music/loader.php`. Verify hosted changes on these URLs.

Read README.md, CONSTITUTION.md, FOUNDATION.md, ARCHITECTURE.md, DISCOVERY.md, BRAND.md, COMMUNITY.md, ROADMAP.md, SECURITY.md, ACCEPTANCE.md, DECISIONS.md, CONTRIBUTING.md, PERSONALISATION.md and GOVERNANCE.md before changing code. Read [Why These Choices Matter](WHY_CHOICES_MATTER.md) for the design rationale and use it in feature and design reviews. CONSTITUTION.md defines the binding project commitments; DECISIONS.md distinguishes confirmed decisions from proposals. Founder requirements take precedence over proposed implementation details. This is a standalone project. Preserve the exact UTF-8 logo and tagline. Do not clone Spotify. Keep humans in control and make exit/migration easy.

## Visual references
Read design/README.md and design/PHOTOGRAPHY.md. The design/ folder includes four original SVG wireframes and reference CSS tokens. Use them as visual guidance, not a mandatory artist-site template. Respect monochrome guest UI with the rotating Why choice matters accent, optional post-signup colours, accessible controls and artist autonomy. The stock photos are credited source references only; binary downloads failed. Acquire permitted imagery separately if needed, record licensing, and do not misrepresent pictured people as platform members. Open Studios is future research, not an M1 deliverable.

## First task: working proof of concept, not a production marketplace
Inspect repository first. Build a responsive, accessible static prototype (GitHub Pages compatible, relative paths) using a strictly black/white/greyscale public interface with no corporate accent colour. Show signup colour panels and persistent personal themes in the demo; label simulated signup. Include home/discover, artist page, persistent player, queue, discovery control and artist dashboard/migration concept, zero-cost starter path, Kindness button and explicitly simulated Forward Fund. Use clearly marked fictional artists and original generated tones or explicitly licensed demo audio only, with provenance. Avoid fake functional controls; label simulated data and functions. Provide run instructions, screenshots where possible, decision log and tests.
Then prove direct audio delivery from at least two independently controlled HTTPS origins plus shared starter origin, using approved test accounts only. Show network evidence; demonstrate bounded prebuffer, seek, skip, and failure recovery. Prove manifest validation and stable IDs across migration. Do not claim success without tests.
Artist pages in the demo must be separate portable site packages, visibly labelled local fixtures until direct artist-origin hosting is tested. Demonstrate artist-controlled layout, theme and content, not centrally imposed templates. Include creator algorithm proposal and equal-vote governance concept with clearly simulated AI summaries/ballots. Do not claim real voting, live AI or authenticated accounts in static demo. Protect artist-origin isolation. For M2 prove standalone artist website as well as audio delivery.
## Subsequent milestones
1. Secure minimal backend and artist onboarding with quotas.
2. Provider adapter + reversible migration; export.
3. Fair discovery implementation and tests; transparency dashboard.
4. Artist stories, events, safe kindness workflow and stable share previews.
5. Payment and Forward Fund sandbox only; rights/legal, tax, safeguarding and governance review before production commerce.
6. Small real-world pilot after approval.
## Guardrails
No paid provisioning, real transactions, live production deployment, credentials in commits or unauthorised music. No unrelated projects, mobile apps, cryptocurrency or custom payment processor in initial scope. Avoid overengineering. Reuse licensed upstream work where suitable and credit it. Record assumptions and open decisions; do not silently change founding principles.
## Acceptance criteria
Exact brand renders/copies; intuitive mobile/desktop navigation; player actually plays permitted demo audio; no hidden audio proxy; next-track buffering distinct from play metrics; provider failure handled; stable share links; artist can see ownership state; exposure balancing never modifies direct user choices; no secrets; accessible controls; tests and limitations documented.
## Handoff
Work in reviewable commits/PRs. Report what changed, tests run, failures, decisions and next smallest useful step. Maintain project history in repo. Ask founder before consequential paid, legal, branding or production decisions. Use C01–C14 and ACCEPTANCE.md to trace requirements. Append approved changes to DECISIONS.md; do not silently change guardrails. Do not claim a test or milestone passed without evidence.
