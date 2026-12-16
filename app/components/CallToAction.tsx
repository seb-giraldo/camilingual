import Link from "next/link";

export function CallToAction() {
  return (
    <div
      id="trial"
      className="mt-16 flex flex-col items-center justify-around gap-8 rounded-3xl bg-linear-to-r from-ocean to-skyline p-8 text-white shadow-xl sm:p-12 lg:flex-row"
    >
      <div className="max-w-xl text-center lg:text-left">
        <span className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold tracking-wider uppercase">
          Get Started Today
        </span>
        <h3 className="font-serif text-2xl font-extrabold sm:text-3xl">Ready to bridge the language gap?</h3>
        <p className="mt-2 text-sm text-white/85 sm:text-base">
          Book your complimentary 15-minute diagnostic session with Camila and discover your custom learning path.
        </p>
      </div>
      <div className="flex items-center">
        <Link
          href="/contact"
          className="rounded-xl bg-toffee px-7 py-3.5 text-sm font-extrabold text-white shadow-lg transition-transform hover:-translate-y-0.5"
        >
          Contact Cami
        </Link>
      </div>
    </div>
  );
}
