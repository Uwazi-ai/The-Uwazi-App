import { createFileRoute } from "@tanstack/react-router";
import { AdminRoute } from "@/components/auth/AdminRoute";
import AdminPartnerOrgsPage from "@/pages/admin/AdminPartnerOrgsPage";

export const Route = createFileRoute("/_main/app/admin/partner-orgs")({
  component: () => (
    <AdminRoute><AdminPartnerOrgsPage /></AdminRoute>
  ),
});
