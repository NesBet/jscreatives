"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FooterCreditReveal } from "@/components/layout/footer-credit";
import { PageTransition } from "@/components/layout/page-transition";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";

const standaloneRoutes = ["/admin", "/login", "/register"];
const footerlessRoutes = [
  "/about",
  "/services",
  "/products",
  "/portfolio",
  "/how-it-works",
  "/quote",
];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const standalone = standaloneRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
  const hideFooter = footerlessRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (standalone) {
    return <>{children}</>;
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-5 focus:py-3 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.14em] focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <PageTransition key={pathname}>
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
      </PageTransition>
      <div data-footer-credit key={`footer-${pathname}`}>
        {!hideFooter && <Footer />}
        <FooterCreditReveal hasFooter={!hideFooter} />
      </div>
      <WhatsAppFloat />
    </>
  );
}
