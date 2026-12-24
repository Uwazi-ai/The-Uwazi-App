import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminPlatformPage from "@/pages/admin/AdminPlatformPage";

export const Route = createFileRoute("/_main/app/admin/platform")({
  component: () => (
    <AdminRoute><AdminPlatformPage /></AdminRoute>
  ),
});
