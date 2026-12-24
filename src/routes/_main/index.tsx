import { createFileRoute } from "@tanstack/react-router";
import { RootRedirect } from "@/components/auth/RootRedirect";

export const Route = createFileRoute("/_main/")({
  component: RootRedirect,
});
