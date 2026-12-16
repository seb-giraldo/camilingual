import type { Metadata } from "next";
import { MdOutlineForum, MdOutlineMap, MdOutlineRecordVoiceOver } from "react-icons/md";
import { CourseCards } from "../components/CourseCards";

export const metadata: Metadata = {
  title: "Courses | CamiLingual",
  description:
    "Private English and Spanish tutoring, small group classes, and staff language training tailored to your pace, level, and goals.",
};

const steps = [
  {
    icon: MdOutlineRecordVoiceOver,
    title: "1. Free 15-Min Diagnostic",
    body: "Assess your current CEFR level and conversational comfort.",
    iconClass: "bg-toffee/15 text-toffee",
  },
  {
    icon: MdOutlineMap,
    title: "2. Custom Study Roadmap",
    body: "Receive a tailored curriculum built around your goals.",
    iconClass: "bg-tangerine/20 text-toffee",
  },
  {
    icon: MdOutlineForum,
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

        {/* Course cards: click one to expand its details */}
        <CourseCards />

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
                  <s.icon className="text-xl" />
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
