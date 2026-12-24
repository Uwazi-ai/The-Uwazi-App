import { createFileRoute } from "@tanstack/react-router";
import CompassPersonaPage from "@/pages/CompassPersonaPage";

export const Route = createFileRoute("/compass/persona/$personaKey")({
  component: CompassPersonaPage,
});
