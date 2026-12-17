import type { Metadata } from "next";
import "./lume.css";

export const metadata: Metadata = {
  title: "LUME · Bíblia Digital — A Palavra que ilumina o seu dia",
  description:
    "Versículo e devocional todos os dias, Bíblia completa offline, áudio dos capítulos e planos de leitura — simples, perto de você.",
  alternates: { canonical: "/lume" },
  openGraph: {
    title: "LUME · Bíblia Digital — A Palavra que ilumina o seu dia",
    description:
      "Versículo e devocional todos os dias, Bíblia completa offline e áudio dos capítulos — simples, perto de você.",
    type: "website",
    locale: "pt_BR",
    url: "https://apollundev.com/lume",
    images: [{ url: "/lume/capa-dia-01.webp", width: 600, height: 1067, alt: "LUME · Bíblia Digital" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "LUME · Bíblia Digital — A Palavra que ilumina o seu dia",
    description:
      "Versículo e devocional todos os dias, Bíblia completa offline, áudio dos capítulos e planos de leitura.",
    images: ["/lume/capa-dia-01.webp"],
  },
};

export default function LumePage() {
  return (
    <div className="lume">
      <header className="lume-wrap lume-header">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="lume-logo-foto" src="/lume/foto-perfil.webp" alt="LUME · Bíblia Digital" width={74} height={74} />
        <div className="lume-logo">LUME</div>
        <div className="lume-logo-sub">BÍBLIA DIGITAL</div>
        <div className="lume-regua" />
        <nav className="lume-nav" aria-label="Seções">
          <a href="#devocional">Devocional</a>
          <a href="#biblia">Bíblia</a>
          <a href="#audio">Áudio</a>
          <a href="#planos">Planos</a>
          <a href="#luca">Todo dia às 6h</a>
        </nav>
      </header>
      <main className="lume-wrap">
        <div className="lume-hero">
          <h1>A Palavra que ilumina o seu dia.</h1>
          <p>Versículo e devocional todos os dias, Bíblia completa offline e áudio dos capítulos — simples, perto de você.</p>
          <a className="lume-cta" href="https://lume.apollundev.com/">Abrir o app</a>
          <span className="lume-cta-endereco">lume.apollundev.com</span>
        </div>

        <div className="lume-versiculo">
          <div className="lume-ponto" />
          <blockquote>“Lâmpada para os meus pés é a tua palavra, e luz para o meu caminho.”</blockquote>
          <cite>SALMO 119:105</cite>
        </div>

        <section id="devocional" className="lume-section">
          <div className="lume-kicker">Devocional</div>
          <h2>30 dias, uma luz por manhã</h2>
          <p className="lume-intro">
            Uma jornada devocional de 30 dias, nascida do livro da Bianca, <em>LUME — A Palavra que ilumina o dia</em>: leitura, reflexão e oração para começar o dia com a Palavra.
          </p>
          <div className="lume-cards">
            <article className="lume-card">
              <div className="lume-ponto" />
              <h3>Uma jornada em 4 partes</h3>
              <p>Luz que orienta, luz que renova, luz que cresce e luz que brilha — um caminho de 30 dias, no seu ritmo.</p>
            </article>
            <article className="lume-card">
              <div className="lume-ponto" />
              <h3>Do seu jeito</h3>
              <p>Marque os dias concluídos, anote o que Deus falou com você e continue de onde parou.</p>
            </article>
          </div>
        </section>

        <section id="biblia" className="lume-section">
          <div className="lume-kicker">Bíblia completa</div>
          <h2>66 livros, funciona offline</h2>
          <p className="lume-intro">
            A Bíblia completa em português, para ler onde você estiver — depois de abrir uma vez com internet, ela continua com você mesmo sem conexão.
          </p>
          <div className="lume-cards lume-cards-quatro">
            <article className="lume-card">
              <div className="lume-ponto" />
              <h3>Leitura simples</h3>
              <p>Busque livros e capítulos e retome a leitura de onde parou.</p>
            </article>
            <article className="lume-card">
              <div className="lume-ponto" />
              <h3>Favoritos</h3>
              <p>Marque os versículos que falaram com você e encontre todos num só lugar.</p>
            </article>
            <article className="lume-card">
              <div className="lume-ponto" />
              <h3>Suas anotações</h3>
              <p>Escreva suas notas e faça backup delas quando quiser.</p>
            </article>
            <article className="lume-card">
              <div className="lume-ponto" />
              <h3>Compartilhe</h3>
              <p>Envie um versículo como imagem para quem precisa ouvir essa palavra hoje.</p>
            </article>
          </div>
        </section>

        <section id="audio" className="lume-section">
          <div className="lume-kicker">Áudio</div>
          <h2>Ouça capítulo por capítulo</h2>
          <p className="lume-intro">Para os dias em que ler não dá: ouça o capítulo inteiro, acompanhando versículo por versículo na tela.</p>
        </section>

        <section id="planos" className="lume-section">
          <div className="lume-kicker">Planos de leitura</div>
          <h2>Um caminho para cada estação</h2>
          <p className="lume-intro">
            Planos para criar o hábito sem peso — incluindo os 30 dias com o devocional, o Novo Testamento em 90 dias e Salmos e Provérbios no mês.
          </p>
        </section>

        <section id="luca" className="lume-section">
          <div className="lume-kicker">Todo dia às 6h</div>
          <h2>Uma palavra nova a cada manhã</h2>
          <p className="lume-intro">
            Todos os dias às 6h, um devocional curto com o Luca, o amigo da Palavra — para você acordar com uma luz para o dia.
          </p>
          <div className="lume-destaque">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/lume/luca.webp" alt="Luca, o amigo da Palavra, personagem do LUME" width={600} height={853} loading="lazy" />
            <div>
              <h3>Prazer, eu sou o Luca</h3>
              <p>O amigo da Palavra que te acompanha nas manhãs: um versículo, uma reflexão breve e uma oração para começar o dia.</p>
              <ul>
                <li>Devocional novo todos os dias, às 6h</li>
                <li>Vídeos curtos, feitos para compartilhar</li>
                <li>Sem pressa e sem barulho — só a Palavra</li>
              </ul>
              <div className="lume-redes">
                <a href="https://www.instagram.com/lumebibliadigital/">Instagram</a>
                <a href="https://www.facebook.com/lumebibliadigital/">Facebook</a>
                <a href="https://www.tiktok.com/@lumebibliadigital">TikTok</a>
              </div>
              <p className="lume-arroba">@lumebibliadigital nas três redes</p>
            </div>
          </div>
          <div className="lume-destaque">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/lume/capa-dia-01.webp" alt="Capa do primeiro devocional do LUME — Salmos 119:105" width={600} height={1067} loading="lazy" />
            <div>
              <h3>Comece pelo primeiro passo</h3>
              <p>Você não precisa enxergar o caminho inteiro. Deus ilumina o próximo passo — foi assim que o LUME começou, com o Salmo 119:105.</p>
              <a className="lume-botao-claro" href="https://lume.apollundev.com/">Abrir o app e ler hoje</a>
            </div>
          </div>
        </section>

        <div className="lume-fechamento">
          <p>Um projeto que nasceu no coração — e agora leva a Palavra, de forma digital e simples, todos os dias.</p>
          <div className="lume-assinatura">HENRIQUE &amp; BIANCA</div>
        </div>

        <div className="lume-cta-final">
          <p>Até amanhã, com uma nova luz.</p>
          <a className="lume-cta" href="https://lume.apollundev.com/">Abrir o app</a>
          <span className="lume-cta-endereco">lume.apollundev.com</span>
        </div>
      </main>
      <footer className="lume-footer">
        LUME · Bíblia Digital — @lumebibliadigital
        <br />
        feito pela <a href="https://apollundev.com/">Apollun.Dev</a>
      </footer>
    </div>
  );
}
