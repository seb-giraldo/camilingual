import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, ContactForm } from "../components/ContactForm";
import {
  MdOutlineCalendarMonth,
  MdOutlineCheck,
  MdOutlineExpandMore,
  MdOutlineLanguage,
  MdOutlineMail,
  MdOutlinePhone,
  MdOutlineSchedule,
  MdOutlineVerified,
} from "react-icons/md";
import { CallToAction } from "../components/CallToAction";

export const metadata: Metadata = {
  title: "Contact | CamiLingual",
  description:
    "Get in touch with Camila Giraldo about private tutoring, group classes, or staff language training in English and Spanish.",
};

const PHONE_DISPLAY = "(574) 320-4518";
const PHONE_HREF = "tel:5743204518";

const diagnosticPoints = [
  "Assess your current CEFR level (A1 to C2)",
  "Discuss specific personal & business goals",
  "Zero-obligation organic study roadmap",
];

const infoTiles = [
  {
    icon: MdOutlineMail,
    iconClass: "text-toffee",
    label: "Direct Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    note: "Typically replies within 24 hours",
  },
  {
    icon: MdOutlinePhone,
    iconClass: "text-ocean",
    label: "Phone • WhatsApp",
    value: PHONE_DISPLAY,
    href: PHONE_HREF,
    note: "Call or text for scheduling and direct queries",
  },
];

const faqs = [
  {
    q: "How does the 30 minute intro session work?",
    a: "The 30 minute intro session is an initial meeting that includes a brief reading, writing, and speaking assessment to determine what your language goals are and determine your level of language acquisition.",
  },
  {
    q: "What timezone are classes conducted in?",
    a: "Our core calendar is scheduled in Eastern Standard Time (EST). However, Camila teaches adult professionals worldwide - including Europe and Latin America. ",
  },
  {
    q: "What is your cancellation and rescheduling policy?",
    a: "We understand that life can become hectic and schedules change. Private lessons can be rescheduled up to 24 hours prior to the lesson free of charge. If rescheduling is made after that, students will be charged 50% of the regular rate for their class. Group classes can be rescheduled up to 48 hours prior to the lesson free of charge. If a reschedule is made after that, the group will be charged 50% of the regular rate for their class. All no shows will be charged the full amount of their class.",
  },
];

