"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import {
  availableAssets, logoOptions, paletteOptions, projectDeadlines, projectGoals,
  projectOptions, projectStages, themeOptions, visualStyles,
} from "./data";
import { trackConversion, whatsappNumber } from "./tracking";

export function QuickBriefingCard({ onOpenFull }: { onOpenFull: () => void }) {
  const ready = useRef(false);
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [projects, setProjects] = useState<string[]>([]);
  const [goal, setGoal] = useState("");
  const toggleProject = (item: string) => setProjects((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item]);
  const canContinue = step === 0 ? Boolean(name.trim() && business.trim()) : step === 1 ? projects.length > 0 : Boolean(goal);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem("apollun-quick-briefing") || "null");
        if (saved) { setStep(saved.step || 0); setName(saved.name || ""); setBusiness(saved.business || ""); setProjects(saved.projects || []); setGoal(saved.goal || ""); }
      } catch { /* Ignore invalid local drafts. */ }
      ready.current = true;
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    localStorage.setItem("apollun-quick-briefing", JSON.stringify({ step, name, business, projects, goal }));
  }, [step, name, business, projects, goal]);

  const submit = () => {
    const message = `Olá! Vim pelo site da Apollun.Dev e gostaria de solicitar um orçamento.\n\n*CONTATO*\nNome: ${name.trim()}\nEmpresa e segmento: ${business.trim()}\n\n*PROJETO*\nTipo: ${projects.join(", ")}\nObjetivo: ${goal}`;
    trackConversion("briefing_submitted", { mode: "quick", project_count: projects.length });
    localStorage.removeItem("apollun-quick-briefing");
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div className="quickBriefingCard" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .18, ease: [0.22, 1, 0.36, 1] }}>
      <div className="quickBriefingHead"><div><span>Orçamento rápido</span><h2>Conte sobre o seu projeto</h2></div><small>Etapa {step + 1} de 3 · cerca de 1 minuto</small></div>
      <div className="quickProgress"><span style={{ width: `${((step + 1) / 3) * 100}%` }} /></div>
      <form onSubmit={(event) => { event.preventDefault(); if (step < 2) setStep(step + 1); else submit(); }}>
        {step === 0 && <fieldset className="quickFields"><legend>Quem está pedindo?</legend><label>Seu nome<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Como podemos chamar você?" /></label><label>Empresa e segmento<input value={business} onChange={(event) => setBusiness(event.target.value)} placeholder="Ex.: Clínica Sorriso, odontologia" /></label></fieldset>}
        {step === 1 && <fieldset className="quickChoices"><legend>O que você quer criar?</legend><p>Você pode selecionar mais de uma opção.</p><div>{projectOptions.slice(0, 5).map((item) => <button type="button" key={item} className={projects.includes(item) ? "selected" : ""} onClick={() => toggleProject(item)} aria-pressed={projects.includes(item)}><span>{projects.includes(item) && <Check size={14} />}</span>{item}</button>)}</div></fieldset>}
        {step === 2 && <fieldset className="quickChoices"><legend>Qual é o principal objetivo?</legend><div>{projectGoals.slice(0, 4).map((item) => <button type="button" key={item} className={goal === item ? "selected" : ""} onClick={() => setGoal(item)} aria-pressed={goal === item}><span>{goal === item && <Check size={14} />}</span>{item}</button>)}</div></fieldset>}
        <div className="quickFooter"><button type="button" className="quickBack" onClick={() => step === 0 ? onOpenFull() : setStep(step - 1)}>{step === 0 ? "Prefiro detalhar" : "Voltar"}</button><button type="submit" className="quickNext" disabled={!canContinue}>{step === 2 ? "Enviar pelo WhatsApp" : "Continuar"}<ArrowRight size={16} /></button></div>
      </form>
    </motion.div>
  );
}

