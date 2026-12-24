import { createFileRoute } from "@tanstack/react-router";
import ManageSubscriptionPage from "@/pages/ManageSubscriptionPage";

export const Route = createFileRoute("/_main/app/settings/subscription")({
  component: ManageSubscriptionPage,
});
