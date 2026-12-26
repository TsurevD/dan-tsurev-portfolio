# Dan Tsurev — Entrepreneur & AI Portfolio

Digital headquarters of **Dan Tsurev** — an emerging entrepreneur based in Israel building products at the intersection of **Business, Data, Marketing, AI, and Technology**.

Built with **React 19**, **TanStack Start (SSR)**, **Cloudflare Workers**, **Tailwind CSS v4**, **GSAP + ScrollTrigger**, **Lenis**, and the official **`@higgsfield/client/v2`** SDK.

## Highlights

- **Futuristic Editorial Design** — Obsidian (`#09090D`), Electric Cobalt (`#245BFF`), Bright Blue (`#397BFF`), White (`#F5F7FF`), and Soft Grey (`#9296A5`) with Space Grotesk, Inter, Heebo (Hebrew RTL), and JetBrains Mono.
- **Bilingual Support** — English (default) and Russian (`EN` / `RU`) switcher with persistent preference.
- **Interactive 3D-Inspired Hero** — Canvas Fibonacci particle sphere with Fresnel glow, orbital rings, floating keywords, magnetic cursor response, and Dan's real studio portrait.
- **Cinematic Philosophy Section** — Oversized sequential animation of Hillel the Elder's quote with the original Hebrew RTL text (*Pirkei Avot 1:14*).
- **Featured Projects** — Dedicated visual identities, bespoke animated previews, external links, and expandable case studies with zero invented business metrics:
  - [GrooveTags](https://gtags.link/) — Smart links, QR codes, NFC, UTM tracking, deep linking & attribution.
  - [Light of Israel](https://lightofisrael.world) — Community storytelling & interactive photo mosaic.
  - [Yofi3D](https://tsurevd.github.io/yofi3d-site/) — Personalized 3D printing & digital-to-physical products.
- **Dan's AI Creative Lab (Real Higgsfield SDK Integration)** — Server-side routes powered by `@higgsfield/client/v2` with zero simulated outputs:
  - **Dual Server-Side Auth**: Owner Workspace mode (`HF_CREDENTIALS` + `STUDIO_OWNER_PASSPHRASE`) and Personal API Key mode (encrypted with AES-256-GCM into an `HttpOnly; SameSite=Strict` cookie).
  - **Pre-Run Cost Estimation** (`POST /estimate/{model_path}`) and **Real API Usage Telemetry** (`GET /models/usage`).
  - **Async Generation & Polling** for both image and video models with cancel support, history preview, and streamed downloads.
  - Note: Higgsfield's Developer Cloud API authenticates with server-side `KEY_ID:KEY_SECRET` credentials (no public third-party OAuth flow) and manages prepaid USD balances at [open.higgsfield.ai](https://open.higgsfield.ai).
- **Explore My Thinking & Verified Contacts** — Six interactive thinking domains, verified [LinkedIn](https://www.linkedin.com/in/tsurev-dan-analyst) and [GitHub](https://github.com/TsurevD) links, and a client-side message draft drawer (no invented email address).

## Local Development

```bash
npm install
cp .dev.vars.example .dev.vars
# Set SESSION_SECRET (and optionally HF_CREDENTIALS + STUDIO_OWNER_PASSPHRASE) in .dev.vars
npm run dev
```

Generate a strong `SESSION_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## Production Deployment (Cloudflare Workers)

Worker configuration lives in `cloudflare.config.ts` (targeting `@cloudflare/vite-plugin` v2 with `nodejs_compat`, Workers Logs, and Traces enabled; types generate automatically into `.cloudflare/types/index.d.ts` during `vite build` / `vite dev`).

1. Configure secrets securely with Cloudflare CLI (`cf` or `wrangler secret put` — never commit secrets or place them in `VITE_*` variables):
   ```bash
   npx wrangler secret put SESSION_SECRET
   # Optional Owner Workspace mode:
   npx wrangler secret put HF_CREDENTIALS
   npx wrangler secret put STUDIO_OWNER_PASSPHRASE
   ```
2. Build and deploy:
   ```bash
   npm run build
   # Deploy with Cloudflare CLI (`cf deploy`) or Wrangler (`npx wrangler deploy`)
   ```

## Security Notes

- API credentials never reach browser `localStorage` or client JavaScript bundles.
- User-supplied Higgsfield keys are encrypted with AES-256-GCM (`SESSION_SECRET`) inside an `HttpOnly; Secure; SameSite=Strict` cookie.
- Owner passphrase verification uses SHA-256 digests and constant-time comparison (`crypto.subtle.timingSafeEqual`).
- Status, cancel, and download proxy routes strictly allow-list HTTPS Higgsfield API/CDN hosts to prevent SSRF.
- Media downloads stream directly without buffering full files in Worker memory.

## Scripts

- `npm run dev` — Local Vite + Cloudflare Workers dev server
- `npm run build` — Production client + Worker SSR build (also generates `.cloudflare/types/index.d.ts`)
- `npm run typecheck` — TypeScript check
- `npm run deploy` — Build & deploy to Cloudflare Workers
