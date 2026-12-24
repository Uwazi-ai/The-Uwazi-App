import { useEffect } from "react";
import type { ReactNode } from "react";
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, HeadContent, Outlet, Scripts, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { HelmetProvider } from "react-helmet-async";
import { TooltipProvider } from "@/components/ui/tooltip";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import NotFound from "@/pages/NotFound";
import appCss from "../styles.css?url";

const SOCIAL_IMAGE =
  "https://storage.googleapis.com/gpt-engineer-file-uploads/DrPayZ25vecg9CmzvWnvhFWvfW83/social-images/social-1776943614830-Beta_web_graphic.webp";

const STRUCTURED_DATA = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "UWAZI",
      url: "https://uwaziapp.uwazi.ai",
      logo: "https://uwaziapp.uwazi.ai/icons/icon-512x512.png",
      description:
        "Nonpartisan, AI-powered civic intelligence platform that helps people learn how their government works, track legislation, and vote informed.",
      sameAs: [],
    },
    {
      "@type": "WebSite",
      name: "UWAZI",
      url: "https://uwaziapp.uwazi.ai",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://uwaziapp.uwazi.ai/app/ask?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
  ],
});

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover",
      },
      { title: "Uwazi.app, sign up today!" },
      { name: "google-site-verification", content: "QcmKt8mDgnCwQpuvrXgavmFNYLKKiCfPZ1cv1NO36sk" },
      {
        name: "description",
        content: "UWAZI — AI-powered civic education. Learn your rights, track legislation, and vote informed.",
      },
      { name: "author", content: "Lovable" },
      { name: "application-name", content: "UWAZI" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "UWAZI" },
      { name: "msapplication-TileColor", content: "#080808" },
      { name: "msapplication-TileImage", content: "/icons/icon-144x144.png" },
      { name: "theme-color", content: "#080808" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "UWAZI — Civic Intelligence" },
      { property: "og:description", content: "The Duolingo of civic education. Know your government. Use your voice." },
      { property: "og:url", content: "https://uwaziapp.uwazi.ai" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "UWAZI — Civic Intelligence" },
      { name: "twitter:description", content: "The Duolingo of civic education. Know your government. Use your voice." },
      { name: "twitter:image", content: SOCIAL_IMAGE },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/icons/icon-128x128.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/icons/icon-192x192.png" },
      { rel: "apple-touch-icon", href: "/icons/icon-192x192.png" },
      { rel: "apple-touch-icon", sizes: "152x152", href: "/icons/icon-152x152.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/icons/icon-180x180.png" },
      { rel: "apple-touch-icon", sizes: "192x192", href: "/icons/icon-192x192.png" },
      { rel: "apple-touch-icon", sizes: "512x512", href: "/icons/icon-512x512.png" },
      { rel: "apple-touch-startup-image", href: "/splash/splash-2732x2732.png" },
    ],
    scripts: [{ type: "application/ld+json", children: STRUCTURED_DATA }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: RootError,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {/* The stylesheet sizes the app through #root, as the old single-page entry did. */}
        <div id="root">{children}</div>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <HelmetProvider>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange={false}>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Outlet />
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

function RootError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center text-foreground">
      <h1 className="font-heading text-2xl">This page didn't load</h1>
      <p className="max-w-sm text-sm text-muted-foreground">Something went wrong on our side. You can try again or go back home.</p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => { router.invalidate(); reset(); }}
          className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          Try again
        </button>
        <a href="/" className="rounded-xl border border-border px-4 py-2 text-sm font-semibold text-foreground">Go home</a>
      </div>
    </div>
  );
}
