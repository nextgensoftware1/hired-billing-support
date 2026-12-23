# Hired Billing Support (HBS)

**Website:** https://hiredbillingsupport.com/

Hired Billing Support (HBS) is a healthcare operations and support partner serving medical practices, dental practices, and growing healthcare organizations. The website presents HBS services covering revenue cycle management (RCM), medical and dental billing, accounts receivable recovery, denial management, coding, credentialing, insurance verification, prior authorization, virtual medical assistance, and front-office operations.

This README describes the website's purpose and provides a practical starting point for developers working with the project.

---

## 1. Project purpose

The HBS website is the public-facing digital platform for explaining the company's healthcare operations services, helping prospective clients understand available support, and allowing business visitors to contact HBS or request a consultation / workflow review.

The site is intended for:

- Medical practices and medical groups
- Dental and specialty dental practices
- Growing and multi-location practices
- Federally Qualified Health Centers (FQHCs) and other healthcare organizations
- Healthcare businesses seeking billing, RCM, administrative, or operational support

**Important:** This is a business website, not a patient portal or a system for submitting patient medical records.

## 2. Services represented on the website

### Medical billing and revenue cycle management

- Medical billing and claims support
- Revenue cycle management (RCM)
- Charge entry and claim submission
- Payment posting
- Accounts receivable (AR) follow-up
- Denial management and appeals
- Medical coding, auditing, and reporting

### Dental billing and practice support

- Dental billing and claims
- Dental coding (CDT)
- Dental insurance verification and benefits breakdowns
- PPO fee schedule review
- Dental AR and denial recovery
- Treatment-plan follow-up
- Hygiene recalls and scheduling support

### Practice operations and administrative support

- Insurance eligibility and benefits verification
- Prior authorization support
- Provider credentialing and payer enrollment
- Virtual medical assistants
- Front-desk and phone support
- Scheduling and patient engagement
- Practice operations, analytics, and growth support

Service scope, availability, pricing, and engagement arrangements should be confirmed directly with HBS.

## 3. Public website sections

The live website includes public-facing content and service journeys such as:

- Home — overview of HBS and its healthcare operations offering
- Medical — medical practice services and support
- Dental — dental practice services and support
- Solutions / service pages — details about individual operational services
- Who We Serve — information for different practice and organization types
- Pricing — pricing information and engagement options
- Hire Now — hiring / service enquiry journey
- Success Stories — client stories and outcomes
- About — company and operating model
- Blog — educational and informational content
- Free Audit — workflow review / consultation enquiry
- Contact — business contact information and enquiry form
- Privacy and security information — guidance for visitors

For the current published navigation and page URLs, use the live website as the source of truth:
https://hiredbillingsupport.com/

## 4. Technology

The HBS website project has been developed using the Next.js / React ecosystem. The exact installed versions, scripts, and dependencies must be taken from the current repository files rather than inferred from this README.

Before making changes, review:

- `package.json` — dependencies and available scripts
- The lockfile (`package-lock.json`, `pnpm-lock.yaml`, or `yarn.lock`) — package manager and resolved dependency versions
- `next.config.*` — Next.js configuration
- `tsconfig.json` — TypeScript configuration
- `postcss.config.*` and Tailwind configuration, if present
- `.env.example` or project deployment settings — required environment variable names
- `app/` or `pages/` — route and page implementation
- `components/` — reusable UI components
- `public/` — static assets
- `lib/` — shared utilities, content, and configuration

Do not assume a file or integration exists until it has been confirmed in the repository.

## 5. Local development setup

### Prerequisites

Install:

- Node.js version supported by the repository's Next.js version
- The package manager used by the repository
- Git

Check the project files to confirm the required Node.js version and package manager before installing dependencies.

### Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd <PROJECT_DIRECTORY>
```

Replace the placeholders with the actual repository URL and directory name.

### Install dependencies

Use the package manager that matches the committed lockfile.

**npm**
```bash
npm ci
```

**pnpm**
```bash
pnpm install --frozen-lockfile
```

**Yarn**
```bash
yarn install --frozen-lockfile
```

Do not mix package managers or generate a second lockfile.

### Configure environment variables

If the project includes `.env.example`, copy it to `.env.local` and fill in the values required for local development.

**Windows PowerShell**
```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux**
```bash
cp .env.example .env.local
```

If `.env.example` does not exist, inspect the application code and deployment configuration to identify the actual environment variable names before creating `.env.local`.

Potential integration areas to check in the repository include:

- Contact-form email delivery
- AI/chat service credentials, if the chat feature is enabled
- Third-party service credentials
- Analytics or monitoring configuration
- Any deployment-specific settings

These are categories to inspect, not a declaration that every integration is configured. Never commit `.env.local`, API keys, passwords, tokens, or other secrets to Git. Keep production secrets in the hosting provider's environment-variable settings.

### Run the development server

Use the script defined in `package.json`. A typical Next.js project provides:

```bash
npm run dev
```

Then open:

http://localhost:3000

If the repository uses pnpm or Yarn, run the equivalent script with that package manager.

## 6. Build and production

