import { createFileRoute } from "@tanstack/react-router";
import MyBallotEntryPage from "@/pages/MyBallotEntryPage";

export const Route = createFileRoute("/_main/app/my-ballot/setup")({
  component: MyBallotEntryPage,
});
