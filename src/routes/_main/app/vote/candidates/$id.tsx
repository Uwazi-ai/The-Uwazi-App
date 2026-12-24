import { createFileRoute } from "@tanstack/react-router";
import CandidateDetailPage from "@/pages/CandidateDetailPage";

export const Route = createFileRoute("/_main/app/vote/candidates/$id")({
  component: CandidateDetailPage,
});
