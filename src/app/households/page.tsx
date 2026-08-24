"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { DemoNotice } from "@/components/demo-notice";
import { PageHeader } from "@/components/page-header";
import { RiskBadge, RiskMeter } from "@/components/risk-badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { RISK_BANDS, bandOf, households } from "@/lib/mock-data";

const BANDS = ["All bands", ...RISK_BANDS];

export default function HouseholdsPage() {
  const [query, setQuery] = useState("");
  const [band, setBand] = useState(BANDS[0]);

  const rows = useMemo(
    () =>
      households
        .filter((h) => band === BANDS[0] || bandOf(h.riskScore) === band)
        .filter((h) => {
          const q = query.trim().toLowerCase();
          return (
            h.id.toLowerCase().includes(q) || h.property.toLowerCase().includes(q)
          );
        })
        .sort((a, b) => b.riskScore - a.riskScore),
    [query, band],
  );

  return (
    <>
      <PageHeader
        title="Households"
        description="Household-level risk scores with the leading driver behind each prediction."
      />

      <DemoNotice>
        Every household record below is invented — the identifiers, tenures,
        risk scores, and contact dates describe no real resident.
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
            placeholder="Filter by household ID or property"
            aria-label="Filter by household ID or property"
            className="pl-9"
          />
        </div>
        <Select value={band} onValueChange={setBand}>
          <SelectTrigger className="w-full sm:w-44" aria-label="Filter by risk band">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {BANDS.map((b) => (
              <SelectItem key={b} value={b}>
                {b}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <span className="text-muted-foreground ml-auto text-sm">
          {rows.length} of {households.length} households
        </span>
      </div>

      <Card>
        <CardContent>
          <div className="overflow-x-auto">
            <Table className="min-w-[760px]">
              <TableHeader>
                <TableRow>
                  <TableHead>Household</TableHead>
                  <TableHead>Property</TableHead>
                  <TableHead className="text-right">Members</TableHead>
                  <TableHead className="text-right">Tenure</TableHead>
                  <TableHead className="w-44">Risk score</TableHead>
                  <TableHead>Band</TableHead>
                  <TableHead>Leading driver</TableHead>
                  <TableHead>Last contact</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((h) => (
                  <TableRow key={h.id}>
                    <TableCell className="font-medium">{h.id}</TableCell>
                    <TableCell className="text-muted-foreground">{h.property}</TableCell>
                    <TableCell className="text-right tabular-nums">{h.members}</TableCell>
                    <TableCell className="text-right tabular-nums">{h.tenure}</TableCell>
                    <TableCell>
                      <RiskMeter score={h.riskScore} label={h.id} />
                    </TableCell>
                    <TableCell>
                      <RiskBadge score={h.riskScore} />
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {h.driver}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm whitespace-nowrap">
                      {h.lastContact}
                    </TableCell>
                  </TableRow>
                ))}
                {rows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-muted-foreground py-10 text-center">
                      No households match those filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <p className="text-muted-foreground mt-4 text-xs">
        Demonstration data. Household identifiers are synthetic and do not map to
        any real record.
      </p>
    </>
  );
}
