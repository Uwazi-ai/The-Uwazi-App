import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminBallotReviewPage from "@/pages/admin/AdminBallotReviewPage";

export const Route = createFileRoute("/_main/app/admin/ballot-review")({
  component: () => (
    <AdminRoute><AdminBallotReviewPage /></AdminRoute>
  ),
});
