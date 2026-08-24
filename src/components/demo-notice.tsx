import { Info } from "lucide-react";

/**
 * Shared synthetic-data notice. Any page that shows named properties or
 * household-level records carries one, so a link shared directly into a
 * subpage still lands on the disclaimer.
 */
export function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-muted/50 text-muted-foreground mb-6 flex items-start gap-2.5 rounded-lg border p-3 text-sm">
      <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p>{children}</p>
    </div>
  );
}
