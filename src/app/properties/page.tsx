"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { DemoNotice } from "@/components/demo-notice";
import { PageHeader } from "@/components/page-header";
import { RiskBadge, RiskMeter } from "@/components/risk-badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { bandOf, properties } from "@/lib/mock-data";

export default function PropertiesPage() {
  const [query, setQuery] = useState("");

  const rows = useMemo(
    () =>
      properties
        .filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()))
        .sort((a, b) => b.riskScore - a.riskScore),
    [query],
  );

  return (
    <>
      <PageHeader
        title="Properties"
        description="A sample of portfolio properties, ranked by aggregate household risk score."
      />

      <DemoNotice>
        These are real Opportunity Home property names, but every score, unit
        count, and occupancy figure shown against them is fabricated for this
        demonstration.
      </DemoNotice>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-72">
          <Search
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
            aria-hidden
          />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by property name"
            aria-label="Filter by property name"
            className="pl-9"
          />
        </div>
        <span className="text-muted-foreground ml-auto text-sm">
          {rows.length} of {properties.length} properties
        </span>
      </div>

      <Card>
        <CardContent>
          <div className="overflow-x-auto">
            <Table className="min-w-[760px]">
              <TableHeader>
                <TableRow>
                  <TableHead>Property</TableHead>
                  <TableHead className="text-right">Units</TableHead>
                  <TableHead className="text-right">Occupancy</TableHead>
                  <TableHead className="w-44">Risk score</TableHead>
                  <TableHead>Band</TableHead>
                  <TableHead>Leading driver</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>
                      <div className="font-medium">{p.name}</div>
                      <div className="text-muted-foreground text-xs">{p.id}</div>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">{p.units}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {p.occupancy.toFixed(1)}%
                    </TableCell>
                    <TableCell>
                      <RiskMeter score={p.riskScore} label={p.name} />
                    </TableCell>
                    <TableCell>
                      <RiskBadge score={p.riskScore} />
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {p.topDriver}
                    </TableCell>
                  </TableRow>
                ))}
                {rows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-muted-foreground py-10 text-center">
                      No properties match those filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <p className="text-muted-foreground mt-4 text-xs">
        Demonstration data. Bands: Low &lt;20 · Moderate 20–39 · Elevated 40–59 ·
        High 60–79 · Critical 80+. Highest scored property is currently{" "}
        {rows[0] ? `${rows[0].name} (${bandOf(rows[0].riskScore)})` : "—"}.
      </p>
    </>
  );
}
