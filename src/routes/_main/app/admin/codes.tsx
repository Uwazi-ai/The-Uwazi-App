import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminCodesPage from "@/pages/admin/AdminCodesPage";

export const Route = createFileRoute("/_main/app/admin/codes")({
  component: () => (
    <AdminRoute><AdminCodesPage /></AdminRoute>
  ),
});
