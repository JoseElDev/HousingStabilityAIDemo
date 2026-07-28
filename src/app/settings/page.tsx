"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { portfolio } from "@/lib/mock-data";

const MODEL_FACTS = [
  { label: "Model version", value: portfolio.modelVersion },
  { label: "Scored through", value: portfolio.scoredThrough },
  { label: "Scoring cadence", value: "Monthly, first business day" },
  { label: "Training window", value: "36 months of exit outcomes" },
  { label: "Households scored", value: portfolio.activeHouseholds.toLocaleString() },
];

const THEMES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

const subscribe = () => () => {};
const onClient = () => true;
const onServer = () => false;

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  // The stored theme is unknown until the client takes over; withhold the
  // selection during SSR so the server and client markup agree.
  const mounted = useSyncExternalStore(subscribe, onClient, onServer);

  return (
    <>
      <PageHeader
        title="Settings"
        description="Workspace preferences and details about the scoring model behind this view."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Appearance</CardTitle>
            <CardDescription>Choose how the dashboard renders.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {THEMES.map((t) => (
                <Button
                  key={t.value}
                  variant={mounted && theme === t.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTheme(t.value)}
                >
                  {t.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Model</CardTitle>
            <CardDescription>
              Provenance for every score shown in this workspace.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="text-sm">
              {MODEL_FACTS.map((f, i) => (
                <div key={f.label}>
                  {i > 0 && <Separator className="my-3" />}
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-foreground">{f.label}</dt>
                    <dd className="font-medium">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Data source</CardTitle>
            <CardDescription>Where this prototype gets its numbers.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm leading-relaxed">
              This build reads from a static fixture in{" "}
              <code className="bg-muted rounded px-1.5 py-0.5 text-xs">
                src/lib/mock-data.ts
              </code>
              . No database, API, or model is connected. Household identifiers,
              property names, scores, and trends are fabricated for demonstration
              and must not be treated as findings.
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
