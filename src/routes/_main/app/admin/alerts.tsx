import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminAlertsPage from "@/pages/admin/AdminAlertsPage";

export const Route = createFileRoute("/_main/app/admin/alerts")({
  component: () => (
    <AdminRoute allowProgramAdmin><AdminAlertsPage /></AdminRoute>
  ),
});
