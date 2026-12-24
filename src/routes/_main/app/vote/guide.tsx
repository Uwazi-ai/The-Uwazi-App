import { createFileRoute } from "@tanstack/react-router";
import VoterGuidePage from "@/pages/VoterGuidePage";

export const Route = createFileRoute("/_main/app/vote/guide")({
  component: VoterGuidePage,
});
