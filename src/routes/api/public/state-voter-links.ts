import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiGet, apiHandlers } from "@/lib/api-route";

const StateVoterLinks = z.object({
  code: z.string(),
  name: z.string(),
  websiteUrl: z.string().nullable(),
  checkUrl: z.string().nullable(),
  sampleBallotUrl: z.string().nullable(),
  // Only a phone number an admin has checked is sent.
  phone: z.string().nullable(),
});

const httpsOrNull = (value: string | null): string | null => (value && value.startsWith("https://") ? value : null);

export const Route = createFileRoute("/api/public/state-voter-links")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "listStateVoterLinks",
        summary: "Official state election office links. Public.",
        public: true,
        output: z.object({ states: z.array(StateVoterLinks) }),
        handler: async ({ supabase }) => {
          const { data, error } = await supabase
            .from("state_election_links")
            .select("state_code, state_name, website_url, check_url, sample_ballot_url, phone, phone_verified")
            .order("state_name", { ascending: true });
          if (error) throw error;
          return {
            states: (data ?? []).map((row) => ({
              code: row.state_code,
              name: row.state_name,
              websiteUrl: httpsOrNull(row.website_url),
              checkUrl: httpsOrNull(row.check_url),
              sampleBallotUrl: httpsOrNull(row.sample_ballot_url),
              phone: row.phone_verified && row.phone ? row.phone : null,
            })),
          };
        },
      }),
    ),
  },
});
