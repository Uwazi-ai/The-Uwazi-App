import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/contexts/AuthContext";
import { InAppBrowserProvider } from "@/contexts/InAppBrowserContext";
import { PWAUpdateBanner } from "@/components/PWAUpdateBanner";

// Every page except the driver share link and the Compass kiosk pages sits inside sign-in state.
export const Route = createFileRoute("/_main")({
  component: () => (
    <AuthProvider>
      <Toaster />
      <Sonner />
      <PWAUpdateBanner />
      <InAppBrowserProvider>
        <Outlet />
      </InAppBrowserProvider>
    </AuthProvider>
  ),
});
