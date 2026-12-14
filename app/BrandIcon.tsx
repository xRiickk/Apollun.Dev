// Ícone da marca nas duas versões da paleta: marinho/azul no tema claro,
// creme/azul no dark. O CSS (globals.css) mostra uma e esconde a outra
// conforme html[data-theme]. variant="onDark" força a versão creme em
// superfícies sempre escuras (rodapé), independente do tema. Os WebP 96 são gerados no build a partir dos
// PNGs versionados em public/ (scripts/gerar-imagens-webp.mjs).
export function BrandIcon({ priority = false, variant = "theme" }: { priority?: boolean; variant?: "theme" | "onDark" }) {
  const loading = priority
    ? { fetchPriority: "high" as const }
    : { loading: "lazy" as const };
  if (variant === "onDark") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className="brandIcon"
        src="/apollun-icon-dark-96.webp"
        alt=""
        width={40}
        height={40}
        decoding="async"
        {...loading}
      />
    );
  }
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="brandIcon brandIconLight"
        src="/apollun-icon-96.webp"
        alt=""
        width={40}
        height={40}
        decoding="async"
        {...loading}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="brandIcon brandIconDark"
        src="/apollun-icon-dark-96.webp"
        alt=""
        width={40}
        height={40}
        decoding="async"
        {...loading}
      />
    </>
  );
}
