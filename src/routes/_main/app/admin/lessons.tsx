import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminLessonsPage from "@/pages/admin/AdminLessonsPage";

export const Route = createFileRoute("/_main/app/admin/lessons")({
  component: () => (
    <AdminRoute allowProgramAdmin><AdminLessonsPage /></AdminRoute>
  ),
});
