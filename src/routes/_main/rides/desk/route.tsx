import { createFileRoute } from "@tanstack/react-router";
import { RideDeskShell } from "@/components/rides/desk/RideDeskShell";

export const Route = createFileRoute("/_main/rides/desk")({
  component: RideDeskShell,
});
