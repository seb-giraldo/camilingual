import { MdOutlineAssignmentTurnedIn, MdOutlineFormatQuote, MdOutlineGroups, MdOutlineRecordVoiceOver, MdOutlineSchedule } from "react-icons/md";

const advantages = [
  {
    icon: MdOutlineGroups,
    title: "1-on-1 Mentorship",
    body: "Every session is entirely bespoke. Immediate pronunciation corrections and tailored feedback every lesson.",
    iconClass: "bg-tangerine/15 text-toffee",
  },
  {
    icon: MdOutlineSchedule,
    title: "Flexible Scheduling",
    body: "Designed for working professionals. Effortlessly adjust or reschedule sessions to suit demanding weeks.",
    iconClass: "bg-ocean/15 text-ocean",
  },
  {
    icon: MdOutlineRecordVoiceOver,
    title: "Real-World Practicality",
    body: "Practice for boardroom negotiations, social gatherings, international travel, or cross-cultural family dialogue.",
    iconClass: "bg-skyline/20 text-ocean",
  },
  {
    icon: MdOutlineAssignmentTurnedIn,
    title: "Exam & Career Readiness",
    body: "Targeted preparation for DELE, SIELE, and TOEFL certifications, coupled with resume and interview coaching.",
    iconClass: "bg-sand text-toffee",
  },
];

export function Advantages() {
  return (
    <section className=" w-full pt-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:px-12">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-2 text-center">
          <h2 className="font-serif text-3xl font-bold text-ink sm:text-4xl">Why Learn With Cami?</h2>
          <p className="text-ink/70">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a) => (
            <div key={a.title} className="flex flex-col gap-3 rounded-xl border border-line bg-white p-6 shadow-card">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${a.iconClass}`}>
                <a.icon className="text-[26px]" />
              </div>
              <h3 className="text-lg font-semibold text-ink">{a.title}</h3>
              <p className="text-sm leading-relaxed text-ink/70">{a.body}</p>
            </div>
          ))}
        </div>

        <figure className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-panel md:p-10">
          <div className="absolute top-0 left-0 h-full w-2 bg-toffee" />
          <div className="flex items-start gap-4">
            <MdOutlineFormatQuote className="text-[42px] text-tangerine select-none" />
            <div className="flex flex-col gap-1.5">
              <blockquote className="font-serif text-lg leading-relaxed italic text-ink md:text-xl">
                “My mission is to eliminate the fear of making mistakes. Fluency begins the moment you feel safe enough
                to speak authentically.”
              </blockquote>
              <figcaption className="pt-1 text-sm font-bold text-toffee">
                — Camila Giraldo, Founder of CamiLingual
              </figcaption>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
