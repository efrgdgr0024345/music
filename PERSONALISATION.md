# Personal appearance and artist-owned websites

## Guest appearance and personal themes

Status: CONFIRMED

Use the C12 monochrome guest rule with its sole rotating Why choice matters button accent. Keep signup optional. Let users choose and change their palette after signup, with monochrome available. Keep personal appearance choices out of profiling and discovery. [Constitution, C12](CONSTITUTION.md) · [Decisions, D18, D30–D32](DECISIONS.md)

**Implications for implementers.** Apply themes to the central interface. Use the preview guide for the confirmed Settings controls and the demo reset on homepage reload. Verify contrast, keyboard access and readable control labels. [Decisions, D35, D44–D47](DECISIONS.md) · [Preview](docs/PREVIEW.md) · [Acceptance](ACCEPTANCE.md)

## Complete artist sites

Status: CONFIRMED

Artists choose their full site layout, typography, palette, content and navigation within applicable rights, hosting terms, safety and interoperability requirements. Serve the complete site and media directly from their chosen origin, with isolated shared starter accommodation and equivalent design freedom for free-start artists. Keep templates optional and let sites run independently of the central platform. Cover both site and media in export and migration. [Constitution, C01–C03, C13](CONSTITUTION.md) · [Decisions, D03, D19](DECISIONS.md)

**Implications for implementers.** M1 sites are labelled portable fixtures. M2 traces site and media to independent origins, checks operation with the central service offline, and verifies session isolation and stable share links after migration. [Roadmap](ROADMAP.md) · [Acceptance](ACCEPTANCE.md)

## Navigation and isolation candidates

Status: PROPOSED

- Link to the artist’s site with a clearly labelled transition and return path. Evaluate a separate browsing context while the central player continues.
- Use a minimal opt-in catalogue preview with validated metadata and stable links. Use standard HTTPS and the candidate versioned manifest for navigation and media pointers. [Architecture](ARCHITECTURE.md)
- Consider sandboxed embeds only with artist consent and explicit isolation. Preserve the C13 boundary for direct sites. Keep artist scripts and marketplace session credentials in separate trust zones. [Decisions, D23](DECISIONS.md) · [Security](SECURITY.md)

## Later personal settings

Status: OPEN

Account-backed settings belong to M3. Choose persistence and privacy controls when the account model is approved, and use the confirmed reset behaviour for M1. [Roadmap, M3](ROADMAP.md#m3--secure-minimum-backend) · [Decisions, D35](DECISIONS.md)
