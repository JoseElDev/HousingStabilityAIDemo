"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type StatTileProps = {
  label: string;
  value: string;
  /** Signed percentage-point or percent change vs the named period. */
  delta?: number;
  deltaSuffix?: string;
  period?: string;
  /** Direction that should read as an improvement. */
  goodDirection?: "up" | "down";
  trend?: number[];
  footnote?: string;
};

export function StatTile({
  label,
  value,
  delta,
  deltaSuffix = "%",
  period = "vs. prior quarter",
  goodDirection = "up",
  trend,
  footnote,
}: StatTileProps) {
  const rising = delta !== undefined && delta > 0;
  const improving =
    delta === undefined
      ? undefined
      : goodDirection === "up"
        ? delta > 0
        : delta < 0;
  const Arrow = rising ? ArrowUpRight : ArrowDownRight;

  return (
    <Card className="gap-0 py-5">
      <CardContent className="px-5">
        <p className="text-muted-foreground text-sm font-medium">{label}</p>

        <p className="mt-2 text-3xl leading-none font-semibold tracking-tight">
          {value}
        </p>

        {delta !== undefined && (
          <p className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs">
            <span
              className="flex items-center gap-1 font-medium whitespace-nowrap"
              style={{
                color: improving ? "var(--viz-delta-good)" : "var(--viz-critical)",
              }}
            >
              <Arrow className="size-3.5 shrink-0" aria-hidden />
              {delta > 0 ? "+" : ""}
              {delta}
              {deltaSuffix}
            </span>
            <span className="text-muted-foreground">{period}</span>
          </p>
        )}

        {trend && trend.length > 1 && (
          <div className="mt-4 h-8 w-full" aria-hidden>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={trend.map((v, i) => ({ i, v }))}
                margin={{ top: 3, right: 2, bottom: 3, left: 2 }}
              >
                <YAxis hide domain={["dataMin", "dataMax"]} />
                <Line
                  type="monotone"
                  dataKey="v"
                  stroke="var(--viz-accent)"
                  strokeWidth={2}
                  strokeLinecap="round"
                  isAnimationActive={false}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {footnote && (
          <p className={cn("text-muted-foreground mt-3 text-xs")}>{footnote}</p>
        )}
      </CardContent>
    </Card>
  );
}
