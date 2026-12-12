import {
  BellRing, Blocks, CalendarDays, Gauge, Globe2, RefreshCw, Search, Sparkles, Users,
} from "lucide-react";

// "Apollun Care" aponta para a página do produto (/apollun-care); a seção
// #apollun-care continua existindo na homepage para links diretos antigos.
export const navItems = [
  ["Projetos", "#portfolio"], ["Serviços", "#servicos"],
  ["Apollun Care", "/apollun-care"], ["Processo", "#processo"],
  ["Planos", "#planos"], ["FAQ", "#faq"],
];

export const services = [
  { icon: Globe2, title: "Desenvolvimento Web", text: "Sites rápidos, responsivos e preparados para crescer com seu negócio." },
  { icon: Gauge, title: "Landing Pages", text: "Páginas estratégicas desenhadas para transformar tráfego em oportunidades." },
  { icon: Sparkles, title: "UX/UI Design", text: "Interfaces intuitivas, elegantes e alinhadas à identidade da sua marca." },
  { icon: Search, title: "SEO", text: "Estrutura técnica e conteúdo pensados para aumentar sua visibilidade orgânica." },
  { icon: Blocks, title: "Sistemas Web", text: "Plataformas sob medida para automatizar processos e dar escala à operação." },
  { icon: RefreshCw, title: "Reformulação de Sites", text: "Modernizamos sites antigos para melhorar design, performance, experiência e resultados." },
];

export const steps = [
  ["01", "Briefing", "Objetivos, público e contexto do negócio."],
  ["02", "Planejamento", "Arquitetura, conteúdo e direção estratégica."],
  ["03", "UX", "Jornadas claras e navegação sem atritos."],
  ["04", "UI", "Interface premium e identidade visual consistente."],
  ["05", "Desenvolvimento", "Código preciso, rápido e escalável."],
  ["06", "Testes", "Qualidade em dispositivos, navegadores e cenários."],
  ["07", "Publicação", "Lançamento acompanhado e configuração final."],
  ["08", "Suporte", "Evolução contínua depois que o site entra no ar."],
];

export const plans = [
  {
    code: "01",
    name: "Presença",
    eyebrow: "Para começar com direção",
    description: "Uma página estratégica para apresentar sua oferta e transformar visitas em contatos.",
    ideal: "Profissionais e negócios em lançamento",
    items: ["Landing page personalizada", "Estrutura focada em conversão", "Design responsivo", "SEO essencial", "WhatsApp ou formulário integrado"],
    cta: "Quero lançar meu site",
    featured: false,
  },
  {
    code: "02",
    name: "Autoridade",
    eyebrow: "Para crescer com confiança",
    description: "Um site institucional completo para posicionar sua marca e gerar oportunidades.",
    ideal: "Empresas e profissionais estabelecidos",
    items: ["Site institucional sob medida", "UX/UI alinhado à sua marca", "SEO técnico e Analytics", "Páginas estratégicas de serviço", "Suporte pós-lançamento"],
    cta: "Quero fortalecer minha marca",
    featured: true,
  },
  {
    code: "03",
    name: "Evolução",
    eyebrow: "Para projetos mais complexos",
    description: "Uma solução digital planejada para modernizar, integrar e ampliar sua operação.",
    ideal: "Reformulações, integrações e sistemas",
    items: ["Diagnóstico e estratégia digital", "Reformulação completa de site", "Integrações personalizadas", "Sistema web sob medida", "Evolução e suporte prioritário"],
    cta: "Quero discutir meu projeto",
    featured: false,
  },
  {
    code: "04",
    name: "Essência",
    eyebrow: "Da identidade à presença digital",
    description: "Um plano para construir uma base sólida, coerente e profissional para a marca, da identidade visual à presença na internet.",
    ideal: "Marcas novas ou em fase de reposicionamento",
    items: ["Identidade visual completa", "Logotipo e sistema de marca", "Paleta de cores e tipografia", "Site personalizado", "Experiência digital coerente"],
    cta: "Solicitar este plano",
    featured: false,
  },
];

export const faq = [
  ["Quanto tempo leva para criar um site?", "O prazo depende do escopo. Uma landing page costuma levar de 2 a 4 semanas; sites e sistemas maiores recebem um cronograma próprio após o briefing."],
  ["O projeto é realmente personalizado?", "Sim. Estratégia, estrutura, interface e desenvolvimento são definidos para o contexto da sua empresa. Não trabalhamos com soluções genéricas."],
  ["Meu site será otimizado para celular?", "Sim. Cada tela é planejada e testada para desktop, notebook, tablet e celular, com foco em velocidade e facilidade de uso."],
  ["Vocês cuidam de SEO e performance?", "Sim. Construímos uma base técnica sólida, com semântica, velocidade, indexação e boas práticas consideradas desde o início."],
  ["A Apollun oferece suporte depois da entrega?", "Sim. Podemos acompanhar o projeto após o lançamento com manutenção, melhorias e novas funcionalidades conforme sua operação evolui."],
];

export const projectOptions = ["Landing page", "Site institucional", "Reformulação de site", "Sistema web", "UX/UI Design", "Ainda não tenho certeza"];
export const projectGoals = ["Gerar mais contatos e orçamentos", "Apresentar melhor a empresa", "Fortalecer a autoridade da marca", "Divulgar um produto ou serviço", "Modernizar um site existente", "Automatizar um processo"];
export const projectStages = ["Tenho apenas a ideia", "Já tenho textos e identidade visual", "Já tenho um site e quero reformular", "O projeto já está bem definido", "Preciso de orientação completa"];
export const logoOptions = ["Tenho o arquivo original", "Tenho apenas uma imagem", "Quero modernizar meu logotipo", "Ainda não tenho logotipo"];
export const paletteOptions = ["Já tenho as cores da marca", "Tenho algumas cores em mente", "Ainda não tenho uma paleta", "Quero uma proposta da Apollun.Dev"];
export const visualStyles = ["Moderno", "Minimalista", "Sofisticado", "Tecnológico", "Corporativo", "Elegante", "Criativo", "Acolhedor"];
export const themeOptions = ["Predominantemente claro", "Predominantemente escuro", "Mistura entre claro e escuro", "Quero uma recomendação"];
export const projectDeadlines = ["Assim que possível", "Em até 30 dias", "Entre 30 e 60 dias", "Ainda não tenho prazo"];
export const availableAssets = ["Domínio", "Hospedagem", "Identidade visual", "Textos", "Fotografias", "Vídeos", "Depoimentos de clientes"];

export const SHOW_TESTIMONIALS = false;

export const careBenefits = [
  { icon: CalendarDays, title: "Agenda inteligente", text: "Veja os atendimentos da semana com clareza, sem planilhas ou anotações espalhadas." },
  { icon: Users, title: "Gestão de pacientes", text: "Informações da rotina clínica organizadas em um só lugar, pensadas para profissionais de psicologia." },
  { icon: BellRing, title: "Lembretes", text: "Avisos que ajudam você e seus pacientes a não perderem o horário." },
];

export const quoteCards = [
  ["Clareza em cada decisão", "A estratégia vem antes da estética. Cada escolha existe para orientar o visitante e fortalecer a marca."],
  ["Qualidade que aparece", "Do primeiro contato ao último detalhe da interface, a experiência transmite cuidado, domínio e confiança."],
  ["Tecnologia que acompanha", "Criamos bases sólidas para que o produto continue rápido, seguro e pronto para evoluir."],
];
