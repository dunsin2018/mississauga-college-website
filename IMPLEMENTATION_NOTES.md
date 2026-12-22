# Implementation Notes

Date: December 22, 2026
Base: dunsin2018/mississauga-college-website main 57f008a (local copy only)
Status: implemented and verified locally. NOT pushed, NOT published. Dunsin approves publishing after preview.

## Baseline vs final

- Baseline (before edits): `npm ci` clean, `npm test` 4/4 pass, `npm run build` clean, 23 legacy routes created.
- Final: `npm run build` clean (tsc + Vite + legacy routes), `npm test` 5/5 pass. The fifth test is new and locks in zero-omission content (legal wording, PSW registry, form fields, office hours, reply commitment, distinction, promise, figures, quote) and bans the flagged claims and the "1 programs" grammar defect.
- Rendered checks with headless Chromium (Playwright emulation): home, programs, PSW program page, about, admissions, contact, policies at 1440 and 390, home also at 768. No horizontal overflow at any width (scrollWidth equals innerWidth on every page). All homepage images load (naturalWidth > 0 after scroll). Screenshots in `previews/` (17 files). Exclude `previews/` and `IMPLEMENTATION_NOTES.md` from any future push unless Dunsin wants them in the repo.

## Re-audit finding

The audit report's "missing/unverified" items were mostly present in repo subpages: all 15 programs with codes, hours, tuition, curriculum summaries, timeline, college figures, office hours, and the full sexual-violence policy (sections 1 to 14, StudentComplaint@mississaugacollege.com) were already in source. Genuinely missing or weakened, now restored from mississaugacollege.com:

- Legal identity: "registered as a career college under the Ontario Career Colleges Act, 2005", "Certified Ontario Career College by the Ontario Ministry of Education", Pearson VUE Authorised Testing Centre, IELTS Accredited Examination Site, NACC Curriculum Partner. Now in hero, recognition strip, About, Contact accreditations, and footer.
- PSW: Ontario PSW Registry-eligible credential, full original description (fourteen modules, client groups, sectors), distinction points (NACC curriculum, compassionate person-centred, hospital-grade simulation lab, cohorts capped at eighteen), weekday/weekend cohorts, every-8-weeks intake, 18 seats.
- Homepage: College's Distinction I to IV including Embedded in Mississauga, College in figures, leadership quote with Faculty attribution, Academic & Professional Programmes intro including language pathways, admissions conversation section with phone and email.
- Catalogue: Phase I 2026 intro (kept verbatim, with a clarifying sentence that the full catalogue lists all 15, because the original intro says three non-vocational programmes), Vocational and Non-Vocational category descriptions.
- About: Our Promise (adult learners treated as colleagues), three directions statement, exact chronology 2012 to 2026, accreditations and recognition wording, visit by appointment with phone and email.
- Contact and Admissions: full original enquiry form restored (Full Name*, Telephone, Email Address*, Programme of Interest with all 15 programs plus General Enquiry, Your Message, Send Enquiry), one-business-day reply commitment, office hours, campus Greater Toronto Area, accreditations block. The form composes a prefilled email to info@mississaugacollege.com and says so plainly; no backend exists and nothing is silently submitted.
- Footer: original description, Pearson VUE / IELTS Centre / Ministry of Education / Est. 2012 badges, Pages and Programs link groups matching the original footer, legal line.
- Credential wording corrected to original: NACC Certification examination readiness, GED Mathematical Reasoning readiness, CompTIA A+ examination readiness, ITIL 4 Foundation examination readiness.
- Policies: additional-policies sentence restored.

## Claims removed or neutralised (not in original)

- "Personalised learning", "portfolio-oriented career preparation", "admissions advisor", "professional development" framing, general financial-aid discussion, and implied next-cohort-for-all-programs wording removed or rewritten to original-sourced statements.
- "Listed tuition / published delivery / listed cohort limit" meta framing reduced; tuition shown plainly with CAD.
- Kept and flagged for college approval: Business & Career and field categories (Healthcare, Technology, Academic Upgrading) as finder navigation alongside the original Vocational/Non-Vocational categories; Admissions, Student Services, and Partnerships pages, which go beyond the original site structure. Partnerships copy is conditional ("subject to written approval and due diligence") and invents no partners.
- College figures (3,779+ students, 153 five-star reviews, 37 courses) were already in the repo and match the original labels; values could not be re-verified from the original page extraction (counters render as 0), so the college should confirm the numbers before publishing.

