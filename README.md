# A166944 Lean research

A public Lean workspace for investigating OEIS A166944.

The long-term target is the conjecture formalized as `OeisA166944.conjecture` in
[google-deepmind/formal-conjectures](https://github.com/google-deepmind/formal-conjectures).
This repository is **research in progress**: it contains kernel-checked partial
results and reproducible experiments, not a claimed proof of the open conjecture.

Parent research tracker and final integration gate: [Issue #1](https://github.com/tara-sooo/A166944-Lean/issues/1).
Focused research tasks will use separately assigned child Issues as they are created. **No child Issue is implied to exist merely because a lane is proposed below.**

**Designated ATG history branch:** the [current research checkpoint](research/atg-twin-prime-history/round-02/RESUME.md) distinguishes actual arithmetic results, tensor obstructions and the remaining twin-prime step.

## Current structure

- `GATE_MAP.md` — the conditional entry points into `Target` and the edges between them, extracted mechanically.
- `REACH.md` — the unconditional finite certificates, and the one missing bound.
- `DECLARATIONS.json` — per-module declaration counts, enforced by CI so that a silent loss of content fails the build.
- `A166944/ResearchDefs.lean` — ultra-light recurrence and record definitions.
- `A166944/Lemmas.lean` — reusable Lean-verified lemmas only.
- `A166944/Attempt.lean` — active lightweight proof-search/checkpoint file.
- `A166944/TargetDefs.lean` — prime-dependent target definitions.
- `A166944/Bridge.lean` — bridge from the lightweight definitions to the pinned Formal Conjectures definitions.
- `A166944/Baseline.lean` — canonical upstream target/axiom baseline.
- `AGENTS.md` — correctness and research rules for Codex/LLM-assisted work.
- `RESEARCH_PROTOCOL.md` — external-status, novelty, semantic-fidelity, and correction checks.
- `PROVENANCE.md` — AI/tool provenance and audit ledger.

## Where this is connected

The reduction to the Twin Prime Conjecture is published on
[Prove2Me](https://prove2.me), in the environment the platform currently defaults
to (Mathlib `0df444a`, Lean v4.33.1). The mission points at a different, isolated
environment, so the route appears under the v4.33.1 instance of
`twin_prime_conjecture` rather than on the mission page; a v4.29 re-publication is
planned but not done.

What is there, all machine-checked and accepted:

| kind | name |
| --- | --- |
| Definition | `a166944_record_core`, `a166944_moving_horizon`, `a166944_canonical`, `a166944_composite_test` |
| Proved | `difference_records_unbounded`, `record_index_iff_canonical_returns`, `unbounded_greater_twin_primes_of_target`, `composite_differences_below_1000`, `a166944_target_of_travel`, `band_exit_gap_le_half_record_v2` |
| Open | `a166944_record_is_greater_twin_prime`, `twin_prime_conjecture_of_target`, **`a166944_travel_bound_from_45895573`** |

`GET /api/v1/theorems/<twin_prime_conjecture id>/open-leaves` returns exactly two
entries: `prime_k_tuple_conjecture` (the pre-existing analytic route) and
`a166944_travel_bound_from_45895573`. So the whole A166944 route is, as far as the
platform is concerned, one inequality.

`prove2me/` holds the generator that inlines helpers into a self-contained
solution, the solutions themselves, and the workflow that compiles them against
stubbed Definition bundles before a submission is spent. Two things learned the
hard way are recorded there: Lean treats `{M s C r C'}` and `{s C r C' M}` as
different types, so a formal statement must be generated from the declaration
rather than retyped; and a theorem name cannot be reused once published, so a
corrected statement needs a new name.

## Current research position

The current attack studies the recurrence through

- `d(n) = a(n) - a(n-1)`,
- `D(n) = a(n) - n`,
- `B(n) = a(n) - (2n-2)`,

with particular attention to difference records, fundamental points, constant-`D`
intervals, and moving-horizon first-event dynamics.

The latest canonically verified milestone is **5E.3.20**, on
[commit `003e77780ce84a76bbd65811348f2d94f6e19c30`](https://github.com/tara-sooo/A166944-Lean/commit/003e77780ce84a76bbd65811348f2d94f6e19c30)
([successful Actions run 34339879873](https://github.com/tara-sooo/A166944-Lean/actions/runs/34339879873)).
Verified infrastructure includes moving-horizon first-event paths; a mixed
event/gap ledger with exact event count, sum and displacement bounds;
canonical pre-record and post-record factor/coupling identities;
the last-old-event / critical-record / first-post-record transition package;
and conditional fundamental-point regeneration. The basic event bound
`d(r) ≤ C - s` also remains available for a first event from state `(s,C)`.

The remaining **5E.3 critical obstruction** is to rule out the `q = 3` and
`q = 2` quotient families using **ordered, actual canonical-origin recurrence
ancestry**, beyond aggregate scalar identities and local factor conditions.
Known scalar survivors are diagnostic arithmetic assignments, **not** actual
A166944 recurrence paths. No quotient family has been universally eliminated.

**What "the obstruction" reduces to, as of this revision.** `GATE_MAP.md`
records the thirteen conditional entry points into `Target` and the implication
edges between them; the `Residual*` certificate chain is the only chain, and the
other entry points are siblings, so "which gate to close" has eight incomparable
answers rather than one. `REACH.md` records the unconditional side: the finite
replay certificates reach `RecordsVerifiedThrough 11751795063`, and what stands
between them and `Target` is one uniform bound. As of this revision that bound
has been pinned down from twelve independent directions and they agree. `REACH.md`
carries the full table with statements; in outline:

- `TravelReduction.lean` — travel is *exactly* the index cap `2*sf <= 3*M+4`,
  and the state bound `Cf <= 2*sf` cannot supply it (`state_bound_alone_is_not_travel`);
- `CountFromIndex.lean` — `2*p <= B sf + sf - 2 - (2*M - 2)`, so the event count
  is bounded by the endpoint index and the reservoir;
- `CountBoundLimits.lean` — the proven count bounds `3q <= E`, `E <= M*q`,
  `2q <= T` admit *any* `q` and so cannot bound the count;
- `BIntegrate.lean` — `B sf + (sf - s) = B s + S` with `S = sum (d r - 1)`, so
  the reservoir at the exit is determined by the accumulated excess;
- `ExitBand.lean` — the slack bound `Cf - sf <= 2*M - 4` holds at every canonical
  exit, including the five that are not dangerous, but only on the hypothesis
  `sf <= 2*M - 4`;
- `ExitCoordinates.lean` — the value coordinate cannot bound `sf` from above:
  `a sf / sf` tends to `3`, so the available bound is tight;
- `ExitThreshold.lean`, `CrossingRoute.lean` — a crossing is equivalent to a
  horizon cap, and the crossing precondition holds with enormous margin, so no
  crossing theorem forbids one;
- `RoomLedger.lean` — `Cf - sf = B sf - 2` exactly, so the room coordinate carries
  the same information as the reservoir;
- `ExcessIdentity.lean` — substituting the reservoir ledger into the scaled form
  returns the travel bound, so a bound on `S` alone cannot suffice;
- `ExcessSumInterval.lean` — the event value divides the horizon and the index,
  but is three to four orders of magnitude smaller than the index, so the
  constraint leaves the quotient free;
- `BandReentry.lean`, `BandExcursion.lean` — a replay leaves the capped band and
  re-enters it, so a tail cannot be packaged as one in-band suffix; the exit shape
  `2*(r-s)+1 <= M` is vacuous in `M`;
- `HalfWindow.lean` — the minimum form `r - s <= 2 * min (d r) v` and the quiet
  window statements; the cofactor binds in only 16 of 1050 measured steps, so the
  sum collapses to the `GapBound` route.

So the missing input is a uniform bound on the terminal index `sf` (equivalently
on the event count `p`, equivalently a lower bound on `B sf`). `EventCountFails.lean`
records that the event-count side condition `48*p*p + 1 < M` consumed by
`canonical_travel_bound_of_event_count` is *not* automatic: it fails at five of
the fourteen records a sweep to 2.5 million reaches, the largest at `M = 2659`.

The record-index work branch proves that difference records are unbounded.
`A166944/RecordBarrier.lean` bounds the index of a record above any threshold
by an explicit least common multiple. `A166944/CanonicalRecord.lean` proves
that the full index theorem is equivalent to excluding a larger first hit
inside the horizon of a capped replay from a canonical record.

On that branch, `lake build A166944.TwinReserveTarget210` checks the position
and twin-primality theorems for all strict record values `5 < R ≤ 91793059`.
The replay certificates establish the horizon bound for canonical
previous records `968 ≤ M < 22933441` and the stronger short-travel
bound on the interval from `M=22933441` to its next record.
`VerifiedFiftyMillionBridge.lean` checks the 37-event replay from that
next record, `45895573`, to `91793059` at index `91793061`.
`VerifiedRecordExtension.lean` checks the next two replays with 53 and
5 nonunit events. It proves the position and twin-primality statements
for all strict records `5 < R ≤ 367232911`. The travel bridge
`twin_travel_from_367232911` reduces the unrestricted targets to short
travel from canonical greater twin primes `M ≥ 367232911`.
`VerifiedLaterRecordExtension.lean` checks two more replays with 109
and 6 nonunit events. It certifies the position and twin-primality
statements for all strict records `5 < R ≤ 1468965061`.
`target_of_rebalanced_remaining_crossings_from_1468965061` uses these
certificates to start the remaining signed crossing condition at
`M ≥ 1468965061`.
`VerifiedBoundaryRecordExtension.lean` checks three further replays and
certifies both conclusions through record 11,751,795,061.
`RebalancedBoundary210.lean` uses the cofactor at an inside hit to exclude
new records below a boundary in the index and horizon. A capped replay can
cross that boundary only after growth greater than `M/4` at large relative
gaps. A signed budget on those crossing prefixes gives both conclusions by
`record_index_and_twin_prime_of_rebalanced_boundary210`.
`ReplayOffset210.lean` uses returns to `2*s-C ≤ 6` to bound the offset
from a shorter suffix. From such a return, increments dividing 210
allow at most nine nonunit events and offset at most 76.
`TravelResidues.lean`
gives a sufficient budget that treats event starts at horizons divisible
by six separately. `TravelFactors.lean` bounds long gaps ending in
composite increments by horizon growth and gives a necessary amount of
remaining travel at a first crossing. `lake build A166944.TravelFirstUse`
checks that long gaps ending at first-used primes contribute uniformly
sublinear travel before the cutoff. For sufficiently large records, a
first crossing needs more than `M/12` from short gaps and long gaps
ending at reused primes. `TravelExcess.lean` charges those gaps against
horizon growth, gives a finite first-crossing inequality, and bounds
overlap of reuse windows within a factor-two width band. `lake build
A166944.TravelMod210` checks a residue table that bounds excess on
blocks of increments dividing 210 and reduces the overall budget to
separating-event charges. `TravelSigned210.lean` keeps their signed
balance, and `ReuseCongruences.lean` checks the index and horizon
residues at repeated uses of an increment factor. `TravelPhases210.lean`
gives a sublinear budget for the first long gap in each prime phase
and pays for a repeated phase when a single zero-excess separator
intervenes. `SeparatorBlocks210.lean` bounds complete intervals with
several separators and checks the summation of disjoint credited blocks.
`FundedPhaseCredits210.lean` bounds small startup charges and proves
conditional sublinear balance and short travel from a credit allocation
funded by first-phase gaps.
`CreditHall210.lean` characterizes allocation existence by weighted Hall
inequalities. `CreditWindows210.lean` reduces interval eligibility to
contiguous-window inequalities; it suffices to test the at most `n*n`
windows with endpoints drawn from `n` requests. The window inequalities
on arbitrary actual recurrence prefixes remain open.
`TravelCharged210.lean` sharpens long composite gaps to `24*g≤7*G`,
allowing a four-growth separating balance while preserving the travel
coefficient eleven. `ChargedPhaseCredits210.lean` proves eventual short
travel conditional on allocations for these improved costs. The bounded
search through 100000000 assigns every tested nonstartup request using negative
balances alone, with no extra first-phase funding; universal allocation
existence is still open.
`ResidualPhaseCredits210.lean` integrates the tighter residual cost into
the full path and first-crossing budgets. `ResidualStartup210.lean`
bounds each startup charge by 1478 and the distinct-key total by
23899260. `ResidualAllocation210.lean` retains unused credit `U` in the
net budget. `CreditDeficits210.lean` reduces allocation failure to a minimal
deficient window. `CreditDeficitStructure210.lean` proves that positive
requests attain its endpoints and cross every interior cut.
`ResidualEventTrace210.lean` and `ResidualIntervals210.lean` construct
the requests, negative sources and startup costs from actual ordered
events. `ResidualDeficitBounds210.lean` applies the reuse constraints
to each cut of a minimal deficient window. Each positive request
requires at least 630 horizon drift. A deficient window spanning
at most three events requires a repeated long prime in the middle.
Its earlier occurrence is before the window with at least 97230
horizon drift to the middle event. The unrestricted window condition
remains open.

`ResidualThreshold210.lean` proves that an admissible allocation and
`2*(24+c)*F_phase ≤ M+2*U` suffice for the crossing budget when
`M ≥ 50000000`, where `c` is the funding multiplier.
`TwinReserveTarget210.lean` proves the original A166944 target and
unbounded twin primes **conditional on** `ResidualReserveCondition210 c`,
which supplies these certificates on every actual short capped prefix
in that range. `ResidualIntervalBudget210.lean` proves the exact
identity `S+U=startupCost` for the constructed zero-funding allocation.
`TwinSignedReserveTarget210.lean` reduces the same targets to the single
open signed bound `2*(24*F_phase+S) ≤ M+47798520` on those prefixes.
The previous certificate condition implies this bound. The direct
signed route applies without a separate allocation hypothesis, and the
finite bridge below its threshold is proved.

`ResidualNetContributions210.lean` writes `W = 24*F_phase+S` as
an exact sum over events. The middle and final costs of a three-event
deficit fit in half of the middle prime's earlier reuse drift.
`ResidualReuseOverlap210.lean` counts the union of crossing prime
reuse intervals once. Two equal drifts for distinct primes `p,q` are
divisible by `210*p*q`, in particular when both crossing flanks
consist of consecutive corresponding events.
`ResidualGrowthAllocation210.lean` sums signed costs over disjoint
growth blocks while keeping unassigned costs in a signed remainder.
`TwinCrossingBudget210.lean` proves that `3*W ≤ 2*G+47652293`, with
`G` the horizon growth, rules out the first crossing when checked
on the applicable prefixes with `M ≥ 50000000`. A sufficient
construction would bound selected signed reuse costs by two thirds
of their disjoint block widths and bound the remainder. Both
general bounds remain open.

`ResidualStartupWeights210.lean` sharpens the startup cost bound
from 23,899,260 to 6,181,254 by counting reachable phases at each
increment and using a factor-dependent cost. `ResidualScaledPotential210.lean`
proves a second crossing reduction with potential `floor(8*V/9)`.
Every individual unsupported prime reuse, including increment 11,
fits in two thirds of its growth window. The windows to the latest
occurrences of one long prime phase key are disjoint, so the same
bound holds for their union. For mixed keys, a largest-increment
reuse and sufficient enclosed negative cost give a finite-set bound.
`signed_budget_iff_block_slack` uses the actual block widths and
slack when comparing the remaining signed sum to the first-crossing
budget. The mixed-key bound and the remaining signed sum on arbitrary
actual crossing prefixes are open.

`ResidualAdjustedCosts210.lean` separates first travel from the
scaled signed sum. The new startup bound is 4,651,452, and additional
repeated positive costs have their own same-key intervals.
`ResidualGrowthWindows210.lean` applies minimal-deficit reasoning to
growth plus enclosed negative costs. First-hit residues narrow two
long-prime requests in a deficient interval to 15 prime pairs and
width at most 5,276. A single adjusted request in a minimal deficit
requires increment 9 and width 630 or 1,260, or increment 25 and
width 1,050. If the adjusted window inequalities hold, the existing
sublinear first-phase bound pays for the remaining first travel for
sufficiently large records. The general window inequalities and the
first-travel bound down to the verified finite range remain open.

`TravelRebalanced210.lean` checks a new potential on all 22,050
states modulo 210. Its cap is 1,036, and the positive costs at
increments 9 and 25 are at most 315 and 525. In
`ResidualRebalancedCosts210.lean` every individual request fits
within two thirds of its growth window. Any deficient window
therefore has at least two positive requests. The first charge
is capped at the event's positive net cost and the startup bound
is 4,054,512. `ResidualFirstPayment210.lean` gives an explicit
cutoff bound for the sum of first charges and connects it to
the crossing budget. The window inequalities for overlapping
requests and a first-charge bound down to the verified finite
range remain open.

`ResidualRebalancedTwoRequests210.lean` pays all requests of
one phase key by using one disjoint terminal period per request.
The first-hit cost caps and endpoint offsets in
`ResidualRebalancedPairOffsets210.lean` restrict a deficit
with exactly two positive requests to 33 increment pairs on
distinct keys, width at most 5,093, and enclosed negative credit
at most 1,363. The offset checks pay the pairs (23,23) and
(9,63) from growth alone. An enclosed composite increment
of at least 295 also rules out a two-request deficit. The
remaining mixed-key cases require further control of the
enclosed credit.

`ResidualFirstPayment210.lean` bounds the full rebalanced net cost by
`W ≤ 146*G`, where `G` is the actual horizon growth along the prefix.
For `M ≥ 50000000`, `rebalanced_crossing_budget_of_small_growth210`
proves the crossing inequality whenever `150*G ≤ M`.

`RebalancedCrossingGrowth210.lean` uses a potential of at most two
modulo six to bound the actual travel `t` by `6*t ≤ 2*G+13*H+6`.
Here `H` is the growth from events with `e-1 < 3*(gap+1)`.
A first crossing with gap `g` requires `M < 5*G+2*g+2` and
`M < 13*H+6*g+16`. The square-root gap bound implies `100*M < 501*G`
and `M < 14*H`. `RebalancedRemainingCrossingCondition210` asks for
`W+24*g+11*G+V_start < 12*(M+1)+V_end` on the actual crossings
meeting these constraints from `M ≥ 367232911`. The existing finite
travel bridge and the new reduction give `Target` from this bound.
The signed bound on the remaining crossings is open.

`RebalancedFirstPaymentBudget210.lean` reduces the positive first
payments to at most 42 phase keys per prime below 127 and 30 at or
above 127. Increments dividing 210 contribute zero. With a cutoff
of at least 338, the tail is bounded using only `H`.
`RebalancedOverlapBudget210.lean` puts each positive repeat demand
`P_i` in a terminal interval of width `ceil(3*P_i/2)`. Intervals on
the same phase key are disjoint. Let `U` be their union, `O` the
duplicate width, and `Q = sum (P_i mod 2)`. The prefix budget
charges `2*O` and subtracts `2*(G-|U|)`, `Q`, the negative costs
inside `U`, and guaranteed negative costs outside `U` from large
increments with small relative gaps. The latest earlier request on
a different key bounds each interval's contribution to `O`.
`target_of_rebalanced_overlap_crossings210` reduces the target to
this budget on the remaining actual crossing candidates. Establishing
the budget uniformly on those candidates remains open.

`RebalancedCreditIntervals210.lean` measures a demand of size `P_i`
as an interval of width `3*P_i` in cumulative credit. The right
endpoint counts twice the growth through the event and three times
all negative residual costs through it. The cost units shared by
several intervals are counted at each later interval that uses
them, with an upper bound from its earlier pairwise intersections.
A small-relative-gap increment of at least 595 between two requests
separates their intervals when the later request is outside long
prime phase reuse. Let `E` be the resulting duplicate width bound
minus credit outside the union. On crossing candidates,
`10*(3*Phi_upper+E) ≤ 9*M` suffices. For sufficiently large records
the first-phase estimate leaves an allowance of `27*M/80` for `E`.
The uniform signed budget remains open.

`RebalancedAnchorWindows210.lean` allows each demand to use any
credit coordinate between its anchor and its endpoint. The endpoint
window inequalities are equivalent to a feasible allocation. A
window with only long prime reuses of increment at least 109 can
support any number of requests on at most three phase keys.
For at most four long keys with increments at least 32, a deficit
requires a reuse with growth exactly `210*e` and negative cost
below `8*e+4188` between its anchor and endpoint. A deficit with
at most three requests has credit width at most 45,053 and request
increments at most 159. The exact repeat credit debt can be used
in the signed crossing allowance. If first payments are at most
three tenths of the record, a first crossing must have a deficient
anchored window with at least two phase keys. The uniform budget
on actual crossing candidates remains open.

`RebalancedSmallAnchorDeficits210.lean` includes the horizon growth
between ordered requests in the window-width lower bound. In a
deficient window with two requests, the credit width is at most
10,187 and the deficit plus three times its negative costs is at
most 4,052. The bounds for three requests are 43,277 and 8,368.
`RebalancedAnchorComponents210.lean` partitions the union of the
anchored intervals into disjoint windows. The exact repeat credit
debt is the sum of their signed debts minus all credit outside the
union. The small-window bounds and the unused credit enter the
same allowance for first payments and repeat credit debt.

`RebalancedComponentGrowth210.lean` also bounds the excess over
twice a window's horizon growth `g`, before applying negative costs.
The two- and three-request bounds are `min(4052, floor(7*g/4))`
and `min(8368, floor(18*g/5))`. With only long reuses, at most four
keys of increments at least 109 give excess at most `floor(2*g/3)`,
and at most five keys of increments at least 393 give
`floor(5*g/6)`. The prefix estimate subtracts twice the unused
growth and three times all negative costs.

The first-payment cutoff now counts growth only at events with a
positive payment above the cutoff increment. That growth excludes
the growth already inside deficient windows shorter than the cutoff.
At cutoff 338 the bound is `Phi ≤ 13887360 + 41*H_first`, with
`H_first` the growth of those high first-payment events.
The resulting joint inequality is sufficient to exclude a first
crossing and remains open on arbitrary actual candidates.

`RebalancedPeriodLoad210.lean` distributes each demand over its
terminal phase period in sixtieths. The load bound can be checked
at period starts, even in a window with many distinct keys.
Five simultaneous long periods of increments at least 393, or
two of increments at least 143 alongside one nonlong period,
have load at most 85. The bound for the whole prefix uses the
signed period loads, retaining the surplus in windows with
unused capacity. The first-payment estimate at cutoff 338 also
subtracts the actual gap shortfall and charges the potential
once per consecutive run. The joint bound on actual crossing
candidates remains open.

The ordinary
`A166944.Attempt` build stays on the recurrence-side imports.

The history envelope, record-index theorem `n = R + 2`, unconditional
fundamental-point infinitude, and the original A166944 twin-primality
conjecture remain open. Unbounded records imply that the original A166944
conjecture would yield infinitely many twin primes.

## Issue-scoped parallel research workflow

**Parent / child ownership.** Issue #1 retains the overall conjecture, verified
milestone record, cross-Issue dependencies, cumulative integration, canonical
verification, and final-solution gate. A focused child Issue, once created and
assigned, is the executable specification for exactly **one** research target:
its hypotheses, exclusions, baseline commit, counterexample controls,
deliverables, acceptance criteria, worktree, and next handoff. Keep the child
self-contained; use #1 for common provenance rather than duplicating history.

**Proposed research lanes (planning only; not yet created Issues):**

- **A — ordered canonical-origin replay:** retain actual ordered event ancestry
  and connect the last old event to the critical record and post-record event.
- **B — q=3 elimination:** exclude the even first-post-record quotient branch,
  using true recurrence history; do not silently assume the result of A.
- **C — q=2 elimination:** exclude the odd first-post-record quotient branch,
  including divisibility and first-hit constraints.
- **F — first-hit arithmetic toolkit:** formally audit and, if valid, prove
  reusable divisor/gap, composite-event slack, and exact stopping criteria.
- **D — fundamental-point regeneration:** investigate composable genuine
  returns to `a(m)=2m`; distinguish finite diagnostics from an infinitude proof.
- **E — renormalized growth:** study ordered event excess/displacement and
  proposed global growth constraints, retaining counterexamples to false bounds.

Lane names and boundaries are planning labels, **not GitHub Issue numbers**.
Issue creation, scheduling, and ownership are explicit follow-up actions; this
README does not automatically start a Codex task. The currently verified common
starting point is the 5E.3.20 commit above; **recheck the desired shared base
against the public repository before launching parallel work**.

**Branching and integration.** Give each active child its own linked Git
worktree/branch. Codex may perform scoped research, compile, and push checked
child commits; it must not merge sibling results or independently declare parent
milestone closure. Issue #1 owns the final cumulative integration into `main`,
including conflicts, post-integration regression builds, and canonical GitHub
Actions verification. Do not assume a child result is integrated merely because
its branch or local build passed.

**Completion states.** Report `PROVED`, `REFUTED`, `PARTIAL`, or
`OPEN/BLOCKED`, including actual-vs-abstract counterexample classification,
exact theorem statements, local build/axiom results, remote SHA, and remaining
goals. A narrow, finite diagnostic task may close once its stated acceptance
criteria are met; an unresolved universal theorem remains open despite useful
partial progress. Child closure **never** means the overarching A166944
conjecture was solved. See `AGENTS.md` for the execution rules.

## Pinned environment

| Dependency | Pin |
| --- | --- |
| Lean | `leanprover/lean4:v4.33.1` |
| Formal Conjectures | `google-deepmind/formal-conjectures@8323e878b83fcd7f4a448256069352a265460d75` |
| Mathlib | `leanprover-community/mathlib4@0df444a360eaa60ab8c11dca51a86af692955474` |

Initial setup:

```sh
lake update
lake exe cache get
```

Fast recurrence-side iteration:

```sh
lake build A166944.Attempt
```

After promoting reusable lemmas:

```sh
lake build A166944.Lemmas
```

Canonical verification additionally builds the target definitions and the
bridge back to the pinned Formal Conjectures source.

## Verification policy

A mathematical result is considered proved here only when Lean accepts the exact
statement under the repository's trust policy. Do not use `sorry`, `admit`,
new axioms, hidden proof gaps, or a weakened replacement of the target.

Computational evidence, literature facts, conjectural lemmas, and Lean-verified
lemmas must remain explicitly distinguished. For every promoted child result,
record the exact theorem, focused build commands, `#print axioms` result,
remote commit, and (after integration) canonical verification status. Only the
full conjecture is subject to the separate final-solution gate in
`RESEARCH_PROTOCOL.md`; individual child Issues follow their narrower stated
acceptance criteria without implying that the open conjecture is solved.

## Repository split

This repository is the public execution/research home for A166944 Lean work.
Private cross-conversation continuity and project-memory state remain in
`tara-sooo/ChatGPT-Context`; the Lean source of truth should evolve here.
