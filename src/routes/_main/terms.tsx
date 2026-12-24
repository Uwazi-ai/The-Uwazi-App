import { createFileRoute } from "@tanstack/react-router";
import TermsOfServicePage from "@/pages/TermsOfServicePage";

export const Route = createFileRoute("/_main/terms")({
  component: TermsOfServicePage,
});
