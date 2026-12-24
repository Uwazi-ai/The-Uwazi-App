import { createFileRoute } from "@tanstack/react-router";
import MyBallotWalkthroughPage from "@/pages/MyBallotWalkthroughPage";

export const Route = createFileRoute("/_main/app/my-ballot/walkthrough")({
  component: MyBallotWalkthroughPage,
});
