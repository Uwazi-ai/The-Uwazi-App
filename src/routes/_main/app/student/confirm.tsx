import { createFileRoute } from "@tanstack/react-router";
import StudentConfirmPage from "@/pages/StudentConfirmPage";

export const Route = createFileRoute("/_main/app/student/confirm")({
  component: StudentConfirmPage,
});
