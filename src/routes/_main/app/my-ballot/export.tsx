import { createFileRoute } from "@tanstack/react-router";
import MyBallotExportPage from "@/pages/MyBallotExportPage";

export const Route = createFileRoute("/_main/app/my-ballot/export")({
  component: MyBallotExportPage,
});
