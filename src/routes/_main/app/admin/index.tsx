import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminOverviewPage from "@/pages/admin/AdminOverviewPage";

export const Route = createFileRoute("/_main/app/admin/")({
  component: () => (
    <AdminRoute allowProgramAdmin><AdminOverviewPage /></AdminRoute>
  ),
});
