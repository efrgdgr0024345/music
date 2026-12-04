# Fair discovery

## Discovery and creator authority

Status: CONFIRMED

Counterbalance accumulated popularity in automatic promotion so underexposed creators have a chance to be heard. Preserve deliberate search, follows, saved libraries, requested playlists, purchases and playback. Keep paid placements, Kindness and donor status out of ranking. [Constitution, C05, C07–C08](CONSTITUTION.md) · [Decisions, D06](DECISIONS.md)

Equal creator votes and AI-assisted deliberation govern discovery. Use the creator governance guide for the proposed process and open charter questions. [Constitution, C14](CONSTITUTION.md) · [Decisions, D20–D22](DECISIONS.md) · [Governance](GOVERNANCE.md)

**Implications for implementers.** Keep user-directed selection separate from recommendation ordering. The M1 comparison uses the demo catalogue and labelled governance simulation. [Preview](docs/PREVIEW.md) · [Roadmap](ROADMAP.md)

## Candidate policy

Status: PROPOSED

Use recent qualified recommendation impressions and reserve an exploration budget for underexposed artists. Sample among relevant candidates with bounded inverse-exposure weights, per-artist caps and rotating windows. Include random discovery and human-curated options. [Decisions, D13](DECISIONS.md)

| Illustrative cohort | Example share of automatic discovery |
|---|---:|
| Undiscovered | 35% |
| Emerging | 25% |
| Growing | 20% |
| Established | 15% |
| Major | 5% |

These are experiment inputs. Check relevance and eligible catalogue size before using them in a test.

## Evaluation and transparency

Status: PROPOSED

- Measure unique listeners, qualified listens, replay, saves, follows and support relative to opportunity. Distinguish exposure, preloads and listens. Account for sparse data and varied track lengths and styles.
- Offer controls for familiarity, exploration, language, genres, locality and experimental or random listening. Explain suggestions and provide a personalisation opt-out. Keep beliefs and sensitive identity out of inferred ranking signals. Artist-provided cultural descriptors are voluntary.
- Monitor bots, repeat uploads, duplicate identities, coordinated streams and exposure concentration. Consider rate limits, proportionate verification and appeals.
- Publish versioned logic, aggregate exposure, coverage, concentration and opt-outs, and give artists explanations without disclosing private listener data.

## Policy checks

Status: PROPOSED

Check that underexposed artists gain opportunities at equal relevance, including with sparse data. Verify that popular artists remain eligible, direct choices and listener controls work, changing hosts preserves exposure, skipped preload counts as no listen, and exhausted candidate sets terminate. Record results with the [acceptance checks](ACCEPTANCE.md).

## Open policy questions

Status: OPEN

Agree on exposure definitions, targets and weights through the approved creator process before rollout. D13 supplies candidates, and D22 leaves eligibility, quorum and the transition of authority open. [Decisions](DECISIONS.md) · [Governance](GOVERNANCE.md)
