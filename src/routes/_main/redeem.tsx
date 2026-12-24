import { createFileRoute } from "@tanstack/react-router";
import PromoRedeemPage from "@/pages/PromoRedeemPage";

export const Route = createFileRoute("/_main/redeem")({
  component: PromoRedeemPage,
});
