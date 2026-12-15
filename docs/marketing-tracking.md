# Pixvo marketing tracking — 2026-12-15

## Instrumentation (this branch)
The site has GTM disabled in src/config/config.json (placeholder container). Do not enable a guessed ID. The dataLayer is prepared without transmitting data by itself. Existing contact flows remain unchanged.

| Custom event | When | Classification |
| --- | --- | --- |
| whatsapp_click | Click on a WhatsApp link, including floating CTA | Microconversion |
| contact_whatsapp_intent | Contact form valid, about to redirect to WhatsApp | Microconversion |
| diagnosis_whatsapp_intent | All three diagnostic steps valid, honeypot empty, about to redirect | High-intent microconversion |
| ebook_whatsapp_intent | Guide form valid, about to redirect to WhatsApp | Microconversion |

Properties: page_market (mx/ar/es/global), contact_method, contact_surface. No names, emails, phone numbers, company names, messages, budget values, complete link URLs or query strings.

A WhatsApp redirect is not a message sent, a confirmed lead, a subscription or a download. Do not mark the same action as both generate_lead and whatsapp_click. Reserve generate_lead for a confirmed contact recorded in CRM or verified submission; use sign_up for a confirmed subscription, file_download for a real PDF download, and purchase for a verified payment with transaction_id. These latter events are not implemented by this branch.

## GTM/GA4 pending
1. Verify the real GA4 property, data stream and GTM container; audit any other tags already loaded in production. Review the current privacy/cookie policy and configure analytics consent with the existing CMP (no analytics collection without required consent).
2. In GTM preview create a Custom Event trigger per event above, matching exactly, and GA4 Event tags to the verified measurement ID. Pass only the listed non-PII properties. Review automatic outbound click/form tracking to avoid duplicate counts and sensitive URL/form data. Use consent settings.
3. Validate with Tag Assistant and DebugView: denied consent, direct link/float, invalid form, valid contact/diagnostic/guide form, and navigation to WhatsApp. Check that events reach GA4 before same-tab navigation; if not, implement a tested consent-aware delivery approach. No artificial leads or emails.
4. Choose event names and mark appropriate microconversions as key events only after validation; do not use them as confirmed leads or Ads primary conversions. Test regional routes mx/ar/es. Confirm attribution survives internal navigation and redirects. For cross-subdomain journeys, verify stream and referral configuration. 
5. Run npm run check and npm run build in CI/staging. Publish GTM and deploy the app only after test results. Rollback: revert this PR, and restore previous GTM container version if published.

## UTM convention
source = facebook / instagram / linkedin / youtube; medium = organic_social; campaign = b2b_crm_202612, b2b_automatizacion_202612, b2b_web_202612, b2c_invitaciones_202612, b2c_invitaciones_premium_202612; content = format_topic (e.g. reel_seguimiento_presupuestos). Use paid_social only for paid ads; email for opted-in email. Use UTM on external acquisition links, not internal navigation. YouTube Shorts descriptions do not support clickable external links; use a channel profile link or related long video. Use Instagram profile links, story link stickers or DM keyword attribution instead of raw caption URLs.

## Ebook and lead attribution
The repository guide form opens WhatsApp; no download or subscription is confirmed. Klaviyo account currently has a double opt-in list Pixvo | AI-Ready Web 2027; confirm the correct lead magnet and its canonical download/landing URL before connecting that list. Implement consent-aware hosted/embedded subscription form or verified server-side endpoint; never expose private API keys in the browser. Confirm subscription and actual download independently. Set up a welcome/delivery flow and follow-up only for eligible opted-in contacts. Record unique lead ID, timestamps, immutable acquisition source and campaign in CRM once a contact is confirmed; distinguish B2B/B2C. Use WhatsApp keywords or an approved non-PII reference for manually attributed leads; do not assume a click is a lead.
