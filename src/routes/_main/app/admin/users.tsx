import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminUsersPage from "@/pages/admin/AdminUsersPage";

export const Route = createFileRoute("/_main/app/admin/users")({
  component: () => (
    <AdminRoute><AdminUsersPage /></AdminRoute>
  ),
});
