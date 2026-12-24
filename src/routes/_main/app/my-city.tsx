import { createFileRoute } from "@tanstack/react-router";
import MyCity from "@/pages/MyCity";

export const Route = createFileRoute("/_main/app/my-city")({
  component: MyCity,
});
