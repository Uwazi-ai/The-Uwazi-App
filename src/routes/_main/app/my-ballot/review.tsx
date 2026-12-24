import { createFileRoute } from "@tanstack/react-router";
import MyBallotReviewPage from "@/pages/MyBallotReviewPage";

export const Route = createFileRoute("/_main/app/my-ballot/review")({
  component: MyBallotReviewPage,
});
