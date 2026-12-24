import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminBallotCrawlerPage from "@/pages/admin/AdminBallotCrawlerPage";

export const Route = createFileRoute("/_main/app/admin/ballot-crawler")({
  component: () => (
    <AdminRoute><AdminBallotCrawlerPage /></AdminRoute>
  ),
});
