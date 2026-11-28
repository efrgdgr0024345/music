# Fair discovery — proposed algorithm design

Founder requirement: popular artists should progressively receive less platform-allocated promotion so new creators can be heard. Never block organic success. Direct search, follows, saved libraries, requested playlists and purchases remain unaffected.

## Creator governance — confirmed direction
Each creator has a dedicated section to express views about the algorithm. Every eligible person has one equal vote, including artists, poets and writers, regardless of popularity, income or hosting. AI synthesises proposals, preserves dissent and assists with candidate changes; it has no vote or autonomous deployment authority. Creators review summaries and explicitly vote. Approved versions are tested, publicly documented and reversible. See GOVERNANCE.md for proposed procedure and outstanding decisions. Existing fair exposure and deliberate listener choice protections remain founding commitments.

## Candidate policy
Separate user-directed playback from automatic recommendations. Use recent qualified recommendation impressions per artist, not lifetime streams alone. Allocate an explicit exploration budget to eligible underexposed artists. Sample among relevant candidates with inverse exposure weighting, bounded minimum and maximum weights, per-artist caps and rotating exposure windows. Reserve some genuinely random discovery and human curated options. Treat all numeric settings as experiments.
Illustrative starting distribution for automatic discovery: 35% undiscovered, 25% emerging, 20% growing, 15% established, 5% major. Not fixed policy or guaranteed outcomes. Targets depend on eligible catalogue and audience size. Avoid forcing irrelevant tracks.

## Evaluation
Compare responses relative to opportunities, not raw totals: distinct listeners, qualified listens, voluntary replay, saves, follows, direct support. Use uncertainty-aware estimates for small samples; avoid systematically punishing long or experimental music. Distinguish exposure, preload and listens. Do not treat sensitive identity or beliefs as inferred ranking signals; artist-controlled cultural descriptors are optional.
Allow listener controls for familiar/discovery balance, language, genres, local exploration, experimental and random modes; explain why a song was suggested and allow disabling personalisation.
Monitor repeat-upload/Sybil abuse, bots, coordinated streams, identity duplication, exposure concentration and unfair outcomes. Rate-limit eligibility, use proportionate verification, appeal and correction processes. Never publish private listener data.
## Accountability
Open recommendation logic and version history; publish aggregate exposure distribution, coverage, concentration, opt-outs, and artist-specific explanations. No paid ranking placements. Define what counts as exposure and qualify tests before rollout.
## Test cases
Equal-relevance underexposed artist receives greater chance; organic search unchanged; new artist gets opportunities with sparse data; popular artist still eligible; changing host doesn't reset exposure; skipped preload isn't a listen; listener controls respected; no infinite loop when eligible candidates are exhausted.
