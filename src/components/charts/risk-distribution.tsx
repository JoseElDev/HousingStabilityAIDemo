"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartCard, ChartTooltip } from "@/components/charts/chart-card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { RISK_BANDS, riskDistribution } from "@/lib/mock-data";

const total = riskDistribution.reduce((sum, d) => sum + d.households, 0);
const peak = Math.max(...riskDistribution.map((d) => d.households));

const share = (n: number) => `${((n / total) * 100).toFixed(1)}%`;

/** Direct-label only the mode and the Critical tail; the axis carries the rest. */
const LABELLED = new Set(["Critical", riskDistribution.find((d) => d.households === peak)!.band]);

function Legend() {
  return (
    <ul className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      {RISK_BANDS.map((band, i) => (
        <li key={band} className="flex items-center gap-1.5 text-xs">
          <span
            className="size-2.5 rounded-[2px]"
            style={{ background: `var(--viz-band-${i + 1})` }}
            aria-hidden
          />
          <span className="text-muted-foreground">{band}</span>
        </li>
      ))}
    </ul>
  );
}

function Chart() {
  return (
    <div>
      <Legend />
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={riskDistribution}
            margin={{ top: 24, right: 8, bottom: 4, left: 4 }}
            barCategoryGap="28%"
          >
            <CartesianGrid
              vertical={false}
              stroke="var(--viz-grid)"
              strokeWidth={1}
            />
            <XAxis
              dataKey="band"
              tickLine={false}
              axisLine={{ stroke: "var(--viz-axis)", strokeWidth: 1 }}
              tick={{ fill: "var(--viz-muted)", fontSize: 11 }}
              tickMargin={10}
              interval={0}
              minTickGap={0}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={52}
              tick={{ fill: "var(--viz-muted)", fontSize: 12 }}
              tickFormatter={(v: number) => v.toLocaleString()}
            />
            <Tooltip
              cursor={{ fill: "var(--viz-grid)", fillOpacity: 0.4 }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const d = payload[0].payload as (typeof riskDistribution)[number];
                return (
                  <ChartTooltip
                    title={`${d.band} risk`}
                    rows={[
                      {
                        label: "Households",
                        value: d.households.toLocaleString(),
                        color: `var(--viz-band-${RISK_BANDS.indexOf(d.band) + 1})`,
                      },
                      { label: "Share of portfolio", value: share(d.households) },
                    ]}
                  />
                );
              }}
            />
            <Bar
              dataKey="households"
              maxBarSize={24}
              radius={[4, 4, 0, 0]}
              isAnimationActive={false}
              label={(props) => {
                const { index, x, y, width } = props as {
                  index: number;
                  x: number;
                  y: number;
                  width: number;
                };
                const d = riskDistribution[index];
                if (!LABELLED.has(d.band)) return <g />;
                return (
                  <text
                    x={x + width / 2}
                    y={y - 10}
                    textAnchor="middle"
                    fontSize={12}
                    fontWeight={500}
                    fill="var(--viz-muted)"
                  >
                    {d.households.toLocaleString()}
                  </text>
                );
              }}
            >
              {riskDistribution.map((d) => (
                <Cell
                  key={d.band}
                  fill={`var(--viz-band-${RISK_BANDS.indexOf(d.band) + 1})`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function DataTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Risk band</TableHead>
          <TableHead className="text-right">Households</TableHead>
          <TableHead className="text-right">Share</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {riskDistribution.map((d) => (
          <TableRow key={d.band}>
            <TableCell className="font-medium">{d.band}</TableCell>
            <TableCell className="text-right tabular-nums">
              {d.households.toLocaleString()}
            </TableCell>
            <TableCell className="text-muted-foreground text-right tabular-nums">
              {share(d.households)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function RiskDistributionChart() {
  return (
    <ChartCard
      title="Risk distribution"
      description={`${total.toLocaleString()} scored households across five risk bands`}
      chart={<Chart />}
      table={<DataTable />}
    />
  );
}
