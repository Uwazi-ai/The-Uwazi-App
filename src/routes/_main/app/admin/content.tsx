import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminVideoLibraryPage from "@/pages/admin/AdminVideoLibraryPage";

export const Route = createFileRoute("/_main/app/admin/content")({
  component: () => (
    <AdminRoute><AdminVideoLibraryPage /></AdminRoute>
  ),
});
