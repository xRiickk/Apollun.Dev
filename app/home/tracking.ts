export const whatsappNumber = "5511940312713";

export function trackConversion(event: string, details: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const payload = { event: `apollun_${event}`, ...details };
  const trackedWindow = window as Window & { dataLayer?: Array<Record<string, string | number>> };
  trackedWindow.dataLayer = trackedWindow.dataLayer || [];
  trackedWindow.dataLayer.push(payload);
  window.dispatchEvent(new CustomEvent("apollun:conversion", { detail: payload }));
}
