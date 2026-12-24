import { createFileRoute } from "@tanstack/react-router";
import RedeemPage from "@/pages/RedeemPage";

export const Route = createFileRoute("/_main/app/redeem")({
  component: RedeemPage,
});
