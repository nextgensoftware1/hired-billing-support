# HBS merged website project

## Merge basis
- Base project: HBS-Complete-SEO-YouTube-Update.zip (`hbs-website/`).
- Selected UI/pages copied from vscode.zip: Navigation header, Footer, About, Cost & ROI calculator, Blog listing/detail, chatbot and required related modules/data/styles.
- Compliance package merged from HBS Compliance Nextjs.zip: all supplied legal pages, consent components, styles, company config, cookie-consent helpers, security.txt and contact API route.

## Important before production
1. Review `config/company.ts`: the source package explicitly marks legal entity details, vendor list, contact mailboxes, policy wording and some operational facts as TODO. Also resolve `[measurement period]` and `[period]` placeholders in `config/company.ts` and `lib/types.ts`; the supplied placeholder-check script currently fails on these. Do not publish until verified by HBS and counsel.
2. Set `NEXT_PUBLIC_AHREFS_KEY` in the hosting environment to enable Ahrefs analytics. The script remains consent-gated and does not load without the key.
3. Configure `GROQ_API_KEY`, `PINECONE_API_KEY`, and `PINECONE_INDEX_NAME` for the chatbot. The PHI-pattern guard runs before Pinecone/Groq, but it is not a substitute for secure intake or a compliance review.
4. Verify that `app/api/contact/route.ts` has its required email/webhook environment variables. See `env.example`.
5. The YouTube channel is linked globally in the footer and from `/videos`. A channel handle alone does not reliably identify a playlist/video embed ID; no fabricated video IDs were added. To embed individual HBS videos on relevant pages, use their exact YouTube video URLs/IDs.
6. Header/footer are the VS Code source versions; the main HBS project remains the base for all other existing pages and content.

## Routes added from the VS Code archive
- `/about`
- `/CostROIcalculator`
- `/blog`
- `/blog/[slug]`

## Compliance routes merged
- `/accessibility`
- `/terms-of-service`
- `/hipaa-security`
- `/sms-terms-and-conditions`
- `/cookie-policy`
- `/privacy-policy`
- `/communications-policy`
