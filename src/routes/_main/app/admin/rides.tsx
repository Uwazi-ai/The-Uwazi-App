import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminRidesPage from "@/pages/admin/AdminRidesPage";

export const Route = createFileRoute("/_main/app/admin/rides")({
  component: () => (
    <AdminRoute><AdminRidesPage /></AdminRoute>
  ),
});
