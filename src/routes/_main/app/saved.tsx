import { createFileRoute } from "@tanstack/react-router";
import SavedPage from "@/pages/SavedPage";

export const Route = createFileRoute("/_main/app/saved")({
  component: SavedPage,
});
