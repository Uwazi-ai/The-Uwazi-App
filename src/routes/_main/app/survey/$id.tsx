import { createFileRoute } from "@tanstack/react-router";
import ResearchSurveyPage from "@/pages/ResearchSurveyPage";

export const Route = createFileRoute("/_main/app/survey/$id")({
  component: ResearchSurveyPage,
});
