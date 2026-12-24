import { createFileRoute } from "@tanstack/react-router";
import FairPage from "@/pages/FairPage";

export const Route = createFileRoute("/_main/fair")({
  component: FairPage,
});
