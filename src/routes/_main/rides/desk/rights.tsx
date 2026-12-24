import { createFileRoute } from "@tanstack/react-router";
import RideRightsReviewPage from "@/pages/RideRightsReviewPage";

export const Route = createFileRoute("/_main/rides/desk/rights")({
  component: RideRightsReviewPage,
});
