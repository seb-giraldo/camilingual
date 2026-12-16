import type { Metadata } from "next";
import Link from "next/link";
import { Advantages } from "../components/Advantages";
import { MdOutlineAutoStories, MdOutlineCalendarMonth, MdOutlineForum, MdOutlineMenuBook, MdOutlinePublic, MdOutlineTranslate, MdOutlineTune, MdOutlineVerified } from "react-icons/md";
import { CallToAction } from "../components/CallToAction";

export const metadata: Metadata = {
  title: "About Cami | CamiLingual",
  description:
    "Meet Camila Giraldo, lead bilingual educator at CamiLingual, and learn about her approach to English and Spanish fluency.",
};

const credentials = [
  { icon: MdOutlineTranslate, label: "Native Bilingual (EN / ES)", className: "bg-tangerine/15 text-toffee" },
  { icon: MdOutlineVerified, label: "DELE & TEFL Certified", className: "bg-ocean/15 text-ocean" },
];

const pillars = [
  {
    icon: MdOutlineForum,
    title: "Organic Immersion",
    body: "Real-life conversational context over rote memorization, letting speech patterns form intuitively.",
    iconClass: "bg-tangerine/15 text-toffee",
  },
  {
    icon: MdOutlinePublic,
    title: "Cultural Context",
    body: "Colloquialisms, regional nuance, and cultural etiquette to feel at home in any native setting.",
    iconClass: "bg-ocean/15 text-ocean",
  },
  {
    icon: MdOutlineTune,
    title: "Tailored Pacing",
    body: "Adaptive roadmaps synchronized to individual CEFR levels, personal goals, and cognitive styles.",
    iconClass: "bg-skyline/20 text-ocean",
  },
];

export default function About() {
  return (
    <main id="about" className="relative isolate w-full overflow-hidden">
      {/* Ambient background orbs (placed differently from the home page's top-left / mid-right pair) */}
      <div className="pointer-events-none absolute -top-16 -right-20 -z-10 h-[420px] w-[420px] rounded-full bg-tangerine/15 blur-3xl" />
      <div className="pointer-events-none absolute top-[22%] left-[30%] -z-10 h-56 w-56 rounded-full bg-toffee/10 blur-3xl" />
      <div className="pointer-events-none absolute top-[48%] -left-28 -z-10 h-80 w-80 rounded-full bg-skyline/25 blur-3xl" />
      <section className="relative mx-auto w-full max-w-7xl overflow-hidden px-5 pt-10 pb-6 md:px-12">
        <div className="relative flex max-w-4xl flex-col items-start gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-skyline/50 bg-skyline/20 px-3.5 py-1.5 text-ocean">
            <span className="h-2 w-2 animate-pulse rounded-full bg-ocean" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              Meet your instructor • Conoce a Camila
            </span>
          </div>
          <h1 className="font-serif text-4xl leading-tight font-bold tracking-tight text-ink sm:text-5xl">
            Bridging cultures &amp; languages through{" "}
            <span className="italic text-toffee">personalized connection.</span>
          </h1>
          <p className="max-w-2xl text-lg text-ink/70">
            Passionate bilingual educator dedicated to natural fluency, cultural nuance, and unshakeable confidence in
            English and Spanish.
          </p>
        </div>

        <div className="relative mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="group relative overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-card">
              <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-sand">
                <img
                  src="/headshot.jpg"
                  alt="Camila Giraldo, founder of CamiLingual"
                  className="h-full w-full object-cover object-top transition-transform duration-700 "
                />
                <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-xl border border-line bg-white p-6 shadow-card">
              <div>
                <h2 className="font-serif text-2xl font-bold text-ink">Camila Giraldo</h2>
                <p className="text-lg font-semibold text-toffee">Founder &amp; Lead Bilingual Educator</p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {credentials.map((c) => (
                  <span
                    key={c.label}
                    className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${c.className}`}
                  >
                    <c.icon className="text-sm" />
                    {c.label}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4 pt-1 justify-center">
              <Link
                href="/contact#inquiry"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-toffee/95 px-6 py-3 text-sm font-bold text-white shadow-md shadow-toffee/20 transition-all hover:scale-98 active:scale-95 active:bg-toffee"
              >
                <MdOutlineCalendarMonth className="text-lg" />
                <span>Contact Cami</span>
              </Link>
              <Link
                href="/#courses"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-ocean/95 px-6 py-3 text-sm font-bold text-white shadow-md shadow-ocean/20 transition-all hover:scale-98 active:scale-95 active:bg-ocean"
              >
                <MdOutlineMenuBook className="text-lg" />
                <span>Explore Courses</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-card md:p-10">
              <h3 className="font-serif text-2xl leading-tight font-bold text-ink sm:text-3xl">
                <MdOutlineAutoStories className="inline align-middle text-4xl" />
                &nbsp;About Camila
              </h3>

              <div className="flex flex-col gap-3 leading-relaxed text-ink/70">
                <p>
                  Hello! I’m <strong className="text-toffee">Camila Giraldo</strong>! I have had the pleasure of
                  teaching English and Spanish in various environments for over 10 years. I obtained my bachelors degree
                  and a TEFL Certification in 2021. That education gave me more tools, strategies, and confidence to
                  create courses that are geared toward the group and individual students’ needs. Due to the nature of
                  my courses, I am able to focus on immersion and immediate application for my students while
                  simultaneously providing them with foundations that cement their understanding of the language.
                </p>
                <p>
                  As the proud daughter of Colombian immigrants, my upbringing gave me a wealth of knowledge and native
                  Spanish fluency. This background allows me to connect deeply with diverse cultures while bringing a
                  bold work ethic, resilient attitude, and compassionate approach to everything I do. Starting language
                  lessons with me means stepping out of your comfort zone and unlocking a world of new opportunities.
                  Whether you are learning solo, with your children, alongside a partner or friends, or in a group of
                  new faces—together, we will build those bilingual bridges!
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-ink/60">Foundational Pillars</span>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {pillars.map((p) => (
                  <div
                    key={p.title}
                    className="flex flex-col gap-1.5 rounded-xl border border-line bg-white p-4 shadow-soft transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className={`mb-1 flex h-10 w-10 items-center justify-center rounded-lg ${p.iconClass}`}>
                      <p.icon className="text-[22px]" />
                    </div>
                    <h4 className="text-lg font-semibold text-ink">{p.title}</h4>
                    <p className="text-sm leading-snug text-ink/70">{p.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <Advantages />
        <CallToAction />
      </section>
    </main>
  );
}
