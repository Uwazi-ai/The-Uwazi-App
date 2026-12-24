import { createFileRoute } from "@tanstack/react-router";
import HelpPage from "@/pages/HelpPage";

export const Route = createFileRoute("/_main/app/help")({
  component: HelpPage,
});
