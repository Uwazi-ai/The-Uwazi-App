import { createFileRoute } from "@tanstack/react-router";
import AskUwaziPage from "@/pages/AskUwaziPage";

export const Route = createFileRoute("/_main/app/ask")({
  component: AskUwaziPage,
});
