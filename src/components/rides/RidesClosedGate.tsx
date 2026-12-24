import type { ReactNode } from "react";
import { Link } from "@/lib/router-compat";
import { ridesAreLive } from "@/lib/ridesLive";
import { useFeatures } from "@/lib/features";
import { RidesAppShell } from "@/components/rides/RidesAppShell";
import { Button } from "@/components/ui/button";

/** Public ride intake pages show a closed state while rides are off. Desk, card and tracker routes are not wrapped. */
export function RidesClosedGate({ children }: { children: ReactNode }) {
  useFeatures(); // re-render when the rides_enabled flag loads
  if (ridesAreLive()) return <>{children}</>;
  return (
    <RidesAppShell>
      <div className="mx-auto flex max-w-md flex-col gap-4 px-4 py-10" data-testid="rides-closed">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary">UWAZI rides</p>
        <h1 className="font-heading text-3xl tracking-[-0.02em] text-foreground">Rides are paused</h1>
        <p className="text-sm text-muted-foreground">Rides to the polls are paused until the next election. Thanks to everyone who rode with UWAZI.</p>
        <Button asChild className="self-start"><Link to="/app/vote">Go to Vote</Link></Button>
      </div>
    </RidesAppShell>
  );
}
