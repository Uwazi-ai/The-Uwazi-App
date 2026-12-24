import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiGet, apiHandlers } from "@/lib/api-route";

const RightsCard = z.object({
  key: z.string(),
  stateCode: z.string().nullable(),
  sortOrder: z.number(),
  large: z.boolean(),
  color: z.string(),
  tag: z.string(),
  title: z.string(),
  blurb: z.string(),
  detail: z.string(),
  source: z.string(),
});

export const Route = createFileRoute("/api/public/rights-cards")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "listRightsCards",
        summary: "Reviewed voter rights cards. Public, no rider or user data.",
        public: true,
        output: z.object({ cards: z.array(RightsCard) }),
        handler: async ({ supabase }) => {
          const { data, error } = await supabase
            .from("rights_cards")
            .select("card_key, state_code, sort_order, span, color_token, tag, title, blurb, detail, source")
            .eq("active", true)
            .order("sort_order", { ascending: true })
            .order("card_key", { ascending: true });
          if (error) throw error;
          return {
            cards: (data ?? []).map((row) => ({
              key: row.card_key,
              stateCode: row.state_code,
              sortOrder: row.sort_order,
              large: row.span >= 2,
              color: row.color_token,
              tag: row.tag,
              title: row.title,
              blurb: row.blurb,
              detail: row.detail ?? "",
              source: row.source ?? "",
            })),
          };
        },
      }),
    ),
  },
});
