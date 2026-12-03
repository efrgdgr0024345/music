# Fair discovery — proposed algorithm design

Founder requirement: popular artists should progressively receive less platform-allocated promotion so new creators can be heard. Never block organic success. Direct search, follows, saved libraries, requested playlists and purchases remain unaffected.

## Creator governance — confirmed direction
Each creator has a dedicated section to express views about the algorithm. Every eligible person has one equal vote, including artists, poets and writers, regardless of popularity, income or hosting. AI synthesises proposals, preserves dissent and assists with candidate changes; it has no vote or autonomous deployment authority. Creators review summaries and explicitly vote. Approved versions are tested, publicly documented and reversible. See GOVERNANCE.md for proposed procedure and outstanding decisions. Existing fair exposure and deliberate listener choice protections remain founding commitments.

## Technical design

See [discovery implementation and evaluation](ARCHITECTURE.md#discovery-implementation) for the candidate algorithm, experimental weights, measurement and abuse controls.

## Accountability
Open recommendation logic and version history; publish aggregate exposure distribution, coverage, concentration, opt-outs, and artist-specific explanations. No paid ranking placements. Define what counts as exposure and qualify tests before rollout.
## Test cases
Equal-relevance underexposed artist receives greater chance; organic search unchanged; new artist gets opportunities with sparse data; popular artist still eligible; changing host doesn't reset exposure; skipped preload isn't a listen; listener controls respected; no infinite loop when eligible candidates are exhausted.