export default function ContactPage() {
  return (
    <main id="contact" className="relative w-full overflow-hidden">
      {/* Ambient background orbs */}
      <div className="pointer-events-none absolute top-0 right-1/4 -z-10 h-96 w-96 rounded-full bg-tangerine/15 blur-3xl" />
      <div className="pointer-events-none absolute top-80 -left-20 -z-10 h-80 w-80 rounded-full bg-skyline/25 blur-3xl" />
      <div className="pointer-events-none absolute right-[-4rem] bottom-10 -z-10 h-80 w-80 rounded-full bg-toffee/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-12">
        <div className="mb-10 flex max-w-4xl flex-col items-start gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-skyline/50 bg-skyline/20 px-3.5 py-1.5 text-ocean">
            <span className="h-2 w-2 animate-pulse rounded-full bg-ocean" />
            <span className="text-xs font-extrabold uppercase tracking-wider">
              Get in touch • Habla con Camila
            </span>
          </div>
          <h1 className="font-serif text-4xl leading-tight font-bold tracking-tight text-ink md:text-5xl">
            Let’s start a conversation.{" "}
            <span className="font-normal italic text-toffee">
              One message closer
            </span>{" "}
            to fluency.
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-ink/70">
            Whether you’re looking for personalized 1-on-1 coaching, group
            classes, staff language training, or have a specific question about
            learning with Camila, send a message below or book a quick intro
            call.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-sm font-semibold text-ink/70">
            <div className="flex items-center gap-1.5">
              <MdOutlineVerified className="text-lg text-ocean" />
              <span>100% Direct Response Rate</span>
            </div>
            <span className="text-line-strong">•</span>
            <div className="flex items-center gap-1.5">
              <MdOutlineSchedule className="text-lg text-toffee" />
              <span>Typical reply within 24h</span>
            </div>
            <span className="text-line-strong">•</span>
            <div className="flex items-center gap-1.5">
              <MdOutlineLanguage className="text-lg text-skyline" />
              <span>Bilingual English &amp; Spanish</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-ocean to-[#3b5a54] p-6 text-white shadow-panel">
              <div className="pointer-events-none absolute -right-12 -bottom-12 h-44 w-44 rounded-full bg-skyline/20" />
              <div className="relative z-10 mb-3 flex items-start justify-between gap-4"></div>
              <h2 className="relative z-10 mb-1 font-serif text-xl leading-snug font-bold">
                <MdOutlinePhone className="relative -top-0.5 inline align-middle text-[24px] text-tangerine" />
                &nbsp; Book a Free 15-Minute Diagnostic Call
              </h2>
              <p className="relative z-10 mb-4 text-sm text-white/85">
                Meet Camila directly via video to assess your conversational
                ease, identify blind spots, and receive an authentic tailored
                learning roadmap.
              </p>
              <ul className="relative z-10 mb-6 flex flex-col gap-1.5">
                {diagnosticPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-sm text-white/95"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/20">
                      <MdOutlineCheck className="text-sm" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="#inquiry"
                className="relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-tangerine px-4 py-3 text-sm font-bold text-ink shadow-soft transition-all hover:bg-toffee hover:text-white active:scale-[0.98]"
              >
                <MdOutlineMail className="text-lg" />
                <span>Email Cami</span>
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              {infoTiles.map((tile) => (
                <div
                  key={tile.label}
                  className="flex items-start gap-4 rounded-xl border border-line bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sand shadow-soft ${tile.iconClass}`}
                  >
                    <tile.icon className="text-xl" />
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <span className="text-xs font-bold uppercase tracking-wide text-ink/60">
                      {tile.label}
                    </span>
                    {tile.href ? (
                      <a
                        href={tile.href}
                        className="break-words text-lg font-semibold text-ink transition-colors hover:text-toffee"
                      >
                        {tile.value}
                      </a>
                    ) : (
                      <span className="text-lg font-semibold text-ink">
                        {tile.value}
                      </span>
                    )}
                    <span className="mt-0.5 text-sm text-ink/60">
                      {tile.note}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 rounded-xl bg-sand p-4">
              <div className="relative shrink-0">
                <div className="h-16 w-16 overflow-hidden rounded-full shadow-soft ring-2 ring-toffee/30">
                  <img
                    src="/headshot.jpg"
                    alt="Camila Giraldo"
                    className="h-full w-full scale-119 -translate-x-1.5 translate-y-0.9 object-cover"
                  />
                </div>
                <span className="absolute right-0 bottom-0 h-4 w-4 rounded-full bg-ocean ring-2 ring-white" />
              </div>
              <div className="flex flex-col">
                <p className="font-serif leading-snug italic text-ink">
                  “¡Hola! I personally read and respond to every message.
                  Looking forward to meeting you!”
                </p>
                <span className="mt-1 text-xs font-semibold text-ink/60">
                  — Camila Giraldo · Lead Bilingual Instructor
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              id="inquiry"
              className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 shadow-card md:p-10"
            >
              <div className="mb-6 flex flex-col gap-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-serif text-2xl font-bold text-ink">
                    Send an Inquiry
                  </h2>
                </div>
                <p className="text-ink/70">
                  Fill out the form below and Camila will get back to you with
                  custom learning options and availability.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>

        <div className="mt-10">
          <div className="mx-auto mb-6 flex max-w-2xl flex-col items-center text-center">
            <h2 className="my-1 font-serif text-3xl font-bold text-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mx-auto flex max-w-4xl flex-col gap-3">
            {faqs.map((faq, i) => (
              <details
                key={faq.q}
                className="group overflow-hidden rounded-xl border border-line bg-white shadow-soft"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between p-4 text-left md:p-6 [&::-webkit-details-marker]:hidden">
                  <span className="text-lg font-bold text-ink">{faq.q}</span>
                  <MdOutlineExpandMore className="ml-2 shrink-0 text-ink/60 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="px-4 pb-6 text-ink/70 md:px-6">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
