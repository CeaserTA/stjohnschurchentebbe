# 09 — Integrations

## 1. MailerLite (newsletter) — P0
**Legacy:** `App\Services\MailerLiteService` with `subscribe(email, fields)`, `unsubscribe(email)`, `getSubscriber(email)`; config `config/mailerlite.php` with `api_key`, `group_id`, `api_base_url = https://api.mailerlite.com/api/v2/`. Custom field `member_status`.
**Rebuild notes**
- ⚠️ The legacy code targets the older MailerLite API base URL. **Verify the current MailerLite API/SDK** (MailerLite has a newer API) before implementing, and use the official Node.js SDK if suitable.
- Sync via **queued job** with retries/backoff; a MailerLite outage must never block registration or page loads.
- Subscribe sources: footer form, registration form checkbox, profile toggle. Store local `newsletter_subscribers` + member flags.
- Unsubscribe via signed token link (not raw email in URL).
- Add the subscriber to a group (Members vs Public); custom fields: `member_status` (member/guest), `cell`.
- Log all calls (without PII dumps); admin sees sync failures.

## 2. Object storage — P0
**Legacy:** Supabase Storage via S3-compatible Flysystem disk (`bucket: member-images`, endpoint/public URL from env), with local fallback and several debug scripts for bucket checks.
**Rebuild:** Supabase Storage (project requirement), accessed through an S3-compatible client, with two buckets:
- `public/` — site imagery, event images, member profile photos (consider *private + signed URLs* for member photos), QR PNGs.
- `private/` — payment proofs, receipts, exports.
Always generate random filenames, validate and re-encode images, serve responsive WebP variants through a CDN-friendly URL. Use MinIO in local dev.

## 3. Transactional email — P0
Receipts (`GivingReceiptMail`, `ServiceRegistrationReceipt` in legacy), registration confirmations, password resets, staff notifications. Use a transactional provider; configure SPF/DKIM/DMARC; queue all mail; include plain-text part; unsubscribe not required for transactional but include church contacts. Template look = `03`.

## 4. QR codes — P0
**Legacy:** `simplesoftwareio/simple-qrcode` through `QRCodeController` (member registration, event, giving, custom) generating downloadable PNGs into storage with a public `download/{filename}` route and a cleanup endpoint.
**Rebuild:** generate on demand (or cache), encode **short stable URLs** (`/join`, `/give`, `/e/{slug}`), error-correction level M/Q, offer PNG + SVG + print-ready A5 poster (logo + call to action). Authenticated downloads only; cleanup via scheduled command.

## 5. SMS (Phase 7+, optional) — P2
Uses: registration confirmation, giving receipt link, OTP login, event reminders. Candidates serving Uganda: Africa's Talking, Twilio, Egosms, others — **Q-14**. Wrap behind `SmsGateway` interface; feature-flag `sms`.

## 6. Payments (Phase 6b) — P2 — Q-08
**Phase 6a (launch): manual verification.** The site shows the church's existing channels (FlexiPay/Airtel/MTN merchant codes, bank accounts); the giver submits the reference; the treasurer matches it to the statement and confirms.
**Phase 6b candidates:** MTN MoMo Collections API, Airtel Money API, or an aggregator (e.g. Pesapal, Flutterwave, DPO, Yo! Payments, FlexiPay). Selection criteria: supports UGX mobile money + cards, church-account settlement, fees, webhook signatures, sandbox, local support, KYC time. Design now so a gateway can slot in: `payment_provider`, `transaction_reference`, `metadata json`, `processing_fee`, `net_amount`, webhook endpoint `POST /api/v1/webhooks/payments/{provider}` (signature-verified, idempotent, queued).

## 7. YouTube — P0
Sermons link to specific video URLs; derive thumbnails from the video ID (`https://img.youtube.com/vi/{id}/hqdefault.jpg`) as a default; "Watch live" links to the channel's live page; embed via click-to-load facade.

## 8. Maps — P1
Embed Google Maps for the church on Contact/Location pages (lazy, click-to-load) with a "Get directions" link; confirm the exact pin/coordinates with the church **[CONTENT NEEDED]**.

## 9. Analytics & monitoring — P1
Privacy-friendly analytics (Plausible/Umami/GA4 — Q-15), Sentry for errors, uptime monitor, scheduled-job heartbeat.

## 10. Spam protection — P0
Honeypot field + throttling on all public forms; Cloudflare Turnstile or hCaptcha optional if abuse appears.
