import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminAnalyticsPage from "@/pages/admin/AdminAnalyticsPage";

export const Route = createFileRoute("/_main/app/admin/analytics")({
  component: () => (
    <AdminRoute allowProgramAdmin><AdminAnalyticsPage /></AdminRoute>
  ),
});
