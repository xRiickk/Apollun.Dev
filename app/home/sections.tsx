"use client";

import { motion } from "framer-motion";
import {
  ArrowRight, Check, ChevronDown, Menu, MessageCircle, Moon, Star, Sun, X,
} from "lucide-react";
import { CareAgenda } from "../care-agenda";
import { careBenefits, faq, navItems, plans, quoteCards, services, steps } from "./data";
import { trackConversion } from "./tracking";
import { Reveal, SectionTitle } from "./ui";

export function SiteHeader({ scrolled, menuOpen, setMenuOpen, theme, toggleTheme, onOpenBriefing }: { scrolled: boolean; menuOpen: boolean; setMenuOpen: (open: boolean) => void; theme: "dark" | "light"; toggleTheme: () => void; onOpenBriefing: (source: string) => void }) {
  return (
  <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
    <div className="navInner">
      <a className="brand" href="#inicio" aria-label="Apollun.Dev — início"><img className="brandIcon" src="/apollun-icon-96.webp" alt="" width={40} height={40} fetchPriority="high" decoding="async" />APOLLUN<span>.DEV</span></a>
      <nav className="navLinks" aria-label="Navegação principal">{navItems.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
      <div className="navActions">
        <button className="themeToggle" onClick={toggleTheme} aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"} title={theme === "dark" ? "Modo claro" : "Modo escuro"}>
          <span>{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}</span>
        </button>
        <button className="navCta" type="button" onClick={() => onOpenBriefing("header")}>Iniciar projeto <ArrowRight size={15} /></button>
      </div>
      <button className="menuButton" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
    </div>
    {menuOpen && <motion.nav className="mobileNav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>{navItems.map(([label, href]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<button className="mobileThemeToggle" onClick={toggleTheme}>{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}{theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}</button><button className="mobileBriefingLink" type="button" onClick={() => { setMenuOpen(false); onOpenBriefing("mobile_menu"); }}>Iniciar projeto</button></motion.nav>}
  </header>
  );
}

export function Hero({ whatsappUrl, onOpenBriefing }: { whatsappUrl: string; onOpenBriefing: (source: string) => void }) {
  return (
  <section className="hero heroConversion" id="inicio">
    <div className="heroGrid" />
    <div className="heroGlow glowOne" /><div className="heroGlow glowTwo" />
    <div className="container heroInner">
      <motion.div className="heroCopy" initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease: [0.22, 1, 0.36, 1] }}>
        <span className="eyebrow heroAvailability">Disponível agora para novos projetos</span>
        <h1>Sites que transformam <span>visitantes em clientes.</span></h1>
        <p>Sites e landing pages rápidos, claros e feitos para gerar contatos. Você fala direto com quem desenvolve.</p>
        <div className="heroActions">
          <button className="button primary" type="button" onClick={() => onOpenBriefing("hero")}>Solicitar orçamento <ArrowRight size={17} /></button>
          <a className="button secondary" href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackConversion("whatsapp_clicked", { source: "hero" })}><MessageCircle size={17} />Falar no WhatsApp</a>
        </div>
        <a className="heroProjectsLink" href="#portfolio">Ver projetos realizados <ArrowRight size={14} /></a>
        <div className="badges">{["Alta Performance", "SEO", "UX/UI", "Responsivo"].map((item) => <span key={item}><Check size={13} />{item}</span>)}</div>
      </motion.div>
    </div>
    <a className="scrollCue" href="#portfolio"><span />Explore</a>
  </section>
  );
}

export function Portfolio({ onProjectCta }: { onProjectCta: (project: string) => void }) {
  return (
  <section className="section portfolioSection" id="portfolio">
    <div className="container">
      <SectionTitle eyebrow="Projetos em destaque" title={<>Experiências pensadas para <span>ser lembradas.</span></>} text="Direções de produto que mostram como estratégia, identidade e tecnologia podem trabalhar como uma só coisa." />
      <div className="projectGrid editorialProjects">
        <Reveal className="projectCard projectWide"><div className="projectVisual realProjectVisual nieroProject"><picture><source media="(max-width: 700px)" srcSet="/showcase/niero-mobile.webp 375w, /showcase/niero-tablet.webp 753w" sizes="100vw" type="image/webp" /><source media="(max-width: 1000px)" srcSet="/showcase/niero-tablet.webp" type="image/webp" /><img src="/showcase/niero-desktop.webp" alt="Página inicial do site Srta. Niero" width={1425} height={891} loading="lazy" decoding="async" /></picture></div><div className="projectInfo"><div><span>WEBSITE · BRANDING</span><h3>Srta. Niero</h3></div><button type="button" onClick={() => onProjectCta("Srta. Niero")} aria-label="Solicitar um site inspirado no projeto Srta. Niero">Quero um site assim <ArrowRight size={15} /></button></div></Reveal>
        <Reveal className="projectCard"><div className="projectVisual careProjectVisual"><CareAgenda variant="project" /></div><div className="projectInfo"><div><span>SISTEMA · AGENDA · GESTÃO CLÍNICA</span><h3>Apollun Care</h3></div><button type="button" onClick={() => onProjectCta("Apollun Care")} aria-label="Solicitar um site inspirado no projeto Apollun Care">Quero um site assim <ArrowRight size={15} /></button></div></Reveal>
        <Reveal className="projectCard"><div className="projectVisual realProjectVisual paolaProject"><picture><source media="(max-width: 700px)" srcSet="/showcase/paola-mobile.webp 375w, /showcase/paola-tablet.webp 753w" sizes="100vw" type="image/webp" /><source media="(max-width: 1000px)" srcSet="/showcase/paola-tablet.webp" type="image/webp" /><img src="/showcase/paola-desktop.webp" alt="Página inicial do site da psicóloga Paola Milani" width={1425} height={891} loading="lazy" decoding="async" /></picture></div><div className="projectInfo"><div><span>WEBSITE · PSICOLOGIA · UX/UI</span><h3>Paola Milani</h3></div><button type="button" onClick={() => onProjectCta("Paola Milani")} aria-label="Solicitar um site inspirado no projeto Paola Milani">Quero um site assim <ArrowRight size={15} /></button></div></Reveal>
      </div>
    </div>
  </section>
  );
}

