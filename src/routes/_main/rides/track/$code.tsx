import { createFileRoute } from "@tanstack/react-router";
import RideTrackPage from "@/pages/RideTrackPage";

export const Route = createFileRoute("/_main/rides/track/$code")({
  component: RideTrackPage,
});
