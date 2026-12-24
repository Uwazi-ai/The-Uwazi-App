import { createFileRoute } from "@tanstack/react-router";
import BackpackRulesPage from "@/pages/BackpackRulesPage";

export const Route = createFileRoute("/_main/backpack-rules")({
  component: BackpackRulesPage,
});
