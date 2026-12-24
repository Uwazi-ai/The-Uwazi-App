import { createFileRoute } from "@tanstack/react-router";
import { Navigate } from "@/lib/router-compat";

export const Route = createFileRoute("/_main/vote")({
  component: () => (
    <Navigate to="/app/vote" replace />
  ),
});
