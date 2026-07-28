"use client";

import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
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
import { negativeExitTrend } from "@/lib/mock-data";

const last = negativeExitTrend[negativeExitTrend.length - 1];
const first = negativeExitTrend[0];
const change = +(last.rate - first.rate).toFixed(1);

function EndDot(props: { cx?: number; cy?: number; index?: number }) {
  if (props.index !== negativeExitTrend.length - 1) return <g />;
  return (
    <g>
      <circle
        cx={props.cx}
        cy={props.cy}
        r={6}
        fill="var(--viz-accent)"
        stroke="var(--viz-surface)"
        strokeWidth={2}
      />
      <text
        x={(props.cx ?? 0) - 10}
        y={(props.cy ?? 0) - 12}
        textAnchor="end"
        fontSize={12}
        fontWeight={500}
        fill="var(--viz-muted)"
      >
        {last.rate}%
      </text>
    </g>
  );
}

function Chart() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={negativeExitTrend}
          margin={{ top: 24, right: 12, bottom: 4, left: 4 }}
        >
          <CartesianGrid vertical={false} stroke="var(--viz-grid)" strokeWidth={1} />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={{ stroke: "var(--viz-axis)", strokeWidth: 1 }}
            tick={{ fill: "var(--viz-muted)", fontSize: 12 }}
            tickMargin={10}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={44}
            domain={[0, 10]}
            tick={{ fill: "var(--viz-muted)", fontSize: 12 }}
            tickFormatter={(v: number) => `${v}%`}
          />
          <Tooltip
            cursor={{ stroke: "var(--viz-axis)", strokeWidth: 1 }}
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload as (typeof negativeExitTrend)[number];
              return (
                <ChartTooltip
                  title={d.label}
                  rows={[
                    {
                      label: "Negative exit rate",
                      value: `${d.rate}%`,
                      color: "var(--viz-accent)",
                    },
                    { label: "Negative exits", value: d.exits.toLocaleString() },
                  ]}
                />
              );
            }}
          />
          <Area
            type="monotone"
            dataKey="rate"
            stroke="none"
            fill="var(--viz-accent)"
            fillOpacity={0.1}
            isAnimationActive={false}
            activeDot={false}
          />
          <Line
            type="monotone"
            dataKey="rate"
            stroke="var(--viz-accent)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            isAnimationActive={false}
            dot={<EndDot />}
            activeDot={{
              r: 5,
              fill: "var(--viz-accent)",
              stroke: "var(--viz-surface)",
              strokeWidth: 2,
            }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function DataTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Month</TableHead>
          <TableHead className="text-right">Exit rate</TableHead>
          <TableHead className="text-right">Negative exits</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {negativeExitTrend.map((d) => (
          <TableRow key={d.label}>
            <TableCell className="font-medium">{d.label}</TableCell>
            <TableCell className="text-right tabular-nums">{d.rate}%</TableCell>
            <TableCell className="text-muted-foreground text-right tabular-nums">
              {d.exits}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function NegativeExitTrendChart() {
  return (
    <ChartCard
      title="Negative exit trend"
      description={`Share of active households exiting to a negative outcome — ${change} pts over 12 months`}
      chart={<Chart />}
      table={<DataTable />}
    />
  );
}
