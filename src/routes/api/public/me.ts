import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiGet, apiHandlers } from "@/lib/api-route";

export const Route = createFileRoute("/api/public/me")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getMe",
        summary: "The signed-in person's display name and state. No address or contact details.",
        output: z.object({
          displayName: z.string().nullable(),
          stateCode: z.string().nullable(),
        }),
        handler: async ({ supabase, userId }) => {
          const { data, error } = await supabase
            .from("profiles")
            .select("display_name, state_code")
            .eq("user_id", userId)
            .maybeSingle();
          if (error) throw error;
          return { displayName: data?.display_name ?? null, stateCode: data?.state_code ?? null };
        },
      }),
    ),
  },
});
