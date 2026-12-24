import { createFileRoute } from "@tanstack/react-router";
import ElectionDayMapPage from "@/pages/ElectionDayMapPage";

export const Route = createFileRoute("/_main/rides/map")({
  component: ElectionDayMapPage,
});
