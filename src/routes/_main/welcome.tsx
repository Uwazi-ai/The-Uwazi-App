import { createFileRoute } from "@tanstack/react-router";
import Welcome from "@/pages/Welcome";

export const Route = createFileRoute("/_main/welcome")({
  component: Welcome,
});