Run the scripts that actually exist in `package.json`.

Typical Next.js commands are:

```bash
npm run build
npm run start
```

The production server normally uses the output generated by the build command. Do not deploy if the build fails or if required environment variables are missing.

If available in the repository, also run:

```bash
npm run lint
npm run typecheck
```

These script names are examples; confirm the exact names in `package.json` before using them.

## 7. Forms, chat, and enquiry journeys

The public website provides business enquiry and consultation paths. When maintaining these features:

- Validate submitted fields on the server, not only in the browser.
- Return clear success and error states.
- Protect endpoints against spam and abusive request rates.
- Avoid logging submitted personal or confidential information.
- Keep email/API credentials server-side.
- Test successful submissions and failure cases in a safe environment.
- Verify that all buttons and links lead to the correct destination.
- Ensure forms remain usable on mobile and desktop.

The website explicitly asks visitors not to submit patient names, claim numbers, medical records, or other patient health information through general website forms. Preserve and reinforce that warning wherever relevant.

## 8. Privacy and security

HBS serves healthcare organizations, so privacy and security must be treated as important engineering requirements.

- Do not collect patient health information through general marketing or contact forms.
- Do not place protected health information (PHI) in application logs, analytics events, URLs, error messages, or support tickets.
- Store secrets only in secure environment-variable configuration.
- Use HTTPS in production.
- Validate and sanitize untrusted input on the server.
- Apply appropriate rate limiting and abuse protection to public endpoints.
- Keep dependencies patched and review security advisories.
- Restrict access to administrative and operational functionality.
- Review third-party scripts, analytics, and embedded services for privacy implications.
- Coordinate any healthcare data processing, access, and contractual requirements with the responsible HBS team.

Website content describing HIPAA or security practices should not be treated as a substitute for a formal security review, a signed Business Associate Agreement (BAA), or project-specific compliance approval.

## 9. SEO and website quality

When adding or updating pages:

- Use a unique, accurate page title and meta description.
- Set the canonical URL correctly.
- Use appropriate heading hierarchy.
- Add descriptive image alt text.
- Keep internal links and navigation destinations valid.
- Update the sitemap when public routes change.
- Check robots directives and indexing behavior.
- Use relevant Open Graph / social metadata.
- Avoid duplicate pages and conflicting canonical tags.
- Test page rendering, metadata, and links after deployment.

Do not publish unsupported healthcare performance claims, client testimonials, statistics, certifications, or compliance statements. Confirm claims with the authorized HBS content owner.

## 10. Content and brand guidelines

- Use **HBS** as the leading brand identity and **Hired Billing Support** as the full company name where appropriate.
- Keep language professional, clear, and suitable for medical and dental practice owners and healthcare administrators.
- Explain services in terms of operational workflows and practice needs.
- Keep medical and dental service terminology accurate.
- Do not imply that HBS replaces a provider's clinical judgment.
- Do not invent pricing, service guarantees, client results, or compliance certifications.
- Keep calls to action clear and route them to the correct enquiry or service page.

## 11. Testing checklist

Before merging or deploying a change, verify:

- [ ] The project installs using the repository's committed lockfile.
- [ ] The production build completes successfully.
- [ ] TypeScript and lint checks pass, if configured.
- [ ] The homepage and all changed routes load correctly.
- [ ] Header, navigation, footer, and mobile menu work.
- [ ] Medical and dental service links go to the correct pages.
- [ ] Contact and consultation forms show correct validation and response states.
- [ ] Chat functionality works if enabled and configured.
- [ ] No patient information is requested in general website forms.
- [ ] Images, videos, and other assets load correctly.
- [ ] No broken links, buttons, or console errors are introduced.
- [ ] Page metadata, canonical URLs, and sitemap behavior are correct.
- [ ] Desktop, tablet, and mobile layouts are checked.
- [ ] Production environment variables are configured securely.

## 12. Deployment

The live production website is:

https://hiredbillingsupport.com/

Use the hosting provider and deployment workflow configured for the repository. Before deploying:

1. Review the changes and confirm no unrelated files were modified.
2. Run the project's available checks and production build.
3. Confirm the production environment variables are present.
4. Deploy through the configured hosting integration.
5. Verify the deployed pages, forms, navigation, assets, and key user journeys.
6. Review runtime logs for errors without exposing secrets or sensitive data.

Do not assume a particular hosting provider, branch name, deployment command, or environment-variable list without checking the repository and hosting configuration.

## 13. Business contact

For business enquiries, use the contact details published on the live website:

- Website: https://hiredbillingsupport.com/
- Email: hello@hiredbillingsupport.com
- Phone: +1 (607) 260-1528
- Contact page: https://hiredbillingsupport.com/contact

Do not send patient records or protected health information through general website contact channels.

---

## Developer note

This README documents the public purpose and visitor-facing services of Hired Billing Support. It intentionally avoids inventing repository-specific details such as exact dependency versions, route filenames, environment variable names, API providers, test scripts, or hosting configuration. Confirm those details from the current source code and deployment settings before treating them as project setup requirements.
