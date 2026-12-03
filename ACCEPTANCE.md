# Requirements and acceptance checks

Use C01–C14 in CONSTITUTION.md as traceability IDs. Mark each check PASS/FAIL/BLOCKED/NOT RUN with evidence, environment and commit. Do not turn a design demo into a production claim. Use the [technical reference](ARCHITECTURE.md) for implementation and local check commands.

| Check | Commitment | Evidence |
|---|---|---|
| Exact Unicode logo U+0131 U+006C U+0049 U+0131 U+0131 and tagline; share title and stable URL | C11 | Text/codepoint assertion, screenshots, copy/link test |
| Familiar accessible player and queue, original visual identity | C04 | Desktop/mobile, keyboard, screen reader, actual playback |
| No-cost upload pathway and no credit card | C02 | End-to-end test with quotas; demo separately labelled |
| Shared-device logout and no locally saved keys | C02,C09 | Session revocation and browser inspection |
| Direct HTTPS audio from artist host, no marketplace relay | C03,C10 | Network trace; two origins where authorised |
| Bounded next-track prefetch and cancellation | C03,C09 | Bytes/time limit test; no play counted for preload |
| Provider errors handled and migration preserves catalogue IDs | C01,C03 | Hash/size checks, rollback, old share URL works |
| Artist price/distribution/hosting controls | C01 | Permission and opt-out tests |
| Fair discovery increases opportunities at equal relevance; direct search/follows unchanged | C05 | Seeded simulation and integration tests; report distribution |
| No paid ranking, donor advantage or kindness ranking | C05,C07,C08 | Policy/unit tests |
| Voluntary stories and events; safe links and disclosure | C06 | Consent, sanitisation, accessibility |
| Kindness short/private/optional; youth safeguards | C07 | Rate limits, report/block, preset-only minor flow, moderation |
| Forward funding consent, opt-out, transparent accounting | C08 | Sandbox reconciliation, separate selection and discovery |
| Artist export and reversible changes | C01,C09 | Export completeness, restore/rollback test |
| No leaked secrets, cross-tenant access or unbounded remote fetch | C09,C10 | Security review, negative tests |
| Costs and legal rights accurately represented | C01,C10 | Updated provider assumptions, legal review and budget approval |

| Public UI monochrome with a rotating Why choice matters button colour; after signup choose/persist/reset accessible personal palette | C12 | Guest screenshots, theme tests, no theme-derived ranking |
| Artist's entire website runs directly from own origin with independent layout and export | C13 | Origin network trace, offline-central test, session isolation and migration |
| Equal creator votes regardless of income, hosting or catalogue size; no AI votes | C14 | Duplicate ballot and equal weighting tests, reviewable summaries and minority views |
| Algorithm changes are auditable, approved, tested and reversible | C14,C05,C09 | Proposal-to-release trace, rollback test, direct playback unchanged |

## Release gates
Prototype: local/static demo, no real accounts or funds, licensed fixtures, documented limitations. Pilot: explicit founder sign-off, approved budget, consent, security/privacy/licensing/safeguarding review, incident response, rollback, tested backups. Production: all applicable checks pass, support and moderation capacity, approved financial governance, trademark/domain clearance, operating budget and qualified review. Block on missing critical evidence. Use a release checklist in each PR; do not declare an entire milestone complete from screenshots alone.
