import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { RiskBadge, RiskMeter } from "@/components/risk-badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { topRiskProperties } from "@/lib/mock-data";

export function TopRiskProperties() {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base">Top 5 highest-risk properties</CardTitle>
            <CardDescription className="mt-1">
              Ranked by portfolio risk score, June 2026 scoring run
            </CardDescription>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/properties">
              All properties
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table className="min-w-[640px]">
            <TableHeader>
              <TableRow>
                <TableHead>Property</TableHead>
                <TableHead className="w-44">Risk score</TableHead>
                <TableHead>Band</TableHead>
                <TableHead className="text-right">High-risk HH</TableHead>
                <TableHead>Leading driver</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topRiskProperties.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>
                    <div className="font-medium">{p.name}</div>
                    <div className="text-muted-foreground text-xs">
                      {p.id} · {p.units} units
                    </div>
                  </TableCell>
                  <TableCell>
                    <RiskMeter score={p.riskScore} label={p.name} />
                  </TableCell>
                  <TableCell>
                    <RiskBadge score={p.riskScore} />
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {p.highRiskHouseholds}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {p.topDriver}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
