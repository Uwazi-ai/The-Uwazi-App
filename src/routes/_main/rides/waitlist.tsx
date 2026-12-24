import { createFileRoute } from "@tanstack/react-router";
import { RidesClosedGate } from "@/components/rides/RidesClosedGate";
import RideWaitlistPage from "@/pages/RideWaitlistPage";

export const Route = createFileRoute("/_main/rides/waitlist")({
  component: () => (
    <RidesClosedGate><RideWaitlistPage /></RidesClosedGate>
  ),
});
