import { createFileRoute } from "@tanstack/react-router";
import RideDemoPage from "@/pages/RideDemoPage";

export const Route = createFileRoute("/_main/rides/demo/$stage")({
  component: RideDemoPage,
});
