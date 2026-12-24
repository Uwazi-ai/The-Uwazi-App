import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminBallotHelpPage from "@/pages/admin/AdminBallotHelpPage";

export const Route = createFileRoute("/_main/app/admin/ballot-help")({
  component: () => (
    <AdminRoute><AdminBallotHelpPage /></AdminRoute>
  ),
});
