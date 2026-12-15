/**
 * Marketing intent only. These events contain no form values or link URLs.
 * They do not prove a WhatsApp message was sent or a lead was captured.
 * The GTM container controls collection and analytics consent.
 */
type IntentEvent =
  | "whatsapp_click"
  | "contact_whatsapp_intent"
  | "diagnosis_whatsapp_intent"
  | "ebook_whatsapp_intent";

type Surface = "floating_button" | "link" | "contact_form" | "diagnosis_form" | "ebook_form";

export function trackMarketingIntent(event: IntentEvent, surface: Surface) {
  if (typeof window === "undefined") return;
  try {
    const w = window as Window & { dataLayer?: unknown[] };
    const market = window.location.pathname.split("/")[1];
    // Do not store or send arbitrary URL parameters, form data, or telephone numbers.
    const page_market = market === "mx" || market === "ar" || market === "es" ? market : "global";
    (w.dataLayer ??= []).push({
      event,
      page_market,
      contact_method: "whatsapp",
      contact_surface: surface,
    });
  } catch {
    // Analytics must not interfere with contact/navigation.
  }
}

export function initMarketingLinkTracking() {
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("a[href]");
    if (!(link instanceof HTMLAnchorElement)) return;
    try {
      const url = new URL(link.href);
      if (url.protocol !== "https:") return;
      if (!["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)) return;
      trackMarketingIntent(
        "whatsapp_click",
        link.classList.contains("whatsapp-float") ? "floating_button" : "link",
      );
    } catch {
      // Ignore malformed URLs.
    }
  }, { capture: true });
}
