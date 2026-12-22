export const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/service-foundry/30min?primary_color=3867c8';

/** Opens the Calendly popup. Returns false when the widget script hasn't loaded, so callers can fall back to the link. */
type CalendlyWindow = Window & { Calendly?: { initPopupWidget: (opts: { url: string }) => void } };

export function openCalendly(): boolean {
  const calendly = typeof window !== 'undefined' ? (window as CalendlyWindow).Calendly : undefined;
  if (calendly) {
    calendly.initPopupWidget({ url: CALENDLY_URL });
    return true;
  }
  return false;
}
