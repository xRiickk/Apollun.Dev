"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  ClipboardList,
  LayoutDashboard,
  LockKeyhole,
  MessageCircle,
  Users,
  Wallet,
} from "lucide-react";
import { CareAgenda } from "../care-agenda";

const whatsappNumber = "5511940312713";
const careWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Olá! Vim pela página do Apollun Care e quero saber como ele pode funcionar na minha rotina.",
)}`;

function trackConversion(event: string, details: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const payload = { event: `apollun_${event}`, ...details };
  const trackedWindow = window as Window & { dataLayer?: Array<Record<string, string | number>> };
  trackedWindow.dataLayer = trackedWindow.dataLayer || [];
  trackedWindow.dataLayer.push(payload);
  window.dispatchEvent(new CustomEvent("apollun:conversion", { detail: payload }));
}

function WhatsappCta({ source, label, className = "button primary" }: { source: string; label: string; className?: string }) {
  return (
    <a
      className={className}
      href={careWhatsappUrl}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackConversion("whatsapp_clicked", { source })}
    >
      <MessageCircle size={17} aria-hidden="true" />
      {label}
    </a>
  );
}

const features = [
  {
    icon: CalendarDays,
    title: "Agenda semana e mês",
    text: "Veja os atendimentos da semana ou do mês, com horários livres e ocupados, sem depender de planilhas ou anotações espalhadas.",
  },
  {
    icon: Users,
    title: "Clientes organizados",
    text: "Contato, endereço e notas de cada cliente reunidos em um só lugar, para encontrar o que você precisa em segundos.",
  },
  {
    icon: ClipboardList,
    title: "Projetos e tarefas",
    text: "As pendências que cercam a clínica — prazos, tarefas e projetos — acompanhadas junto da agenda, não em outro aplicativo.",
  },
  {
    icon: Wallet,
    title: "Financeiro do mês",
    text: "Entradas e saídas registradas por mês, com resumo do período para você enxergar o resultado da prática sem montar planilha.",
  },
  {
    icon: LayoutDashboard,
    title: "Visão geral do dia",
    text: "Ao entrar, você vê o que vem a seguir: próximos atendimentos, tarefas abertas e o financeiro do mês em uma tela só.",
  },
  {
    icon: LockKeyhole,
    title: "Área privada com login",
    text: "Seu espaço é só seu, protegido por senha e acessível pelo navegador do computador ou do celular, sem instalar nada.",
  },
];

const steps = [
  {
    title: "Conversa no WhatsApp",
    text: "Você conta como organiza sua rotina hoje e o que mais toma seu tempo. Sem compromisso e sem formulário longo.",
  },
  {
    title: "Sua área configurada",
    text: "Preparamos seu acesso privado e ajustamos o Apollun Care ao seu jeito de trabalhar.",
  },
  {
    title: "Rotina em um só lugar",
    text: "Agenda, clientes, projetos e financeiro passam a viver juntos — e você volta a gastar tempo com quem atende.",
  },
];

const faq = [
  [
    "O Apollun Care é só para psicólogos?",
    "Ele foi desenhado para a rotina de profissionais de psicologia: atendimentos com horário, clientes recorrentes e o financeiro da prática. Se a sua rotina é parecida, vale conversar.",
  ],
  [
    "Preciso instalar algum aplicativo?",
    "Não. O Apollun Care funciona pelo navegador, no computador e no celular, com login e senha na sua área privada.",
  ],
  [
    "Quanto custa?",
    "O valor depende do formato que faz sentido para a sua prática, então preferimos conversar antes de passar um número. Chame no WhatsApp e a gente apresenta as opções com calma.",
  ],
  [
    "Meus dados ficam separados dos de outras pessoas?",
    "Sim. Cada profissional tem sua própria área com login, e as informações da sua rotina ficam restritas a esse acesso.",
  ],
  [
    "A agenda que aparece nesta página é real?",
    "Não — é uma demonstração com nomes e horários fictícios, só para você sentir como é usar. Na sua área, aparecem apenas os seus atendimentos.",
  ],
];

export function CarePage() {
  return (
    <main className="carePage">
      <header className="legalHeader">
        <div className="container legalNav">
          <Link className="brand" href="/" aria-label="Apollun.Dev — página inicial">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brandIcon" src="/apollun-icon-96.webp" alt="" width={40} height={40} fetchPriority="high" decoding="async" />
            APOLLUN<span>.DEV</span>
          </Link>
          <Link className="legalBack" href="/">
            Voltar ao site <span aria-hidden="true">→</span>
          </Link>
        </div>
      </header>

      <section className="careHero">
        <div className="heroGrid" />
        <div className="heroGlow glowOne" />
        <div className="heroGlow glowTwo" />
        <div className="container careHeroInner">
          <span className="eyebrow">
            <i />
            Apollun Care · para psicólogos
          </span>
          <h1>
            Sua clínica organizada <span>em um só lugar.</span>
          </h1>
          <p>
            Agenda, clientes, projetos e financeiro em uma área privada e simples de usar —
            para você passar menos tempo administrando a rotina e mais tempo atendendo.
          </p>
          <div className="heroActions careHeroActions">
            <WhatsappCta source="apollun_care_page_hero" label="Conversar no WhatsApp" />
            <a className="button secondary" href="#como-funciona">
              Ver como funciona <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="badges">
            {["Agenda semana e mês", "Clientes", "Projetos e tarefas", "Financeiro", "Área privada"].map((item) => (
              <span key={item}>
                <Check size={13} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section careDemoSection" aria-label="Demonstração da agenda do Apollun Care">
        <div className="container careLayout">
          <div className="careCopy">
            <div className="sectionTitle">
              <span className="eyebrow">
                <i />
                A agenda
              </span>
              <h2>
                A semana inteira, <span>de relance.</span>
              </h2>
              <p>
                Toque nos dias para ver os atendimentos, os horários livres e o status de cada
                sessão. É assim que a sua semana aparece quando você entra — clara, sem ruído.
              </p>
            </div>
          </div>
          <figure className="careDemo">
            <CareAgenda />
            <figcaption>Agenda ilustrativa com dados fictícios.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section careFeaturesSection" id="funcionalidades">
        <div className="container">
          <div className="sectionTitle">
            <span className="eyebrow">
              <i />
              Funcionalidades
            </span>
            <h2>
              Tudo o que a rotina pede, <span>sem excesso.</span>
            </h2>
            <p>
              Nada de sistema complicado cheio de telas que você nunca abre. O Apollun Care
              reúne o essencial da prática clínica em uma experiência direta.
            </p>
          </div>
          <div className="careFeatureGrid">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article className="careFeatureCard" key={feature.title}>
                  <div className="serviceIcon">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section careStepsSection" id="como-funciona">
        <div className="container">
          <div className="sectionTitle">
            <span className="eyebrow">
              <i />
              Como funciona
            </span>
            <h2>
              Começar é <span>uma conversa.</span>
            </h2>
          </div>
          <ol className="careSteps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="stepNumber">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section faqSection careFaqSection" id="perguntas">
        <div className="container faqLayout">
          <div className="sectionTitle">
            <span className="eyebrow">
              <i />
              Perguntas frequentes
            </span>
            <h2>
              Antes de <span>conversarmos.</span>
            </h2>
          </div>
          <div className="faqList">
            {faq.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="finalCta careFinalCta">
        <div className="finalGrid" />
        <div className="finalOrb orbA" />
        <div className="finalOrb orbB" />
        <div className="container finalInner">
          <span className="eyebrow">
            <i />
            Apollun Care
          </span>
          <h2>
            Quer ver o Apollun Care <span>na sua rotina?</span>
          </h2>
          <p>
            Chame no WhatsApp, conte como você organiza seus atendimentos hoje e a gente mostra
            como ficaria com tudo em um só lugar.
          </p>
          <WhatsappCta source="apollun_care_page_final" label="Conversar no WhatsApp" className="button ctaButton" />
        </div>
      </section>

      <footer className="legalFooter">
        <div className="container">
          <span>© {new Date().getFullYear()} Apollun.Dev</span>
          <div>
            <Link href="/politica-de-privacidade">Política de Privacidade</Link>
            <Link href="/termos-de-uso">Termos de Uso</Link>
          </div>
          <Link href="/">Página inicial</Link>
        </div>
      </footer>
    </main>
  );
}
