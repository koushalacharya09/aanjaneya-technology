import type { ReactNode } from "react";

import { CursorSpotlight } from "@/components/home/cursor-spotlight";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { MobileCtaBar } from "@/components/layout/mobile-cta-bar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ClientOnly } from "@/components/ui/client-only";
import { SiteAssistant } from "@/components/ai/site-assistant";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <SmoothScroll />
      <CursorSpotlight />
      <ScrollProgress />
      <SiteHeader />
      <main className="relative z-[2] flex-1 pb-[calc(var(--mobile-cta-height)+env(safe-area-inset-bottom))] lg:pb-0">
        {children}
      </main>
      <SiteFooter />
      {/* Portal target after <main> so mobile drawer links never precede main in source order */}
      <div id="mobile-nav-portal" />
      <MobileCtaBar />
      <FloatingWhatsApp />
      <ClientOnly>
        <SiteAssistant />
      </ClientOnly>
    </ThemeProvider>
  );
}