import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod/v4";

import { apiGet, apiHandlers } from "@/lib/api-route";

export const Route = createFileRoute("/api/public/web-links")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "getWebLinks",
        summary: "Links to UWAZI pages a person opens in the browser.",
        public: true,
        output: z.object({
          rides: z.string(),
          ask: z.string(),
          learn: z.string(),
          ballot: z.string(),
          signIn: z.string(),
          signUp: z.string(),
          forgotPassword: z.string(),
          privacy: z.string(),
          terms: z.string(),
        }),
        handler: ({ request }) => {
          const site = (process.env["LOVABLE_SITE_URL"] ?? new URL(request.url).origin).replace(/\/+$/, "");
          return {
            rides: `${site}/rides`,
            ask: `${site}/app/ask`,
            learn: `${site}/app/learn`,
            ballot: `${site}/app/my-ballot`,
            signIn: `${site}/login`,
            signUp: `${site}/signup`,
            forgotPassword: `${site}/forgot-password`,
            privacy: `${site}/privacy`,
            terms: `${site}/terms`,
          };
        },
      }),
    ),
  },
});
