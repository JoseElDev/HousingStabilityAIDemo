import { bandColor, bandOf, type RiskBand } from "@/lib/mock-data";

/** A colored mark beside ink text — never colored text. */
export function RiskBadge({ score }: { score: number }) {
  const band: RiskBand = bandOf(score);
  return (
    <span className="inline-flex items-center gap-1.5 text-sm whitespace-nowrap">
      <span
        className="size-2.5 shrink-0 rounded-full"
        style={{ background: bandColor(band) }}
        aria-hidden
      />
      {band}
    </span>
  );
}

/** Meter: fill = the band's ramp step, track = the ramp's lightest step. */
export function RiskMeter({ score, label }: { score: number; label: string }) {
  const band = bandOf(score);
  return (
    <div className="flex items-center gap-3">
      <div
        className="h-1.5 w-full min-w-16 overflow-hidden rounded-full"
        style={{ background: "var(--viz-track)" }}
        role="meter"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${label} risk score`}
      >
        <div
          className="h-full rounded-full"
          style={{ width: `${score}%`, background: bandColor(band) }}
        />
      </div>
      <span className="w-7 shrink-0 text-right text-sm font-medium tabular-nums">
        {score}
      </span>
    </div>
  );
}
