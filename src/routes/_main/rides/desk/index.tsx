import { createFileRoute } from "@tanstack/react-router";
import RideDeskPage from "@/pages/RideDeskPage";

export const Route = createFileRoute("/_main/rides/desk/")({
  component: RideDeskPage,
});
