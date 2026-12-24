import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminCRMPage from "@/pages/admin/AdminCRMPage";

export const Route = createFileRoute("/_main/app/admin/crm")({
  component: () => (
    <AdminRoute allowProgramAdmin><AdminCRMPage /></AdminRoute>
  ),
});