export function Services() {
  return (
  <section className="section" id="servicos">
    <div className="container">
      <SectionTitle eyebrow="O que fazemos" title={<>Tudo o que sua presença digital precisa para <span>crescer.</span></>} text="Da estratégia ao código, entregamos experiências completas e construídas para gerar valor real." />
      <div className="serviceGrid serviceList">{services.map((service, index) => { const Icon = service.icon; return <Reveal className="serviceCard" delay={(index % 3) * .08} key={service.title}><div className="serviceIcon"><Icon size={22} /></div><span className="cardNumber">0{index + 1}</span><h3>{service.title}</h3><p>{service.text}</p><a href="#contato" aria-label={`Saiba mais sobre ${service.title}`}>Explorar <ArrowRight size={14} /></a></Reveal>; })}</div>
    </div>
  </section>
  );
}

export function CareSection({ careWhatsappUrl }: { careWhatsappUrl: string }) {
  return (
  <section className="section careSection" id="apollun-care">
    <div className="container careLayout">
      <div className="careCopy">
        <SectionTitle eyebrow="Produto Apollun" title={<>Uma rotina clínica mais simples, clara e <span>organizada.</span></>} text="Conheça o Apollun Care: agenda inteligente, gestão de pacientes e lembretes em uma experiência criada para profissionais de psicologia." />
        <Reveal delay={.08}>
          <ul className="careBenefits">
            {careBenefits.map((benefit) => { const Icon = benefit.icon; return <li key={benefit.title}><span className="careBenefitIcon"><Icon size={19} aria-hidden="true" /></span><div><h3>{benefit.title}</h3><p>{benefit.text}</p></div></li>; })}
          </ul>
          <div className="careSectionActions">
            <a className="button primary careCta" href="/apollun-care" onClick={() => trackConversion("project_cta_clicked", { project: "Apollun Care", source: "apollun_care_section" })}>Conhecer o Apollun Care<ArrowRight size={17} aria-hidden="true" /></a>
            <a className="careWhatsappLink" href={careWhatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackConversion("whatsapp_clicked", { source: "apollun_care" })}><MessageCircle size={16} aria-hidden="true" />Falar no WhatsApp</a>
          </div>
        </Reveal>
      </div>
      <Reveal delay={.08}>
        <figure className="careDemo">
          <CareAgenda />
          <figcaption>Agenda ilustrativa com dados fictícios.</figcaption>
        </figure>
      </Reveal>
    </div>
  </section>
  );
}

export function Process() {
  return (
  <section className="section processSection" id="processo">
    <div className="container processLayout">
      <div className="processIntro"><SectionTitle eyebrow="Nosso processo" title={<>Método para transformar complexidade em <span>clareza.</span></>} text="Um fluxo transparente, colaborativo e preciso — da primeira conversa ao crescimento contínuo." /></div>
      <div className="timeline">{steps.map(([number, title, text]) => <Reveal className="timelineItem" key={number}><span className="stepNumber">{number}</span><div><h3>{title}</h3><p>{text}</p></div></Reveal>)}</div>
    </div>
  </section>
  );
}

