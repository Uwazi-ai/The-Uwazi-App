import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminVoterGuidePage from "@/pages/admin/AdminVoterGuidePage";

export const Route = createFileRoute("/_main/app/admin/voter-guide")({
  component: () => (
    <AdminRoute><AdminVoterGuidePage /></AdminRoute>
  ),
});
