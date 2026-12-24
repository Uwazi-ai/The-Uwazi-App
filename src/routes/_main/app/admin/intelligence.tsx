import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminIntelligencePage from "@/pages/admin/AdminIntelligencePage";

export const Route = createFileRoute("/_main/app/admin/intelligence")({
  component: () => (
    <AdminRoute allowProgramAdmin><AdminIntelligencePage /></AdminRoute>
  ),
});
