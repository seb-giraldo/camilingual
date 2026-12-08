import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../components/Icon";

export const metadata: Metadata = {
  title: "Courses | CamiLingual",
  description:
    "Private English and Spanish tutoring, small group classes, and staff language training tailored to your pace, level, and goals.",
};

type Accent = "ocean" | "tangerine" | "toffee";

// Full class strings so Tailwind can see them.
const accents: Record<Accent, { top: string; tag: string; iconBox: string; check: string; link: string }> = {
  ocean: {
    top: "border-t-ocean",
    tag: "bg-skyline/25 text-ocean",
    iconBox: "bg-skyline/20 text-ocean",
    check: "text-ocean",
    link: "text-ocean",
  },
  tangerine: {
    top: "border-t-tangerine",
    tag: "bg-tangerine/20 text-toffee",
    iconBox: "bg-tangerine/15 text-toffee",
    check: "text-tangerine",
    link: "text-toffee",
  },
  toffee: {
    top: "border-t-toffee",
    tag: "bg-toffee/15 text-toffee",
    iconBox: "bg-toffee/15 text-toffee",
    check: "text-toffee",
    link: "text-toffee",
  },
};

const offerings: {
  tag: string;
  meta: string;
  icon: string;
  title: string;
  description: string;
  highlights: string[];
  footnote: string;
  cta: string;
  accent: Accent;
}[] = [
  {
    tag: "1-on-1 English",
    meta: "A1 – C2",
    icon: "person",
    title: "Private English tutoring for all ages, CEFR Levels A1-C2",
    description:
      "Targeted individual sessions focused on conversational confidence, accent reduction, writing polish, and academic exam prep.",
    highlights: [
      "Individualized diagnostic roadmap",
      "TOEFL, IELTS, & Cambridge prep",
      "Flexible scheduling for all ages",
    ],
    footnote: "Tailored Pace",
    cta: "Enroll Now",
    accent: "ocean",
  },
  {
    tag: "1-on-1 Español",
    meta: "A1 – C2",
    icon: "translate",
    title: "Private Spanish tutoring for all ages, CEFR Levels A1-C2",
    description:
      "Real-world Latin American and Castilian fluency, mastering the subjunctive, regional dialects, and spontaneous dialogue.",
    highlights: [
      "DELE & SIELE exam accreditation",
      "Conversational immersion practice",
      "Cultural idioms & pronunciation",
    ],
    footnote: "Full Immersion",
    cta: "Enroll Now",
    accent: "tangerine",
  },
  {
    tag: "Cohort Studio",
    meta: "Max 5 Students",
    icon: "groups",
    title: "Group classes for English and Spanish",
    description:
      "Engaging small-group workshops where you exchange ideas with peers at matching proficiency levels under Camila’s guidance.",
    highlights: ["Dynamic role-play simulations", "Interactive collaborative games", "Cost-effective peer learning"],
    footnote: "Community Powered",
    cta: "Join Cohort",
    accent: "ocean",
  },
  {
    tag: "Enterprise & B2B",
    meta: "Custom Syllabus",
    icon: "business_center",
    title: "Staff language training for a variety of professions",
    description:
      "Specialized sector curriculum for corporate teams, healthcare staff, hospitality personnel, and legal assistants.",
    highlights: [
      "Medical & clinical intake dialogue",
      "Client negotiations & etiquette",
      "Progress analytics for managers",
    ],
    footnote: "Corporate Ready",
    cta: "Inquire Now",
    accent: "toffee",
  },
];

const steps = [
  {
    icon: "record_voice_over",
    title: "1. Free 15-Min Diagnostic",
    body: "Assess your current CEFR level and conversational comfort.",
    iconClass: "bg-toffee/15 text-toffee",
  },
  {
    icon: "map",
    title: "2. Custom Study Roadmap",
    body: "Receive a tailored curriculum built around your goals.",
    iconClass: "bg-tangerine/20 text-toffee",
  },
  {
    icon: "forum",
    title: "3. Live Immersion Sessions",
    body: "Practice with real-time feedback in studio or online.",
    iconClass: "bg-skyline/25 text-ocean",
  },
];

export default function CoursesPage() {
  return (
    <main id="courses" className="relative isolate w-full overflow-hidden">
      {/* Ambient background orbs */}
      <div className="pointer-events-none absolute -top-20 left-1/3 -z-10 h-96 w-96 rounded-full bg-skyline/20 blur-3xl" />
      <div className="pointer-events-none absolute top-[40%] -right-24 -z-10 h-80 w-80 rounded-full bg-tangerine/15 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-12">
        {/* Page header */}
        <section className="flex max-w-3xl flex-col items-start gap-3">
          <span className="inline-flex items-center rounded-full bg-toffee/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-toffee">
            Programs &amp; Formats
          </span>
          <h1 className="font-serif text-4xl leading-tight font-bold tracking-tight text-ink sm:text-5xl">
            Class Offerings &amp; Tutoring Paths
          </h1>
          <p className="max-w-2xl text-lg text-ink/70">
            Personalized English and Spanish instruction tailored to your pace, proficiency level, and real-world
            goals.
          </p>
        </section>

        {/* Course cards */}
        <section className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {offerings.map((o) => {
            const accent = accents[o.accent];
            return (
              <article
                key={o.tag}
                className={`flex flex-col justify-between rounded-xl border border-t-4 border-line bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-float ${accent.top}`}
              >
                <div>
                  <div className="mb-4 flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap ${accent.tag}`}>
                        {o.tag}
                      </span>
                      <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold whitespace-nowrap text-ink/70">
                        {o.meta}
                      </span>
                    </div>
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accent.iconBox}`}>
                      <Icon name={o.icon} />
                    </div>
                  </div>
                  <h2 className="mb-2 font-serif text-xl leading-snug font-bold text-ink">{o.title}</h2>
                  <p className="mb-4 text-sm leading-relaxed text-ink/70">{o.description}</p>
                  <ul className="mb-6 space-y-2">
                    {o.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink">
                        <Icon name="check_circle" className={`mt-0.5 text-lg ${accent.check}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-line pt-4">
                  <span className="text-xs font-bold text-ink/60">{o.footnote}</span>
                  <Link
                    href="/contact"
                    className={`inline-flex items-center gap-1 text-sm font-extrabold whitespace-nowrap hover:underline ${accent.link}`}
                  >
                    {o.cta} <Icon name="arrow_forward" className="text-base" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        {/* Learning journey */}
        <section className="mt-16 rounded-xl border border-line bg-sand p-6 md:p-10">
          <div className="mb-6">
            <span className="text-xs font-extrabold uppercase tracking-wider text-toffee">Learning Journey</span>
            <h2 className="mt-1 font-serif text-2xl font-bold text-ink sm:text-3xl">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {steps.map((s) => (
              <div key={s.title} className="rounded-lg border border-line bg-white p-4 shadow-soft">
                <div className={`mb-2 flex h-9 w-9 items-center justify-center rounded-full ${s.iconClass}`}>
                  <Icon name={s.icon} className="text-xl" />
                </div>
                <h3 className="mb-1 text-lg font-semibold text-ink">{s.title}</h3>
                <p className="text-sm text-ink/70">{s.body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
