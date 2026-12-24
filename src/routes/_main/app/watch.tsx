import { createFileRoute } from "@tanstack/react-router";
import EpisodesFeedPage from "@/pages/EpisodesFeedPage";

export const Route = createFileRoute("/_main/app/watch")({
  component: EpisodesFeedPage,
});
