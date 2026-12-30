import Link from "next/link";
import { MdOutlinePsychology, MdStar, MdVerified } from "react-icons/md";

const headshotMask =
  "radial-gradient(90% 80% at 50% 45%, black 45%, rgba(0, 0, 0, 0.6) 70%, transparent 100%)";

export function Hero() {
  return (
    <section className="flex relative overflow-hidden h-[calc(100vh-80px)] py-16 lg:py-12 justify-center">
      {/* Ambient background orbs */}
      <div className="pointer-events-none absolute -top-24 -left-20 h-96 w-96 rounded-full bg-skyline/25 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 right-0 h-[480px] w-[480px] rounded-full bg-tangerine/15 blur-3xl" />

      <div className="relative z-10 justify-center flex mx-auto max-w-7xl px-6 h-full items-center">
        <div className="flex flex-col-reverse xl:flex-row xl:items-center justify-center gap-4 xl:gap-12 h-fit">
          <div
            className="flex flex-col justify-center text-center xl:text-start xl:items-start gap-6 xl:col-span-7"
            data-aos="fade-left"
            data-aos-offset="0"
            data-aos-easing="ease-out-sine"
            data-aos-delay="100"
            data-aos-duration="1200"
            data-aos-anchor="body"
            data-aos-anchor-placement="top"
          >
            <div className="hidden xl:inline-flex items-center gap-2 rounded-full border border-skyline/50 bg-skyline/20 px-3.5 py-1.5 text-ocean">
              <span className="h-2 w-2 animate-pulse rounded-full bg-ocean" />
              <span className="text-xs font-extrabold uppercase tracking-wider">
                English &amp; Spanish Tutoring For All Ages
              </span>
            </div>

            <h1 className="font-serif text-5xl leading-[1.08] font-extrabold tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Cami<span className="text-toffee">Lingual</span>
            </h1>

            <p className="max-w-xl font-serif text-2xl leading-snug font-bold text-ocean sm:text-3xl">
              One language stands between you and your goals. Let’s bridge the
              gap.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-4 pt-2">
              <Link
                href="/#about"
                className="xl:hidden rounded-xl bg-toffee/95 px-7 py-3.5 text-base font-bold text-white shadow-md shadow-toffee/20 transition-all hover:scale-98 active:scale-95 active:bg-toffee/100"
              >
                Learn About Cami
              </Link>
              <Link
                href="/#courses"
                className="rounded-xl bg-ocean/95 px-7 py-3.5 text-base font-bold text-white shadow-md shadow-ocean/20 transition-all hover:scale-98 active:scale-95 active:bg-ocean/100"
              >
                Explore Courses
              </Link>
              <Link
                href="/contact"
                className="rounded-xl bg-toffee/95 px-7 py-3.5 text-base font-bold text-white shadow-md shadow-toffee/20 transition-all hover:scale-98 active:scale-95 active:bg-toffee/100"
              >
                Contact
              </Link>
            </div>

            <div className="flex flex-wrap justify-center xl:justify-start items-center gap-6 pt-4 text-xs font-semibold text-ink/70">
              <div className="flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-1.5 shadow-soft">
                <MdVerified className="text-lg text-ocean" />
                <span>CEFR Certified Levels A1–C2</span>
              </div>
            </div>
          </div>

          <div
            id="about"
            className="relative flex justify-center items-center h-full lg:col-span-5 lg:justify-end"
          >
            <div className="relative items-center w-full h-full max-w-xl z-2">
              <figure
                className="flex mx-auto w-60 xl:w-72 sm:w-70 z-0 xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:-top-34"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.7) 0%, rgba(250,247,242,0) 70%)",
                  maskImage: headshotMask,
                  WebkitMaskImage: headshotMask,
                }}
                data-aos="fade-zoom-in"
                data-aos-offset="0"
                data-aos-easing="ease-in-sine"
                data-aos-delay="700"
                data-aos-duration="600"
              >
                <img
                  src="headshot.jpg"
                  alt="Headshot"
                  className="h-full w-full rounded-full"
                />
              </figure>
              <div className="absolute flex w-full items-center justify-center pt-8 pb-8 top-19.5 sm:top-34 xl:top-1">
                <div
                  className="relative flex w-full flex-col items-center justify-center p-6 text-center"
                  data-aos="fade-zoom-in"
                  data-aos-offset="0"
                  data-aos-easing="ease-in-sine"
                  data-aos-delay="750"
                  data-aos-duration="600"
                >
                  <h3 className="font-serif text-sm sm:text-[20px] font-bold text-sand/100 z-2">
                    Camila Giraldo
                  </h3>
                  <p className="sm:mt-0.5 text-xs sm:text-sm font-semibold text-sand/90 z-2">
                    Founder &amp; Bilingual Tutor
                  </p>
                </div>
              </div>

              <div
                className=" hidden xl:block relative -z-1 mx-2 rounded-2xl border border-line bg-white/95 p-4 shadow-panel backdrop-blur-md transition-all hover:shadow-2xl translate-y-28"
                data-aos="fade-zoom-in"
                data-aos-offset="-200"
                data-aos-easing="ease-in-sine"
                data-aos-delay="500"
                data-aos-duration="600"
                data-aos-anchor="body"
                data-aos-anchor-placement="top"
              >
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="flex items-center gap-1.5 text-sm font-extrabold uppercase tracking-wider text-ocean">
                    <MdOutlinePsychology className="text-base" />
                    About Me:
                  </h4>
                  <span className="rounded-full bg-tangerine/15 px-2 py-0.5 text-[11px] font-bold text-tangerine">
                    Lead Educator
                  </span>
                </div>
                <div className="text-[12px] leading-relaxed text-ink/80 ">
                  Hello! I'm
                  <strong className="text-toffee/80"> Camila Giraldo,</strong> a
                  bilingual tutor with 10+ years of teaching experience and TEFL
                  certification. As the proud daughter of Colombian immigrants,
                  I bring native Spanish fluency and a passion for language
                  immersion.
                  <br />
                  <p className="mt-2">
                    My goal is to help you connect more deeply with diverse
                    cultures while bringing a bold work ethic, resilient
                    attitude, and compassionate approach to everything I do.
                    Whether you're learning solo, with your children, or in a
                    group—together, we will build those bilingual bridges!
                  </p>
                </div>
                <Link
                  className="text-xs leading-relaxed text-ocean/80 hover:text-ocean/100 sm:text-sm"
                  href="/about"
                >
                  Learn More
                </Link>
                <div className="mt-3 flex items-center justify-between border-t border-skyline/20 pt-3 text-xs">
                  <span className="font-semibold text-ocean">
                    Fluent in English &amp; Español
                  </span>
                  <span className="font-bold text-toffee">DELE &amp; TEFL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
