import { createFileRoute } from "@tanstack/react-router";
import CheckoutReturnPage from "@/pages/CheckoutReturnPage";

export const Route = createFileRoute("/_main/app/checkout/return")({
  component: CheckoutReturnPage,
});
