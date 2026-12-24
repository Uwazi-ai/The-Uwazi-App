import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminOfficeHealthPage from "@/pages/admin/AdminOfficeHealthPage";

export const Route = createFileRoute("/_main/app/admin/office-health")({
  component: () => (
    <AdminRoute allowReviewer><AdminOfficeHealthPage /></AdminRoute>
  ),
});