## Visual changes

- Palette: navy/teal drift replaced with deep forest green #0B3D2E / #072A20, warm ivory #F7F3EA, brass #B9975B hairlines, burgundy #7A1F2B used only for focus outlines. All gradients removed. Square 2px corners, no mint icon tiles, no floating cards, no checkmark lists.
- Hero rebuilt to the reference: full-width brick campus photography (existing college-hero-0.webp, previously unused on the homepage) with a solid green editorial panel, serif headline "Career-focused education in Mississauga.", ivory Explore programs button, illustrative-photography caption. The black-hero defect is gone: the old hero used the PSW image under a dark gradient overlay with a fade-in; both are removed and the rendered hero was screenshot-verified.
- Program finder is now a ruled academic catalogue index: numbered rows, serif field names, counts with correct singular/plural ("1 program"), hairlines, plain rectangular search.
- Flagship PSW spread matches the reference: clinical photo once, serif program name, italic 700 contact hours, ruled distinction list, underlined View program link. Homepage featured cards are N-01 to N-03 as on the original, so no image repeats on the homepage.
- Header: green utility bar (Mississauga, Ontario · Est. 2012 / Testing Centre / +1 (905) 232-8626), ivory header, crest with brass rule and serif two-line wordmark, plain text navigation, solid green Request information button. Mobile header is 62px with a plain menu control.
- College experience section replaced with the original Distinction I to IV in roman numerals on forest green, single column on mobile (no cramped two-column wrap).
- Footer crest white disc removed; crest sits directly on deep green.
- Closing image replaced (heads were cropped); new adult-learners photo with caption.

## Images

Added under the Unsplash License, downloaded locally to public/media, recorded in ASSET_SOURCES.md, captioned illustrative:

- photo-1522202176988-66273c2fd55f.webp: adult learners at a table with laptops (homepage admissions callout)
- photo-1517245386807-bb43f82c33c4.webp: advising conversation beside laptop and notebook (contact page)

Two other candidates were downloaded, inspected, and rejected (a slide reading "Las Vegas Startups", and a mass lecture hall contradicting small cohorts); neither is in the repo. Existing crest retained. No hotlinking.

## Content completeness verification

Scripted check against built output: all 15 programs present with code, slug, hours, tuition, and legacy route (V-01 700h $6,800 through N-14 35h $1,490). Legal wording, PSW registry, policy complaint email and section 14, contact email, office hours, reply commitment, form fields, distinction, promise, Phase I catalogue, figures, quote, Pearson VUE, IELTS, and NACC all present in source/built JS. Phone appears as +1 (905) 232-8626 with tel:+19052328626 links. 24 index.html routes in docs/. No "1 programs", "admissions advisor", "Personalised learning", "portfolio-oriented", or "professional development" remains in src/.

## Files changed vs main 57f008a

Source: src/College.tsx, src/index.css, src/programs.ts, index.html (theme colour), tests/site.test.mjs, ASSET_SOURCES.md.
New: public/media/photo-1522202176988-66273c2fd55f.webp, public/media/photo-1517245386807-bb43f82c33c4.webp, IMPLEMENTATION_NOTES.md, previews/ (17 screenshots, local only).
Build output: docs/ regenerated (new hashed JS/CSS, media copies, legacy routes). node_modules/ installed locally, already gitignored.

## Remaining risks / unverified

- College figures values need college confirmation (see above).
- Phase I intro conflict (three non-vocational programmes vs 15 listed) preserved with a clarifying sentence; college ruling still advisable.
- Enquiry form depends on the visitor's email application; a real form backend would be a separate decision.
- Illustrative photography rights for the pre-existing college-published images should be confirmed before domain transfer, as ASSET_SOURCES.md already notes.
- Accessibility: focus states, skip link, labelled fields, reduced-motion, and contrast-conscious palette are in place; a full screen-reader pass was not done.
