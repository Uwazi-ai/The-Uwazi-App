import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminEpisodesPage from "@/pages/admin/AdminEpisodesPage";

export const Route = createFileRoute("/_main/app/admin/episodes")({
  component: () => (
    <AdminRoute allowProgramAdmin><AdminEpisodesPage /></AdminRoute>
  ),
});
