"use client";

import { useEffect, useState } from "react";
import { BriefingModal, QuickBriefingCard } from "./home/briefing";
import { SHOW_TESTIMONIALS } from "./home/data";
import {
  CareSection, Faq, FinalCta, Hero, Portfolio, Pricing, Process, Services,
  SiteFooter, SiteHeader, Testimonials,
} from "./home/sections";
import { trackConversion, whatsappNumber } from "./home/tracking";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [testimonial, setTestimonial] = useState(0);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [briefingOpen, setBriefingOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark"));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("apollun-theme", next);
  };

  const openBriefing = (source: string) => {
    trackConversion("briefing_opened", { source });
    setBriefingOpen(true);
  };
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Olá! Vim pelo site da Apollun.Dev e quero conversar sobre um projeto.")}`;
  const careWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Olá! Vim pelo site da Apollun.Dev e quero saber mais sobre o Apollun Care.")}`;

  return (
    <main>
      <SiteHeader
        scrolled={scrolled}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenBriefing={openBriefing}
      />
      <Hero whatsappUrl={whatsappUrl} onOpenBriefing={openBriefing} />
      <Portfolio onProjectCta={(project) => { trackConversion("project_cta_clicked", { project }); setBriefingOpen(true); }} />
      <Services />
      <CareSection careWhatsappUrl={careWhatsappUrl} />
      <Process />

      <section className="quickBriefingSection" aria-label="Orçamento rápido">
        <div className="container">
          <QuickBriefingCard onOpenFull={() => openBriefing("quick_card")} />
        </div>
      </section>

      <Pricing
        onPlanCta={(plan) => { trackConversion("plan_cta_clicked", { plan }); setBriefingOpen(true); }}
        onOpenBriefing={() => setBriefingOpen(true)}
      />
      {SHOW_TESTIMONIALS && <Testimonials testimonial={testimonial} setTestimonial={setTestimonial} />}
      <Faq />
      <FinalCta onOpenBriefing={() => setBriefingOpen(true)} />
      <SiteFooter whatsappUrl={whatsappUrl} />
      {briefingOpen && <BriefingModal onClose={() => setBriefingOpen(false)} />}
    </main>
  );
}
