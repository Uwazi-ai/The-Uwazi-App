import { createFileRoute } from "@tanstack/react-router";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { AppLayout } from "@/components/layout/AppLayout";

export const Route = createFileRoute("/_main/app")({
  component: () => (
    <ProtectedRoute><AppLayout /></ProtectedRoute>
  ),
});