export function BriefingModal({ onClose }: { onClose: () => void }) {
  const modalRef = useRef<HTMLDivElement>(null);
  const ready = useRef(false);
  const [mode, setMode] = useState<"quick" | "full">("quick");
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [segment, setSegment] = useState("");
  const [onlinePresence, setOnlinePresence] = useState("");
  const [projects, setProjects] = useState<string[]>([]);
  const [goal, setGoal] = useState("");
  const [logoStatus, setLogoStatus] = useState("");
  const [paletteStatus, setPaletteStatus] = useState("");
  const [paletteDetails, setPaletteDetails] = useState("");
  const [styles, setStyles] = useState<string[]>([]);
  const [visualTheme, setVisualTheme] = useState("");
  const [stage, setStage] = useState("");
  const [assets, setAssets] = useState<string[]>([]);
  const [currentUrl, setCurrentUrl] = useState("");
  const [references, setReferences] = useState("");
  const [deadline, setDeadline] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => modalRef.current?.querySelector<HTMLElement>("input, button")?.focus(), 0);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !modalRef.current) return;
      const focusable = Array.from(modalRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'));
      if (!focusable.length) return;
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => { window.clearTimeout(focusTimer); document.body.style.overflow = previousOverflow; window.removeEventListener("keydown", onKeyDown); };
  }, [onClose]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem("apollun-full-briefing") || "null");
        if (saved) {
          setMode(saved.mode === "full" ? "full" : "quick"); setStep(saved.step || 0); setName(saved.name || ""); setBusiness(saved.business || ""); setSegment(saved.segment || ""); setOnlinePresence(saved.onlinePresence || ""); setProjects(saved.projects || []); setGoal(saved.goal || ""); setLogoStatus(saved.logoStatus || ""); setPaletteStatus(saved.paletteStatus || ""); setPaletteDetails(saved.paletteDetails || ""); setStyles(saved.styles || []); setVisualTheme(saved.visualTheme || ""); setStage(saved.stage || ""); setAssets(saved.assets || []); setCurrentUrl(saved.currentUrl || ""); setReferences(saved.references || ""); setDeadline(saved.deadline || ""); setDetails(saved.details || "");
        }
      } catch { /* Ignore invalid local drafts. */ }
      ready.current = true;
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    localStorage.setItem("apollun-full-briefing", JSON.stringify({ mode, step, name, business, segment, onlinePresence, projects, goal, logoStatus, paletteStatus, paletteDetails, styles, visualTheme, stage, assets, currentUrl, references, deadline, details }));
  }, [mode, step, name, business, segment, onlinePresence, projects, goal, logoStatus, paletteStatus, paletteDetails, styles, visualTheme, stage, assets, currentUrl, references, deadline, details]);

  const toggleItem = (item: string, values: string[], setter: (items: string[]) => void) => setter(values.includes(item) ? values.filter((value) => value !== item) : [...values, item]);
  const lastStep = mode === "quick" ? 2 : 6;
  const canContinue = step === 0 ? Boolean(name.trim() && business.trim() && segment.trim()) : step === 1 ? projects.length > 0 : step === 2 ? Boolean(goal) : step === 3 ? Boolean(logoStatus && paletteStatus) : step === 4 ? Boolean(styles.length && visualTheme) : step === 5 ? Boolean(stage) : Boolean(deadline);
  const needsCurrentUrl = projects.includes("Reformulação de site") || stage === "Já tenho um site e quero reformular";

  const sendQuickBriefing = () => {
    const message = `Olá! Vim pelo site da Apollun.Dev e gostaria de solicitar um orçamento.\n\n*CONTATO*\nNome: ${name.trim()}\nEmpresa: ${business.trim()}\nSegmento: ${segment.trim()}\n\n*PROJETO*\nTipo: ${projects.join(", ")}\nObjetivo: ${goal}\n\nPreenchi o briefing rápido e posso explicar os demais detalhes durante a conversa.`;
    const destination = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "https://wa.me/";
    trackConversion("briefing_submitted", { mode: "modal_quick", project_count: projects.length });
    localStorage.removeItem("apollun-full-briefing");
    window.open(`${destination}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const sendBriefing = () => {
    const assetLines = availableAssets.map((item) => `${assets.includes(item) ? "✓" : "✗"} ${item}`).join("\n");
    const message = `Olá! Vim pelo site da Apollun.Dev e gostaria de solicitar um orçamento.\n\n*CONTATO*\nNome: ${name.trim()}\nEmpresa: ${business.trim()}\nSegmento: ${segment.trim()}\nPresença atual: ${onlinePresence.trim() || "Não informado"}\n\n*PROJETO*\nTipo: ${projects.join(", ")}\nObjetivo: ${goal}\nMomento atual: ${stage}\nPrazo: ${deadline}\n${needsCurrentUrl ? `Site atual: ${currentUrl.trim() || "Não informado"}\n` : ""}\n*IDENTIDADE VISUAL*\nLogotipo: ${logoStatus}\nPaleta: ${paletteStatus}\nCores informadas: ${paletteDetails.trim() || "Não informado"}\nEstilo: ${styles.join(", ")}\nTema: ${visualTheme}\nReferências: ${references.trim() || "Não informado"}\n\n*MATERIAIS DISPONÍVEIS*\n${assetLines}\n\n*DETALHES*\n${details.trim() || "Prefiro explicar durante a conversa."}`;
    const destination = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "https://wa.me/";
    trackConversion("briefing_submitted", { mode: "full", project_count: projects.length });
    localStorage.removeItem("apollun-full-briefing");
    window.open(`${destination}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <motion.div className="briefingOverlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <motion.div ref={modalRef} className="briefingModal" role="dialog" aria-modal="true" aria-labelledby="briefing-title" initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .35, ease: [0.22, 1, 0.36, 1] }}>
        <div className="briefingHeader">
          <div><span>{mode === "quick" ? "Orçamento rápido" : "Briefing Apollun.Dev"}</span><strong id="briefing-title">{mode === "quick" ? "Conte o essencial em cerca de 1 minuto." : "Conte-nos sobre seu projeto."}</strong></div>
          <button type="button" onClick={onClose} aria-label="Fechar briefing"><X size={19} /></button>
        </div>
        <div className="briefingProgress"><span style={{ width: `${((step + 1) / (lastStep + 1)) * 100}%` }} /></div>
        <form onSubmit={(event) => { event.preventDefault(); if (step < lastStep) setStep(step + 1); else if (mode === "quick") sendQuickBriefing(); else sendBriefing(); }}>
          <div className="briefingStepMeta"><span>Etapa {step + 1} de {lastStep + 1}</span><small>{mode === "quick" ? "Cerca de 1 minuto" : "Cerca de 4 minutos"}</small><button type="button" className="briefingModeSwitch" onClick={() => { setMode(mode === "quick" ? "full" : "quick"); setStep(0); }}>{mode === "quick" ? "Prefiro o briefing completo" : "Usar versão rápida"}</button></div>

          {step === 0 && <fieldset className="briefingFields"><legend>Primeiro, queremos conhecer você.</legend><p>Essas informações ajudam a entender o contexto do projeto.</p><label>Nome<input autoFocus value={name} onChange={(event) => setName(event.target.value)} placeholder="Como podemos chamar você?" /></label><label>Empresa ou negócio<input value={business} onChange={(event) => setBusiness(event.target.value)} placeholder="Nome da sua empresa" /></label><label>Segmento<input value={segment} onChange={(event) => setSegment(event.target.value)} placeholder="Ex.: clínica, advocacia, consultoria" /></label><label className="briefingFullField">Instagram ou site atual <small>Opcional</small><input value={onlinePresence} onChange={(event) => setOnlinePresence(event.target.value)} placeholder="@suaempresa ou https://..." /></label></fieldset>}

          {step === 1 && <fieldset className="briefingChoices"><legend>O que você deseja criar?</legend><p>Você pode selecionar mais de uma opção.</p><div>{projectOptions.map((item) => <button type="button" key={item} className={projects.includes(item) ? "selected" : ""} onClick={() => toggleItem(item, projects, setProjects)} aria-pressed={projects.includes(item)}><span>{projects.includes(item) && <Check size={15} />}</span>{item}</button>)}</div></fieldset>}

          {step === 2 && <fieldset className="briefingChoices"><legend>Qual é o principal objetivo?</legend><p>Assim podemos pensar no site como uma ferramenta para o seu negócio.</p><div>{projectGoals.map((item) => <button type="button" key={item} className={goal === item ? "selected" : ""} onClick={() => setGoal(item)} aria-pressed={goal === item}><span>{goal === item && <Check size={15} />}</span>{item}</button>)}</div></fieldset>}

          {mode === "full" && step === 3 && <fieldset className="briefingChoices briefingIdentity"><legend>Como está a identidade da marca?</legend><p>Não precisa dominar design. Escolha as opções que mais se aproximam da sua realidade.</p><span className="briefingGroupLabel">Logotipo</span><div className="briefingOptionGrid">{logoOptions.map((item) => <button type="button" key={item} className={logoStatus === item ? "selected" : ""} onClick={() => setLogoStatus(item)} aria-pressed={logoStatus === item}><span>{logoStatus === item && <Check size={15} />}</span>{item}</button>)}</div><span className="briefingGroupLabel">Paleta de cores</span><div className="briefingOptionGrid">{paletteOptions.map((item) => <button type="button" key={item} className={paletteStatus === item ? "selected" : ""} onClick={() => setPaletteStatus(item)} aria-pressed={paletteStatus === item}><span>{paletteStatus === item && <Check size={15} />}</span>{item}</button>)}</div>{(paletteStatus === "Já tenho as cores da marca" || paletteStatus === "Tenho algumas cores em mente") && <label className="briefingInlineField">Quais cores?<input value={paletteDetails} onChange={(event) => setPaletteDetails(event.target.value)} placeholder="Ex.: azul-marinho, branco e dourado ou #050816" /></label>}</fieldset>}

          {mode === "full" && step === 4 && <fieldset className="briefingChoices briefingIdentity"><legend>Qual visual combina com sua empresa?</legend><p>Selecione até três estilos e escolha a aparência geral.</p><span className="briefingGroupLabel">Estilo desejado</span><div className="briefingOptionGrid">{visualStyles.map((item) => <button type="button" key={item} className={styles.includes(item) ? "selected" : ""} disabled={!styles.includes(item) && styles.length >= 3} onClick={() => toggleItem(item, styles, setStyles)} aria-pressed={styles.includes(item)}><span>{styles.includes(item) && <Check size={15} />}</span>{item}</button>)}</div><span className="briefingGroupLabel">Preferência de tema</span><div className="briefingOptionGrid">{themeOptions.map((item) => <button type="button" key={item} className={visualTheme === item ? "selected" : ""} onClick={() => setVisualTheme(item)} aria-pressed={visualTheme === item}><span>{visualTheme === item && <Check size={15} />}</span>{item}</button>)}</div></fieldset>}

          {mode === "full" && step === 5 && <fieldset className="briefingChoices briefingIdentity"><legend>Em qual etapa o projeto está?</legend><p>Adaptamos o processo ao que você já possui.</p><div>{projectStages.map((item) => <button type="button" key={item} className={stage === item ? "selected" : ""} onClick={() => setStage(item)} aria-pressed={stage === item}><span>{stage === item && <Check size={15} />}</span>{item}</button>)}</div>{needsCurrentUrl && <label className="briefingInlineField">Endereço do site atual <small>Opcional</small><input value={currentUrl} onChange={(event) => setCurrentUrl(event.target.value)} placeholder="https://seusite.com.br" /></label>}<span className="briefingGroupLabel">Materiais disponíveis <small>Opcional</small></span><div className="assetGrid">{availableAssets.map((item) => <button type="button" key={item} className={assets.includes(item) ? "selected" : ""} onClick={() => toggleItem(item, assets, setAssets)} aria-pressed={assets.includes(item)}><span>{assets.includes(item) && <Check size={13} />}</span>{item}</button>)}</div></fieldset>}

          {mode === "full" && step === 6 && <fieldset className="briefingDetails"><legend>Últimos detalhes.</legend><p>Estamos quase lá. Conte o essencial e revise o resumo do seu projeto.</p><span className="briefingGroupLabel">Quando gostaria de lançar?</span><div className="briefingDeadlineGrid">{projectDeadlines.map((item) => <button type="button" key={item} className={deadline === item ? "selected" : ""} onClick={() => setDeadline(item)} aria-pressed={deadline === item}><span>{deadline === item && <Check size={13} />}</span>{item}</button>)}</div><label>Sites ou marcas de referência <small>Opcional</small><input value={references} onChange={(event) => setReferences(event.target.value)} placeholder="Cole links ou escreva os nomes das referências" /></label><label>Sobre sua empresa e o projeto <small>Opcional</small><textarea value={details} onChange={(event) => setDetails(event.target.value)} placeholder="Conte o que deseja construir e qualquer informação importante..." rows={3} /></label><div className="briefingSummary"><span>Resumo do briefing</span><div><p><small>Projeto</small><strong>{projects.join(", ")}</strong></p><p><small>Objetivo</small><strong>{goal}</strong></p><p><small>Direção visual</small><strong>{styles.join(", ")}</strong></p><p><small>Prazo</small><strong>{deadline || "Selecione uma opção"}</strong></p></div></div></fieldset>}

          <div className="briefingFooter"><button type="button" className="briefingBack" onClick={() => step === 0 ? onClose() : setStep(step - 1)}>{step === 0 ? "Agora não" : "Voltar"}</button><button type="submit" className="briefingNext" disabled={!canContinue}>{step === lastStep ? "Enviar pelo WhatsApp" : "Continuar"}<ArrowRight size={16} /></button></div>
        </form>
      </motion.div>
    </motion.div>
  );
}
