// Ícone da marca nas duas versões da paleta: marinho/azul no tema claro,
// creme/azul no dark. O CSS (globals.css) mostra uma e esconde a outra
// conforme html[data-theme]. Os WebP 96 são gerados no build a partir dos
// PNGs versionados em public/ (scripts/gerar-imagens-webp.mjs).
export function BrandIcon({ priority = false }: { priority?: boolean }) {
  const loading = priority
    ? { fetchPriority: "high" as const }
    : { loading: "lazy" as const };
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
