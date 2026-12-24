import { createFileRoute } from "@tanstack/react-router";
import CandidatesPage from "@/pages/CandidatesPage";

export const Route = createFileRoute("/_main/app/vote/candidates/")({
  component: CandidatesPage,
});
