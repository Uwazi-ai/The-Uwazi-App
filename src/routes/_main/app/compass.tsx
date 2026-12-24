import { createFileRoute } from "@tanstack/react-router";
import CivicCompassPage from "@/pages/CivicCompassPage";

export const Route = createFileRoute("/_main/app/compass")({
  component: CivicCompassPage,
});
