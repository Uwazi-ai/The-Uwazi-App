import { createFileRoute } from "@tanstack/react-router";
import MyBallotPage from "@/pages/MyBallotPage";

export const Route = createFileRoute("/_main/app/my-ballot/")({
  component: MyBallotPage,
});
