# Fixes for the pages in your own codebase (code included)

Every fix below has a ready file in this project. Copy the file, then make the one-line
change shown. Each one is also working on the "Fixes" page of the preview link.

Pages you copy whole: `app/pricing`, `app/hire` + `app/api/hire`, `app/case-study`, `app/medical`.

| # | Problem on the live site | File to copy | Change in your page |
|---|---|---|---|
| 1 | Dental page shows the raw video path; "Watch her story" lands on nothing | `components/fixes/DrRuthVideo.tsx` (+ `components/stories/`) | In `app/dental/page.tsx`, replace the video link block with `<DrRuthVideo />` |
| 2 | "Skip intro" does nothing | `components/fixes/SiteIntro.tsx` | In `app/page.tsx`, replace your intro overlay with `<SiteIntro />` |
| 3 | "Get workflow fixed" has no link | none | `<Link href="/free-audit">Get workflow fixed</Link>` |
| 4 | "Chat with HBS Support" does nothing | `components/fixes/ChatButton.tsx` | Replace the old button in your layout with `<ChatButton />`. Set `NEXT_PUBLIC_CHAT_URL` to show it; unset, it hides |
| 5 | "Your Privacy Choices" has no link | `components/fixes/PrivacyChoices.tsx` | Footer: `<PrivacyChoicesLink />`. Privacy Policy page: add `<YourChoicesSection />` |
| 6 | "Read the transcript" does nothing (Dental) | `components/fixes/TranscriptToggle.tsx` | `<TranscriptToggle text={RUTH_TRANSCRIPT} />`, or remove the button until you have the transcript |
| 7 | "Scheduling & Coordination" opens the treatment-plan page | `lib/fixes/service-links.ts` | Home page service list: `href={serviceHref(name)}` |
| 8 | "Talk to HBS" / "Explore Partnership" / "Hire Now" all mean the same thing | `components/fixes/HireNowButton.tsx` | Replace those buttons with `<HireNowButton />`; remove "Explore Partnership" from the menu |
| 9 | Blog posts not newest first | `lib/fixes/posts.ts` | In `app/blog/page.tsx`: `const { featured, rest } = newestFirst(posts);` |
| 10 | About: service list read twice | `components/fixes/ServiceTicker.tsx` | Replace the ticker with `<ServiceTicker items={[...]} />` |

Small edits with no new file:

- About: change the "∅" next to "New platforms required" to `0`. Remove the second "Get Free Audit" / "Resources" menu block.
- Dental: delete "Continue to 10:20 am" under the timeline; render the "Resources" menu heading once.
- Privacy Policy (after legal review): replace "Last Updated: [Insert Date]"; change "Section 13" to "Section 12" in sections 7, 9, 11; footer "Article 28 Facilities" → `/medical/article-28-facilities`.
- Success Stories: replacing `app/case-study` also removes "Join the hundreds of healthcare providers…".
- Leave the empty `next-size-adjust` meta tag: Next.js adds it for `next/font`.

Environment variables (see `.env.example`): `HIRE_WEBHOOK_URL` (required for /hire),
`HIRE_WEBHOOK_SECRET` (optional), `NEXT_PUBLIC_CHAT_URL` (optional, shows the chat button).
