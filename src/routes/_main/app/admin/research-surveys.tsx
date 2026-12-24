import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminResearchSurveysPage from "@/pages/admin/AdminResearchSurveysPage";

export const Route = createFileRoute("/_main/app/admin/research-surveys")({
  component: () => (
    <AdminRoute><AdminResearchSurveysPage /></AdminRoute>
  ),
});
