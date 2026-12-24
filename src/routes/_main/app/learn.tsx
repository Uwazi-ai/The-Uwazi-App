import { createFileRoute } from "@tanstack/react-router";
import LearnPage from "@/pages/LearnPage";

export const Route = createFileRoute("/_main/app/learn")({
  component: LearnPage,
});
