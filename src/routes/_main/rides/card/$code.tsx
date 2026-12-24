import { createFileRoute } from "@tanstack/react-router";
import RideCardPage from "@/pages/RideCardPage";

export const Route = createFileRoute("/_main/rides/card/$code")({
  component: RideCardPage,
});
