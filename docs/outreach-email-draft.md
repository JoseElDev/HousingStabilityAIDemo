# Outreach email — Opportunity Home

**Placeholders to fill before sending:** `[Name]`, `[LIVE_URL]`, `[month]`, `[team size / names]`, `[your availability]`

---

## Subject line options

1. From the move-out analysis to something your staff can use on a Tuesday morning
2. A working prototype built on the FY25 move-out findings
3. Housing stability dashboard — turning the white paper into a daily tool

*(1 is the strongest — it names the gap rather than the artifact.)*

---

## Email body

Hi [Name],

During my internship I analyzed 7,436 historical move-out records to understand why
households leave Opportunity Home on a negative outcome. That work became the white
paper and the poster I presented in [month].

The finding I keep returning to isn't in the regression tables. It's this: among
currently active households, 36.9% carry arrears. Among the FY25 households that
moved out, that figure was 85.9%. Comparing those two populations doesn't prove
causation — they're separate snapshots, not the same households tracked over time —
but it does say something useful: the signal that precedes a negative exit is
already sitting in your data, and it's visible well before anyone moves out.

The problem is that this knowledge currently lives in a PDF. A property manager
deciding who to call on a Tuesday morning cannot open a white paper and act on it.
The analysis identified the risk; nothing delivers it to the person who can do
something about it.

So my team and I built the missing piece — a housing stability dashboard:

**[LIVE_URL]**

It surfaces four things a manager or case worker would actually use: how many
households are currently high-risk, how risk is distributed across the portfolio,
which properties carry the most concentrated risk, and whether the negative exit
rate is moving in the right direction. Underneath is the same risk logic from the
analysis, presented as a daily operational view rather than a retrospective study.

**What's real and what isn't.** I want to be straightforward, because I'd rather you
trust the numbers later than be impressed now. The dashboard you'll open is a
working interface running on synthetic data — every figure in it is fabricated, and
it says so on the front page. The underlying models are real but exploratory: two
starter models scoring AUC 0.77 and 0.67. Encouragingly, when I rank households by
predicted risk, the top decile shows a 40.2% actual negative-exit rate against 4.3%
in the bottom decile — roughly a ninefold spread. There is genuine signal here. It
is not yet a production system, and I wouldn't present it as one.

**Where AI takes this.** The dashboard is deliberately the first phase, not the
product:

- *Today — descriptive.* Risk scores computed from historical patterns, surfaced
  where staff already work.
- *Next — predictive on active households.* The current model has a real limitation:
  it predicts negative outcomes among households that already moved out, not whether
  an active household is heading that way. Closing that gap needs data I flagged in
  my notes — yearly property occupancy counts, service participation, income and
  employment changes, lease violations, and recertification outcomes.
- *Then — conversational.* An assistant that answers "which households at Cassiano
  Homes need outreach this week, and why?" in plain language, so staff stop filing
  report requests and waiting days for answers.
- *Eventually — prescriptive.* Recommending which intervention has historically
  worked for a given risk profile, and learning from what actually happened.

**On fairness, since this scores people.** Any system that ranks households by risk
has to be accountable for who it flags. I've already split the analysis by race and
ethnicity, and I'd want that auditing built into the product rather than bolted on:
regular subgroup performance review, no automated adverse action, and a human
decision at every point that touches a resident. A risk score should route attention
and support toward a household, never away from it.

**What I'm asking.** I'd like to bring my team in to build this properly. We know
your data, we've already done the analytical groundwork, and we're ready to take it
from prototype to something your staff use daily. Could we get 30 minutes to walk
you through the dashboard and what a first phase would look like? I'm free
[your availability].

Thank you for the internship — it's the reason this exists.

Best,
José Granados Ruiz
[phone] · [email] · [portfolio link]
