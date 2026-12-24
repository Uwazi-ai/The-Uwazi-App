import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminSurveysPage from "@/pages/admin/AdminSurveysPage";

export const Route = createFileRoute("/_main/app/admin/surveys")({
  component: () => (
    <AdminRoute allowProgramAdmin><AdminSurveysPage /></AdminRoute>
  ),
});
