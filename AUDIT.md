# AVX GROUP website audit and delivery report

## Findings and resolution

| Priority | Finding | Resolution |
| --- | --- | --- |
| Critical | No critical defect was found in the inspected static site. | — |
| High | The enquiry flow did not ask for an estimated budget, and its post-submit text could be mistaken for a sent enquiry. | Added a budget field and an explicit two-step email draft. The site never claims an email was received. |
| High | The main headline was brand-focused but did not immediately state the website development offer. | Rewrote the hero to lead with websites, state the audience and show a clear project CTA. |
| High | UpChat lacked a case study and the status of previously implemented features was not qualified. | Added overview, challenge, objective, development approach, verified technology stack, status and roadmap boundaries. Prior development is labelled as such; current functionality remains subject to re-verification. |
| Medium | No FAQ or clear explanation of the enquiry process. | Added short, factual FAQs and direct email fallback. |
| Medium | Mobile menu had no Escape-key close behavior. | Added Escape handling and focus return to the menu button. |
| Medium | SEO lacked structured data, robots rules and a domain-aware sitemap workflow. | Added verified Organization JSON-LD, social metadata and a build step for robots, sitemap and canonical metadata once a domain is supplied. |
| Medium | Some controls had small touch targets or subtle focus states. | Increased key targets to at least 44px and strengthened form focus outlines. |
| Low | Old CSS selectors remained after the original portfolio/form changes. | Removed unused project and service-option rules. |

## Design and content decisions

- Kept the established black, off-white and blue identity, editorial typography and typography-led founder artwork.
- Prioritized website development in the hero and service order.
- Kept one honest product case study instead of showing empty or invented client projects.
- Labelled the UpChat graphic as a typographic illustration, not an application screenshot.
- Used a static email draft flow to avoid a backend and avoid a false submission receipt.

## Files changed

- `src/components/Hero.tsx`, `Work.tsx`, `Enquiry.tsx`, `Header.tsx`, `FAQ.tsx`, `App.tsx`
- `src/lib/enquiry.ts`, `src/lib/enquiry.test.ts`
- `src/styles.css`, `index.html`, `package.json`, `scripts/generate-seo.mjs`, `README.md`

## Verification performed

- `npm run test`: 3 tests passed in 2 files.
- `npm run lint`: passed.
- `npm run build`: passed. Built assets include about 103.48 KB gzip JavaScript and 5.43 KB gzip CSS.
- `npm audit --offline --audit-level=high`: 0 dependency vulnerabilities reported from the available offline advisory data.
- Browser viewport checks at 320, 375, 390, 768, 1024, 1440 and 1920px: no horizontal document overflow.
- Browser checks: the four navigation destinations, primary CTA, mobile menu, Escape-key focus return, FAQ expansion, required form fields, invalid email rejection and encoded email draft were exercised. Console error/warning log was empty.
- All local hash links resolved to elements. Page title, description, robots metadata and JSON-LD were present. There are no external image requests; visual artwork is CSS/typography.
- SEO build script was exercised with a temporary HTTPS test origin and produced canonical, Open Graph URL, robots and sitemap output. The final build was then regenerated without that test origin.

## Remaining limits and missing information

- There is no final domain. The production build therefore has no canonical URL or sitemap location. Set `SITE_URL` to the real HTTPS origin before publishing.
- No actual UpChat screenshots were provided. None were fabricated. The current working status of the previously developed features still needs product-side verification.
- No WhatsApp number was supplied. No WhatsApp link or placeholder number is published.
- The form prepares a `mailto:` draft; the visitor must send it from a configured email app. The site cannot confirm delivery, show a true sent-success state or track enquiries. A verified form service or backend is the next step if campaign traffic warrants it.
- LCP, CLS and INP targets were not measured in a representative deployed environment. Browser performance tooling available for this local preview did not expose those field metrics, so no Core Web Vitals score is claimed.
- A branded social preview image can be added after final visual assets and domain are available.

## Deployment requirements

Run `npm run build`, set `SITE_URL` to the final HTTPS origin in the deployment build environment, and publish `dist/` to a static host. Validate the deployed domain, email handler behavior, social preview and Core Web Vitals after launch. See `README.md` for host settings and Windows PowerShell commands.
