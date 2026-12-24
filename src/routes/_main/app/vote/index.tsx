import { createFileRoute } from "@tanstack/react-router";
import VotingHubPage from "@/pages/VotingHubPage";

export const Route = createFileRoute("/_main/app/vote/")({
  component: VotingHubPage,
});
