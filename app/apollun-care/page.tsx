import type { Metadata } from "next";
import { CarePage } from "./CarePage";

export const metadata: Metadata = {
  title: "Apollun Care — Agenda e gestão para psicólogos | Apollun.Dev",
  description:
    "Agenda semana e mês, clientes, projetos, tarefas e financeiro em uma área privada, criada para a rotina de profissionais de psicologia.",
  alternates: { canonical: "/apollun-care" },
  openGraph: {
    title: "Apollun Care — Agenda e gestão para psicólogos",
    description:
      "Organize atendimentos, clientes, projetos e financeiro em um só lugar, com acesso privado pelo navegador.",
    type: "website",
    locale: "pt_BR",
    url: "https://apollundev.com/apollun-care",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Apollun Care — Apollun.Dev" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apollun Care — Agenda e gestão para psicólogos",
    description:
      "Agenda, clientes, projetos e financeiro em uma área privada para profissionais de psicologia.",
    images: ["/og.png"],
  },
};

export default function ApollunCarePage() {
  return <CarePage />;
}
