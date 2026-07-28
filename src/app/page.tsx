import { Info } from "lucide-react";

import { NegativeExitTrendChart } from "@/components/charts/negative-exit-trend";
import { RiskDistributionChart } from "@/components/charts/risk-distribution";
import { PageHeader } from "@/components/page-header";
import { StatTile } from "@/components/stat-tile";
import { TopRiskProperties } from "@/components/top-risk-properties";
import { Badge } from "@/components/ui/badge";
import { portfolio, sparklines } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Housing stability overview"
        description={`Portfolio-wide risk signals from the ${portfolio.modelVersion} scoring run, through ${portfolio.scoredThrough}.`}
        actions={<Badge variant="outline">Jun 2026 scoring run</Badge>}
      />

      <div className="bg-muted/50 text-muted-foreground mb-6 flex items-start gap-2.5 rounded-lg border p-3 text-sm">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        <p>
          Prototype for demonstration only. Every figure below is fabricated — no
          real resident or household record is represented.
        </p>
      </div>

      <section
        aria-label="Key metrics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatTile
          label="Active households"
          value={portfolio.activeHouseholds.toLocaleString()}
          delta={portfolio.activeHouseholdsDelta}
          goodDirection="up"
          trend={sparklines.activeHouseholds}
        />
        <StatTile
          label="High-risk households"
          value={portfolio.highRiskHouseholds.toLocaleString()}
          delta={portfolio.highRiskDelta}
          goodDirection="down"
          trend={sparklines.highRiskHouseholds}
          footnote="Risk score of 60 or above"
        />
        <StatTile
          label="Average risk score"
          value={portfolio.averageRiskScore.toFixed(1)}
          delta={portfolio.averageRiskScoreDelta}
          goodDirection="down"
          trend={sparklines.averageRiskScore}
          footnote="Scale of 0–100"
        />
        <StatTile
          label="Negative exit trend"
          value={`${portfolio.negativeExitRate}%`}
          delta={portfolio.negativeExitDelta}
          deltaSuffix=" pts"
          goodDirection="down"
          trend={sparklines.negativeExitRate}
          footnote="Rolling 12-month rate"
        />
      </section>

      <section aria-label="Risk breakdown" className="mt-6 grid gap-4 lg:grid-cols-2">
        <RiskDistributionChart />
        <NegativeExitTrendChart />
      </section>

      <section aria-label="Property ranking" className="mt-6">
        <TopRiskProperties />
      </section>
    </>
  );
}
