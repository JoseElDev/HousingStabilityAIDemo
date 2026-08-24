import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const TODAY = [
  "No backend, database, or API is connected.",
  "No accounts, sign-in, or user records exist.",
  "No cookies, analytics, tracking, or telemetry of any kind.",
  "Nothing you type into this prototype is stored or transmitted.",
  "All displayed figures are synthetic and describe no real household.",
];

const PRODUCTION = [
  {
    term: "Data minimization",
    detail:
      "Collect only the fields the model demonstrably needs. Every additional resident attribute must earn its place.",
  },
  {
    term: "Role-based access",
    detail:
      "Household-level detail is visible only to staff with a case-management reason to see it. Portfolio views stay aggregate.",
  },
  {
    term: "PII handling",
    detail:
      "Resident identifiers encrypted at rest and in transit, aligned to HUD requirements and Opportunity Home's existing data policies.",
  },
  {
    term: "Retention limits",
    detail:
      "Scores and features expire on a defined schedule rather than accumulating indefinitely.",
  },
  {
    term: "Audit logging",
    detail:
      "Every access to household-level risk data is logged and reviewable.",
  },
];

const COMMITMENTS = [
  {
    term: "No automated adverse action",
    detail:
      "A risk score never triggers a lease decision, eviction filing, or benefit change on its own. It routes attention, nothing more.",
  },
  {
    term: "A human decision at every resident-facing point",
    detail:
      "Staff decide what happens next. The system's role is to make sure the right household is in front of them.",
  },
  {
    term: "Subgroup fairness auditing",
    detail:
      "Model performance is reviewed by race, ethnicity, family type, and disability status on a regular schedule — not once at launch.",
  },
  {
    term: "Documented model cards",
    detail:
      "What the model predicts, what it was trained on, where it performs poorly, and what it must not be used for.",
  },
];

export default function ResponsibleUsePage() {
  return (
    <>
      <PageHeader
        title="Data & responsible use"
        description="What this prototype does with data today, and the standards any production version would be held to."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">What this prototype does today</CardTitle>
            <CardDescription>
              This is a static interface. It is not a service, and it handles no
              real data.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="text-muted-foreground grid gap-2 text-sm sm:grid-cols-2">
              {TODAY.map((t) => (
                <li key={t} className="flex gap-2">
                  <span aria-hidden className="text-foreground">
                    &middot;
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed">
              Because no data is collected, this prototype carries no privacy
              policy and no terms of service. Publishing either would describe
              handling that does not occur. The commitments below are what would
              replace them if this work continued.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Handling real resident data</CardTitle>
            <CardDescription>
              Standards a production version would be built to.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-4 text-sm">
              {PRODUCTION.map((p) => (
                <div key={p.term}>
                  <dt className="font-medium">{p.term}</dt>
                  <dd className="text-muted-foreground mt-1 leading-relaxed">
                    {p.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Fairness and human judgment</CardTitle>
            <CardDescription>
              Any system that ranks households must answer for who it flags.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-4 text-sm">
              {COMMITMENTS.map((c) => (
                <div key={c.term}>
                  <dt className="font-medium">{c.term}</dt>
                  <dd className="text-muted-foreground mt-1 leading-relaxed">
                    {c.detail}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-muted-foreground mt-4 text-xs leading-relaxed">
              A risk score should route attention and support toward a household,
              never away from it.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
