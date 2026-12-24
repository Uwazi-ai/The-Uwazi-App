import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminChallengesPage from "@/pages/admin/AdminChallengesPage";

export const Route = createFileRoute("/_main/app/admin/challenges")({
  component: () => (
    <AdminRoute><AdminChallengesPage /></AdminRoute>
  ),
});
