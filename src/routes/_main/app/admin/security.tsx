import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminSecurityPage from "@/pages/admin/AdminSecurityPage";

export const Route = createFileRoute("/_main/app/admin/security")({
  component: () => (
    <AdminRoute><AdminSecurityPage /></AdminRoute>
  ),
});
