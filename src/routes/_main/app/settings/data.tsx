import { createFileRoute } from "@tanstack/react-router";
import YourDataPage from "@/pages/YourDataPage";

export const Route = createFileRoute("/_main/app/settings/data")({
  component: YourDataPage,
});
