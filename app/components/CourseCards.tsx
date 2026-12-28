"use client";

import { Suspense, useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import autoAnimate from "@formkit/auto-animate";
import type { IconType } from "react-icons";
import {
  MdOutlineArrowForward,
  MdOutlineCheckCircle,
  MdOutlineGroups,
  MdOutlinePerson,
} from "react-icons/md";

type Accent = "ocean" | "tangerine" | "toffee";

// Full class strings so Tailwind can see them.
const accents: Record<
  Accent,
  {
    top: string;
    tag: string;
    iconBox: string;
    check: string;
    link: string;
    button: string;
  }
> = {
  ocean: {
    top: "border-t-ocean",
    tag: "bg-skyline/25 text-ocean",
    iconBox: "bg-skyline/20 text-ocean",
    check: "text-ocean",
    link: "text-ocean",
    button: "bg-ocean hover:bg-ocean/90",
  },
  tangerine: {
    top: "border-t-tangerine",
    tag: "bg-tangerine/20 text-toffee",
    iconBox: "bg-tangerine/15 text-toffee",
    check: "text-tangerine",
    link: "text-toffee",
    button: "bg-tangerine hover:bg-tangerine/90",
  },
  toffee: {
    top: "border-t-toffee",
    tag: "bg-toffee/15 text-toffee",
    iconBox: "bg-toffee/15 text-toffee",
    check: "text-toffee",
    link: "text-toffee",
    button: "bg-toffee hover:bg-toffee/90",
  },
};

// Full class strings so Tailwind can see them.
const sectionCols: Record<number, string> = {
  1: "",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
};

type Offering = {
  /** Used in links: /courses?course=<slug> opens this card. */
  slug: CourseSlug;
  tag: string;
  meta?: string;
  pricing?: string[];
  icon: IconType;
  title: string;
  /** Opening line, always visible. */
  description: string;
  highlights: string[];
  accent: Accent;
  cta: string;
  /** Shown only while the card is expanded. */
  details: {
    sections: { title: string; body: ReactNode }[];
  };
};

export type CourseSlug = "english" | "spanish" | "group" | "staff";

const CTA_HREF = "/contact#inquiry";

const privateHighlights = [
  "In person or online",
  "Personalized Lesson Plan created from Initial Assessment and Questionnaire",
  "Course catered to your objective and learning style",
  "Course can be edited based on your pace",
  "Extra learning materials always provided",
];

const offerings: Offering[] = [
  {
    slug: "english",
    tag: "1-on-1 English",
    meta: "A1 – C2",
    icon: MdOutlinePerson,
    title: "Private English tutoring for all ages, CEFR Levels A1-C2",
    description:
      "Knowing English can be a great tool for your personal growth!",
    highlights: privateHighlights,
    accent: "ocean",
    cta: "Inquire Now",
    pricing: ["$40 per 60 minutes", "$50 per 90 minutes"],
    details: {
      sections: [
        {
          title: "Why Learn English",
          body: (
            <p>
              It can open up endless opportunities to make connections and
              advance professionally. Likewise, after moving to a new community
              or country, it can be the main tool used to connect with those
              around you.
            </p>
          ),
        },
        {
          title: "My Approach",
          body: (
            <p>
              Whatever the goal may be, I will design carefully curated courses
              based on your personal language goals and learning style! My
              objective is to give you all the tools necessary to meet your
              language goals!
            </p>
          ),
        },
      ],
    },
  },
  {
    slug: "spanish",
    tag: "1-on-1 Español",
    meta: "A1 – C2",
    icon: MdOutlinePerson,
    title: "Private Spanish tutoring for all ages, CEFR Levels A1-C2",
    description:
      "Learning Spanish can open doors for you that you may have never imagined!",
    highlights: privateHighlights,
    accent: "tangerine",
    cta: "Inquire Now",
    details: {
      sections: [
        {
          title: "Why Learn Spanish",
          body: (
            <p>
              Spanish acquisition gives you the opportunity to make connections
              and advance professionally.
            </p>
          ),
        },
        {
          title: "Is This You?",
          body: (
            <p>
              Have you wanted to learn Spanish to connect with your coworker,
              friends, or partner? Have a trip planned to a predominantly
              Spanish speaking country and want to be more immersed in the
              culture? Maybe you studied Spanish in grade school or high school
              and retained nothing outside of a few words or phrases and want to
              build on that. Taking a college course and need more guided
              assistance?
            </p>
          ),
        },
        {
          title: "My Approach",
          body: (
            <p>
              It’s also possible that you have that foundation already and want
              a more in depth understanding of the language. Whatever the reason
              may be, I can create a curated course plan just for you.
            </p>
          ),
        },
      ],
    },
  },
  {
    slug: "group",
    tag: "Group Lessons",
    meta: "10-Week Semesters",
    icon: MdOutlineGroups,
    title: "Group classes for English and Spanish",
    description:
      "Are you more motivated by learning alongside others? Looking to build a community of people with shared goals and experiences?",
    highlights: [
      "In person or online",
      "Dynamic community based learning",
      "Immersive experience",
      "Tailored to your level of language acquisition",
      "Groups can be your family and friends!",
    ],
    accent: "ocean",
    cta: "Inquire Now",
    details: {
      sections: [
        {
          title: "How Groups Work",
          body: (
            <>
              <p>
                Maybe you have a group of friends already that want an immersive
                language experience together! If any of these sound like you,
                group classes are the way to go!
              </p>
              <p>
                Group classes offer a dynamic way to immerse yourself in a new
                language by learning alongside peers who share your journey.
                Organized into 10-week semesters, each course follows a
                structured curriculum tailored to your current proficiency level
                rather than the individualized goals of private lessons. To
                reinforce what you learn in class, all students receive ongoing
                study materials and complete regular homework assignments.
              </p>
            </>
          ),
        },
        {
          title: "Class Formats",
          body: (
            <>
              <p>Group classes are held in two formats:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>
                  In person at a local library in the Greenville SC area once a
                  week.
                </li>
                <li>Online through Zoom around 6-9 P.M EST once a week.</li>
              </ul>
            </>
          ),
        },
        {
          title: "Levels of Acquisition",
          body: (
            <>
              <p>Group classes are separated by four levels of acquisition:</p>
              <ol className="space-y-1">
                <li>1- CEFR Levels A1 - A2</li>
                <li>2- CEFR Levels B1 - B2</li>
                <li>3- CEFR Levels C1 - C2</li>
                <li>4- CEFR Levels D1 - D2</li>
              </ol>
              <p>
                These levels of acquisition paired with group size determine the
                curriculum used for the course.
              </p>
            </>
          ),
        },
      ],
    },
  },
  {
    slug: "staff",
    tag: "Staff Tutoring",
    meta: "5–10 Week Courses",
    icon: MdOutlineGroups,
    title: "Staff language training for a variety of professions",
    description:
      "Having your staff learn a new language can grow your business in unimaginable ways.",
    highlights: [
      "In person or online",
      "Courses catered to industry",
      "Dynamic collaboration",
      "Immersive learning",
    ],
    accent: "toffee",
    cta: "Inquire Now",
    details: {
      sections: [
        {
          title: "What It Does",
          body: (
            <p>
              CamiLingual’s staff language training will improve workplace
              communication, boost employee confidence, and expand your global
              business opportunities.
            </p>
          ),
        },
        {
          title: "How It Works",
          body: (
            <p>
              Depending on the industry, I design 5-10 week courses for staff
              language training geared towards your industry and giving them
              applicable language necessary to connect with a variety of
              clientele in a way that is dynamic and engaging.
            </p>
          ),
        },
        {
          title: "Why I Love It",
          body: (
            <p>
              My favorite aspect of staff language training is how much fun
              language immersion can be and how it forces people out of their
              comfort zones, ultimately resulting in strengthened staff dynamics
              and interpersonal skills.
            </p>
          ),
        },
      ],
    },
  },
];

/** Link to the courses page with one course already open. */
export const courseHref = (slug: CourseSlug) => `/courses?course=${slug}`;

/**
 * The URL decides which course is open (?course=english), so cards can be linked to.
 * Reading the URL needs a Suspense boundary; until it is read, every card shows closed.
 */
export function CourseCards() {
  return (
    <Suspense fallback={<CourseGrid openSlug={null} />}>
      <CourseGridFromUrl />
    </Suspense>
  );
}

function CourseGridFromUrl() {
  const course = useSearchParams().get("course");
  const open = offerings.find((o) => o.slug === course);
  return <CourseGrid openSlug={open?.slug ?? null} />;
}

/** Next.js picks up the URL change and re-renders the cards. */
function setCourseInUrl(slug: CourseSlug | null) {
  window.history.replaceState(null, "", slug ? courseHref(slug) : "/courses");
}

function CourseGrid({ openSlug }: { openSlug: CourseSlug | null }) {
  const gridRef = useRef<HTMLElement>(null);

  // The open card moves to the top of the grid, so scroll there to keep it in view.
  // The timeout lets Next.js finish its URL update first, which would cancel the scroll.
  useEffect(() => {
    if (!openSlug) return;
    const timer = window.setTimeout(() => gridRef.current?.scrollIntoView());
    return () => window.clearTimeout(timer);
  }, [openSlug]);

  return (
    <section
      ref={gridRef}
      className={`mt-10 grid scroll-mt-4 grid-cols-1 gap-6 sm:grid-cols-2 ${openSlug ? "lg:grid-cols-3" : "xl:grid-cols-4"}`}
    >
      {offerings.map((o) => (
        <OfferingCard
          key={o.slug}
          offering={o}
          isOpen={openSlug === o.slug}
          onToggle={() => setCourseInUrl(openSlug === o.slug ? null : o.slug)}
        />
      ))}
    </section>
  );
}

function OfferingCard({
  offering: o,
  isOpen,
  onToggle,
}: {
  offering: Offering;
  isOpen: boolean;
  onToggle: () => void;
}) {
  // Animates the card whenever one of its direct children is added or removed, so the
  // details and footer below must be rendered conditionally rather than hidden with CSS.
  // (The package's useAutoAnimate hook stops working under StrictMode in `next dev`.)
  const cardRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!cardRef.current) return;
    // No fade-out for removed content: during it, auto-animate scrolls the page itself,
    // which fights the scroll to the open card.
    const controller = autoAnimate(cardRef.current, {
      animations: { remove: false },
    });
    return () => controller.destroy?.();
  }, []);

  const accent = accents[o.accent];
  const detailsId = `course-details-${o.slug}`;

  return (
    <article
      ref={cardRef}
      onClick={onToggle}
      className={`flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-t-4 border-line bg-white p-5 shadow-card transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-float ${accent.top} ${isOpen ? "z-10 order-first col-span-full" : ""}`}
    >
      <div>
        <div className="mb-4 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap ${accent.tag}`}
            >
              {o.tag}
            </span>
            <br />
            {o.meta && (
              <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold whitespace-nowrap text-ink/70">
                {o.meta}
              </span>
            )}
            {isOpen && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap ${accent.tag}`}
              >
                {o.pricing ? (
                  o.pricing.map((price, index) => (
                    <span key={price}>
                      {index > 0 && ", "}
                      {price}
                    </span>
                  ))
                ) : (
                  <span>Contact for Pricing</span>
                )}
              </span>
            )}
          </div>
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accent.iconBox}`}
          >
            <o.icon className="text-2xl" />
          </div>
        </div>

        {/* The heading's button gives keyboard and screen-reader users the same toggle as clicking the card. */}
        <h2 className="mb-2 font-serif text-xl leading-snug font-bold text-ink">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={isOpen ? detailsId : undefined}
            className="cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean"
          >
            {o.title}
          </button>
        </h2>
        <p className="mb-4 text-sm leading-relaxed text-ink/70">
          {o.description}
        </p>
        <ul className="mb-6 space-y-2">
          {o.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-ink">
              <MdOutlineCheckCircle
                className={`mt-0.5 shrink-0 text-lg ${accent.check}`}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {isOpen && (
        <div id={detailsId} className="space-y-6 border-t border-line pt-6">
          <div
            className={`grid grid-cols-1 gap-6 ${sectionCols[o.details.sections.length]}`}
          >
            {o.details.sections.map((s) => (
              <div key={s.title}>
                <h3 className="mb-1 text-lg font-semibold text-ink">
                  {s.title}
                </h3>
                <div className="space-y-2 text-sm leading-relaxed text-ink/70">
                  {s.body}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-end rounded-lg bg-sand p-4">
            <Link
              href={CTA_HREF}
              onClick={(e) => e.stopPropagation()}
              className={`inline-flex shrink-0 items-center justify-center rounded-lg px-5 py-2.5 text-sm font-bold text-white transition-colors ${accent.button}`}
            >
              {o.cta}
            </Link>
          </div>
        </div>
      )}

      {!isOpen && (
        <div className="flex justify-end border-t border-line pt-4">
          <Link
            href={CTA_HREF}
            onClick={(e) => e.stopPropagation()}
            className={`inline-flex items-center gap-1 text-sm font-extrabold whitespace-nowrap hover:underline ${accent.link}`}
          >
            {o.cta} <MdOutlineArrowForward className="text-base" />
          </Link>
        </div>
      )}
    </article>
  );
}
