import { createFileRoute } from "@tanstack/react-router";
import CompassDemoPage from "@/pages/CompassDemoPage";

export const Route = createFileRoute("/compass/demo/$eventSlug")({
  component: CompassDemoPage,
});
