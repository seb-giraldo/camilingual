"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import type { IconType } from "react-icons";
import {
  MdCheckCircle,
  MdOutlineArrowForward,
  MdOutlineBusinessCenter,
  MdOutlineGroups,
  MdOutlinePersonPin,
  MdOutlineTranslate,
} from "react-icons/md";
import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";
import { courseHref } from "./CourseCards";

type Accent = "ocean" | "toffee";

type Course = {
  tag: string;
  meta: string;
  icon: IconType;
  title: string;
  /** Plain text, or JSX for multiple paragraphs / lists. */
  description: ReactNode;
  highlights: string[];
  cta: { label: string; href: string };
  accent: Accent;
};

// Full class strings so Tailwind can see them.
const accents: Record<
  Accent,
  { badge: string; text: string; iconBox: string; titleHover: string }
> = {
  ocean: {
    badge: "bg-ocean",
    text: "text-ocean",
    iconBox: "bg-ocean/15 text-ocean group-hover:bg-ocean",
    titleHover: "group-hover:text-ocean",
  },
  toffee: {
    badge: "bg-toffee",
    text: "text-toffee",
    iconBox: "bg-toffee/15 text-toffee group-hover:bg-toffee",
    titleHover: "group-hover:text-toffee",
  },
};

const courses: Course[] = [
  {
    tag: "Private English Tutoring",
    meta: "CEFR Levels A1-C2",
    icon: MdOutlinePersonPin,
    title: "Private English tutoring for all ages",
    description: (
      <>
        <p>
          Learning English may be that essential tool you need to exceed your
          personal and professional goals!
        </p>
      </>
    ),
    highlights: [
      "In person or online",
      "Personalized Lesson Plan created from Initial Assessment and Questionnaire",
      "Course catered to your objective and learning style",
      "Course moves at your pace",
      "Extra learning materials always provided",
    ],
    cta: { label: "Learn More", href: courseHref("english") },
    accent: "ocean",
  },
  {
    tag: "Private Spanish Tutoring",
    meta: "CEFR Levels A1-C2",
    icon: MdOutlineTranslate,
    title: "Private Spanish tutoring for all ages",
    description: (
      <>
        <p>
          Learning Spanish can open professional and personal doors for you that
          you may have never imagined!
        </p>
      </>
    ),
    highlights: [
      "In person or online",
      "10 week course semesters with encouragement to renew",
      "Courses catered to individual needs",
      "Course can be edited based on student pace",
      "Extra learning materials always provided",
    ],
    cta: { label: "Learn More", href: courseHref("spanish") },
    accent: "toffee",
  },
  {
    tag: "Group Lessons",
    meta: "Min 5 Students",
    icon: MdOutlineGroups,
    title: "Group classes for English and Spanish",
    description: (
      <>
        <p>
          Group Classes for English and Spanish. Learning in community is a
          great opportunity for immersion! <br />
          (5 Students Minimum)
        </p>
      </>
    ),
    highlights: [
      "In person or online",
      "Dynamic community based learning",
      "Immersive experience",
      "Classes separated by acquisition levels",
      "You can form your own group!",
    ],
    cta: { label: "Learn More", href: courseHref("group") },
    accent: "ocean",
  },
  {
    tag: "Staff Tutoring",
    meta: "Custom Syllabus",
    icon: MdOutlineBusinessCenter,
    title: "Staff language training for a variety of professions",
    description: (
      <>
        <p>
          Having your staff learn a new language can grow your business in
          unimaginable ways.
        </p>
      </>
    ),
    highlights: [
      "In person or online",
      "courses catered to industry",
      "Dynamic collaboration",
      "Immersive learning",
    ],
    cta: { label: "Learn More", href: courseHref("staff") },
    accent: "toffee",
  },
];

function CourseCard({ course }: { course: Course }) {
  const accent = accents[course.accent];
  return (
    <article className="embla__slide group relative flex w-full shrink-0 snap-start flex-col justify-between rounded-3xl border-2 border-line-strong bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl lg:w-[calc(50%-12px)] xl:w-[calc(33.333%-16px)] ">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold text-white whitespace-nowrap ${accent.badge}`}
          >
            {course.tag}
          </span>
          <span className={`text-xs font-bold ${accent.text}`}>
            {course.meta}
          </span>
        </div>
        <div
          className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl transition-colors group-hover:text-white ${accent.iconBox}`}
        >
          <course.icon className="text-2xl" />
        </div>
        <h3
          className={`font-serif text-xl leading-snug font-extrabold text-ink transition-colors ${accent.titleHover}`}
        >
          {course.title}
        </h3>
        <div className="mt-3 space-y-2 text-xs leading-relaxed text-ink/75 sm:text-sm">
          {course.description}
        </div>
        <ul className="mt-5 space-y-2 text-xs font-semibold text-ink/80">
          {course.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <MdCheckCircle className={`shrink-0 text-base ${accent.text}`} />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex items-center justify-end border-t border-skyline/30 pt-6">
        {/* The link's ::after covers the whole card, so clicking anywhere on it opens the course.
            Embla cancels the click after a swipe, so dragging the carousel doesn't navigate. */}
        <Link
          href={course.cta.href}
          className={`inline-flex items-center gap-1 text-xs font-extrabold group-hover:underline after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ocean ${accent.text}`}
        >
          {course.cta.label} <MdOutlineArrowForward className="text-sm" />
        </Link>
      </div>
    </article>
  );
}

export function Courses() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });

  const scrollPrev = () => emblaApi?.scrollPrev();
  const scrollNext = () => emblaApi?.scrollNext();

  return (
    <section
      id="courses"
      className="relative border-y border-line bg-sand py-20"
    >
      <div className="mx-auto mb-12 max-w-2xl px-6 text-center">
        <h2 className="font-serif text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Course Offerings
        </h2>
        <p className="mt-2 text-base text-ink/70">
          Courses are offered in various formats:
        </p>
      </div>
      <div
        className="relative embla__viewport mx-auto max-w-7xl px-6 overflow-hidden"
        ref={emblaRef}
      >
        <div className="embla__container flex justify-start gap-4 py-4">
          {courses.map((course) => (
            <CourseCard key={course.tag} course={course} />
          ))}
        </div>
        <button
          className="embla__prev absolute top-1/2 -translate-y-1/2 -left-0"
          onClick={scrollPrev}
        >
          <IoIosArrowDropleftCircle className="rounded-full text-[45px]" />
        </button>
        <button
          className="embla__prev absolute top-1/2 -translate-y-1/2 -right-0"
          onClick={scrollNext}
        >
          <IoIosArrowDroprightCircle className="rounded-full text-[45px]" />
        </button>
      </div>
    </section>
  );
}
