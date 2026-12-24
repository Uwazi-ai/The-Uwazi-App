import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminSEOPage from "@/pages/admin/AdminSEOPage";

export const Route = createFileRoute("/_main/app/admin/seo")({
  component: () => (
    <AdminRoute><AdminSEOPage /></AdminRoute>
  ),
});
