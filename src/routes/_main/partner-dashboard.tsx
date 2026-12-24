import { createFileRoute } from "@tanstack/react-router";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import PartnerDashboardPage from "@/pages/PartnerDashboardPage";

export const Route = createFileRoute("/_main/partner-dashboard")({
  component: () => (
    <ProtectedRoute><PartnerDashboardPage /></ProtectedRoute>
  ),
});
