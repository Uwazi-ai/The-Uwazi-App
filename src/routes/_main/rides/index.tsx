import { createFileRoute } from "@tanstack/react-router";
import { RidesClosedGate } from "@/components/rides/RidesClosedGate";
import RidesPage from "@/pages/RidesPage";

export const Route = createFileRoute("/_main/rides/")({
  component: () => (
    <RidesClosedGate><RidesPage /></RidesClosedGate>
  ),
});
