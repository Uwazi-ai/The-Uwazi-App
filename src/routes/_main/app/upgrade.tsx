import { createFileRoute } from "@tanstack/react-router";
import UpgradePage from "@/pages/UpgradePage";

export const Route = createFileRoute("/_main/app/upgrade")({
  component: UpgradePage,
});
