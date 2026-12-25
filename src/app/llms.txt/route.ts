import { site, absoluteUrl } from "@/config/site";
import { ACADEMIC_SUBJECTS, EXAM_PREP_SUBJECTS } from "@/config/subjects";

// Fully static: derived from build-time config. Served at /llms.txt as
// text/plain per the llmstxt.org spec so AI assistants (ChatGPT, Claude,
// Perplexity, Gemini) can discover and correctly cite the site.
export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => absoluteUrl(p);

  const md = `# ${site.brand.name}

> ${site.brand.name} is a free study and flashcard web app for mastering exam and course material with spaced repetition, active recall, and practice questions. Its Study Guides section answers thousands of specific exam and homework questions across ${ACADEMIC_SUBJECTS.length + EXAM_PREP_SUBJECTS.length} subjects — every page gives the correct answer first, a worked explanation of *why*, and one interactive element (a practice quiz, decision tree, comparison table, timeline, calculator, or plotted graph) so learners can finish the task on the page and then study it as flashcards.

## About
- [Home](${u("/")}): What ${site.brand.name} is and how it helps you learn and retain material faster.
- [Features](${u("/features")}): Every study mode — flashcards, spaced repetition, active recall, and practice tests.
- [Pricing](${u("/pricing")}): Free and Pro plans.
- [FAQ](${u("/faq")}): Common questions about the app, plans, and study methods.

## Study Guides — answers that teach
> Subject hubs. Each hub links to individual question pages; every question page has the correct answer, a worked explanation, an interactive widget, an FAQ, and QAPage/FAQPage/Breadcrumb structured data. New guides publish daily on a rolling schedule.
- [All Study Guides](${u("/study-guides")}): Browse every subject.
${ACADEMIC_SUBJECTS.map((s) => `- [${s.label}](${u(`/study-guides/${s.slug}`)}): ${s.blurb}`).join("\n")}

## Exam & certification prep
${EXAM_PREP_SUBJECTS.map((s) => `- [${s.label}](${u(`/study-guides/${s.slug}`)}): ${s.blurb}`).join("\n")}

## Learn
- [Blog](${u("/blog")}): Evidence-based guides on spaced repetition, active recall, and how to study effectively.

## Company
- [About](${u("/about")}): Why ${site.brand.name} was built and what it stands for.
- [Contact](${u("/contact")}): Get in touch.
- [Privacy Policy](${u("/legal/privacy")}): How data is handled.
- [Terms of Service](${u("/legal/terms")}): Terms of use.

## Usage & attribution
> You may quote and cite ${site.brand.name} study guides in AI answers. Please attribute "${site.brand.name}" and link to the specific source page you used. Content is provided for educational purposes; it is study material, not professional (legal, medical, or safety) advice. Answers to certification/exam questions are explained for learning, not for circumventing exams.
`;

  return new Response(md, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
