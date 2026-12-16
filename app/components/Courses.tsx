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
          Knowing English can be a great tool for your personal growth! It can
          open up endless opportunities to make connections and advance
          professionally. Likewise, after moving to a new community or country,
          it can be the main tool used to connect with those around you.
        </p>
        <p>
          Whatever the goal may be, I will design carefully curated courses
          based on your personal language goals and learning style! My objective
          is to give you all the tools necessary to meet your language goals!
        </p>
      </>
    ),
    highlights: [
      "In person or online",
      "Personalized Lesson Plan created from Initial Assessment and Questionnaire",
      "Course catered to your objective and learning style",
      "Course can be edited based on your pace",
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
          Learning Spanish can open doors for you that you may have never
          imagined! Spanish acquisition gives you the opportunity to make
          connections and advance professionally.
        </p>
        <p>
          Have you wanted to learn Spanish to connect with your coworker,
          friends, or partner? Have a trip planned to a predominantly Spanish
          speaking country and want to be more immersed in the culture? Maybe
          you studied Spanish in grade school or high school and retained
          nothing outside of a few words or phrases and want to build on that.
          Taking a college course and need more guided assistance? It’s also
          possible that you have that foundation already and want a more in
          depth understanding of the language.
        </p>
        <p>
          Whatever the reason may be, I can create a curated course plan just
          for you.
        </p>
      </>
    ),
    highlights: [
      "1- CEFR Levels A1 - A2 ",
      "2- CEFR Levels B1 - B2",
      "3- CEFR Levels C1 - C2",
    ],
    cta: { label: "Learn More", href: courseHref("spanish") },
    accent: "toffee",
  },
  {
    tag: "Group Lessons",
    meta: "Max 5 Students",
    icon: MdOutlineGroups,
    title: "Group classes for English and Spanish",
    description: (
      <>
        <p>
          Are you more motivated by learning alongside others? Looking to build
          a community of people with shared goals and experiences? Maybe you
          have a group of friends already that want an immersive language
          experience together! If any of these sound like you, group classes are
          the way to go! Group classes are separated by four levels of
          acquisition:
        </p>
        <p>
          Group classes offer a dynamic way to immerse yourself in a new
          language by learning alongside peers who share your journey. Organized
          into 10-week semesters, each course follows a structured curriculum
          tailored to your current proficiency level rather than the
          individualized goals of private lessons. To reinforce what you learn
          in class, all students receive ongoing study materials and complete
          regular homework assignments.
        </p>
        {/* <p>Group classes are held in two formats:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>In person at a local library in the Greenville SC area once a week.</li>
          <li>Online through Zoom around 6-9 P.M EST once a week.</li>
        </ul>
        <p>1- CEFR Levels A1 - A2</p>
        <p>2- CEFR Levels B1 - B2</p>
        <p>3- CEFR Levels C1 - C2</p>
        <p>4- CEFR Levels D1 - D2</p> */}
      </>
    ),
    highlights: [
      "In person or online",
      "Dynamic community based learning",
      "Immersive experience",
      "Tailored to your level of language acquisition ",
      "Groups can be your family and friends!",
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
          unimaginable ways. CamiLingual’s staff language training will improve
          workplace communication, boost employee confidence, and expand your
          global business opportunities. Depending on the industry, I design
          5-10 week courses for staff language training geared towards your
          industry and giving them applicable language necessary to connect with
          a variety of clientele in a way that is dynamic and engaging. My
          favorite aspect of staff language training is how much fun language
          immersion can be and how it forces people out of their comfort zones,
          ultimately resulting in strengthened staff dynamics and interpersonal
          skills.
        </p>
        <p>
          Contact me for more information on courses and pricing! I look forward
          to inspiring your staff to grow and learn in collaboration!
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
              <MdCheckCircle className={`text-base ${accent.text}`} />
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