export function Pricing({ onPlanCta, onOpenBriefing }: { onPlanCta: (plan: string) => void; onOpenBriefing: () => void }) {
  return (
  <section className="section pricingSection" id="planos">
    <div className="container">
      <SectionTitle eyebrow="Encontre o formato ideal" title={<>Um ponto de partida para <span>cada objetivo.</span></>} text="Escolha o cenário mais próximo do seu momento. Depois, personalizamos o escopo para a realidade da sua empresa." />
      <div className="pricingGrid">{plans.map((plan) => <Reveal className={`priceCard ${plan.featured ? "featured" : ""}`} key={plan.name}>
        <div className="planTop"><span className="planLabel">APOLLUN / {plan.code}</span>{plan.featured && <div className="popularBadge">Mais escolhido</div>}</div>
        <span className="planEyebrow">{plan.eyebrow}</span>
        <h3>{plan.name}</h3>
        <p>{plan.description}</p>
        <div className="planIdeal"><span>Ideal para</span><strong>{plan.ideal}</strong></div>
        <div className="priceLine"><span>Investimento</span><strong>Personalizado</strong><small>definido após o briefing</small></div>
        <ul>{plan.items.map((item) => <li key={item}><span className="planCheck"><Check size={13} /></span>{item}</li>)}</ul>
        <button className={`button ${plan.featured ? "primary" : "secondary"}`} type="button" onClick={() => onPlanCta(plan.name)}>{plan.cta} <ArrowRight size={16} /></button>
      </Reveal>)}</div>
      <div className="pricingHelp"><div><strong>Ainda não sabe qual formato escolher?</strong><span>Conte sua ideia e indicamos o caminho mais adequado, sem compromisso.</span></div><button type="button" onClick={onOpenBriefing}>Receber recomendação <ArrowRight size={16} /></button></div>
    </div>
  </section>
  );
}

export function Testimonials({ testimonial, setTestimonial }: { testimonial: number; setTestimonial: (value: number) => void }) {
  return (
  <section className="section testimonialSection">
    <div className="container testimonialLayout">
      <div><span className="eyebrow"><i />Experiência Apollun</span><h2>O padrão de percepção que buscamos em <span>cada entrega.</span></h2><div className="sliderControls"><button onClick={() => setTestimonial((testimonial + 2) % 3)} aria-label="Anterior">←</button><button onClick={() => setTestimonial((testimonial + 1) % 3)} aria-label="Próximo">→</button></div></div>
      <div className="quoteWindow"><motion.div key={testimonial} className="quoteCard" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .45 }}><div className="stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} fill="currentColor" />)}</div><blockquote>“{quoteCards[testimonial][1]}”</blockquote><div className="quoteMeta"><div className="avatar">A</div><div><strong>{quoteCards[testimonial][0]}</strong><span>Compromisso Apollun.Dev</span></div></div></motion.div></div>
    </div>
  </section>
  );
}

export function Faq() {
  return (
  <section className="section faqSection" id="faq">
    <div className="container faqLayout"><SectionTitle eyebrow="Perguntas frequentes" title={<>Tudo claro antes de <span>começarmos.</span></>} /><div className="faqList">{faq.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18} /></summary><p>{answer}</p></details>)}</div></div>
  </section>
  );
}

export function FinalCta({ onOpenBriefing }: { onOpenBriefing: () => void }) {
  return (
  <section className="finalCta" id="contato">
    <div className="finalGrid" /><div className="finalOrb orbA" /><div className="finalOrb orbB" />
    <Reveal className="container finalInner"><span className="eyebrow"><i />Seu próximo projeto começa aqui</span><h2>Vamos transformar sua ideia em uma experiência digital <span>extraordinária?</span></h2><p>Conte o que você quer construir. Nós cuidamos da estratégia, do design e da tecnologia.</p><button className="button ctaButton" type="button" onClick={onOpenBriefing}>Solicitar orçamento <ArrowRight size={20} /></button></Reveal>
  </section>
  );
}

export function SiteFooter({ whatsappUrl }: { whatsappUrl: string }) {
  return (
  <footer className="footer"><div className="container"><div className="footerTop"><div><a className="brand" href="#inicio"><img className="brandIcon" src="/apollun-icon-96.webp" alt="" width={40} height={40} loading="lazy" decoding="async" />APOLLUN<span>.DEV</span></a><p>Transformando ideias em experiências digitais.</p></div><div className="footerColumn"><strong>Mapa do site</strong>{navItems.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</div><div className="footerColumn"><strong>Conecte-se</strong><a href="https://instagram.com/apollun.dev" target="_blank" rel="noreferrer">Instagram</a><a href="https://linkedin.com/company/apollun-dev" target="_blank" rel="noreferrer">LinkedIn</a><a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackConversion("whatsapp_clicked", { source: "footer" })}>WhatsApp</a></div><div className="footerColumn"><strong>Contato</strong><a href={whatsappUrl} target="_blank" rel="noreferrer" onClick={() => trackConversion("whatsapp_clicked", { source: "footer_contact" })}>+55 11 94031-2713</a><span>São Bernardo do Campo · SP</span><span>Brasil · Atendimento digital</span></div></div><div className="footerBottom"><span>© {new Date().getFullYear()} Apollun.Dev</span><div><a href="/politica-de-privacidade">Política de Privacidade</a><a href="/termos-de-uso">Termos de Uso</a></div><span>Design & código com precisão.</span></div></div></footer>
  );
}
