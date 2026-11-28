# Security, privacy and safeguarding

## Trust model
Untrusted: all browser clients, uploaded files, remote artist hosts/catalogues, links, webhook payloads, user-generated text and artwork. Separate marketplace control plane, shared starter data plane, artist-owned hosts and external checkout. No root cloud keys, credentials or real personal data in public GitHub. Treat external audio as untrusted media. Do not install or expose a server on a borrowed/shared PC by default.

## Threats and controls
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

## Rights, safety and legal launch gates
Confirm Australian licensing requirements for recordings and compositions (including APRA AMCOS/PPCA where relevant), copyright reporting/takedown, dispute appeals, privacy, age-appropriate access, consumer protections and tax. Obtain qualified review of youth participation and financial arrangements before launch. Don't infer cultural identity or beliefs from user data; artist sharing voluntary. Indigenous cultural material and other community-specific rights may require separate permissions. No public private-data dumps.
## Vulnerability reporting
Until a dedicated private reporting channel is approved, use GitHub's private vulnerability reporting if enabled; otherwise request a private contact route without posting exploit details or secrets publicly. Maintainers must establish a private route before public launch. Log incidents with minimal personal data; revoke affected credentials and review affected users. Do not claim compliance certification from this document.
