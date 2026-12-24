import { createFileRoute } from "@tanstack/react-router";
import DriverSharePage from "@/pages/DriverSharePage";

export const Route = createFileRoute("/drive/$token")({
  component: DriverSharePage,
});
