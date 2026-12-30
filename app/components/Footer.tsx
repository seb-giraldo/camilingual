import Link from "next/link";
import { MdOutlineCall, MdOutlineMail } from "react-icons/md";

const linkGroups = [
  {
    title: "Courses",
    links: [
      { href: "/courses", label: "Private English (A1-C2)" },
      { href: "/courses", label: "Private Spanish (A1-C2)" },
      { href: "/courses", label: "Group Classes" },
      { href: "/courses", label: "Corporate Language Training" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About Cami" },
      { href: "/#testimonials", label: "Student Testimonials" },
      { href: "/contact", label: "Contact" },
      // { href: "/contact#inquiry", label: "Book a Free Trial" },
    ],
  },
  {
    // TODO: point these at real pages once they exist.
    title: "Support",
    links: [
      // { href: "#", label: "Privacy Policy" },
      // { href: "#", label: "Terms of Service" },
      { href: "#", label: "FAQ & Cancellation" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-ink/7 bg-cream brightness-96.5 pt-16 pb-12 font-serif text-ink"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-flow-col grid-cols-2 grid-rows-[auto_auto] gap-x-6 gap-y-10 border-b border-ink/10 pb-12 md:grid-flow-row md:grid-rows-none md:gap-10 lg:grid-cols-5">
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- full reload so AOS replays */}
            <a href="/" className="flex items-center gap-3">
              <figure>
                <img src="/logo.png" alt="CamiLingual" className="h-10" />
              </figure>

              {/* <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-toffee text-ink shadow-md">
                <MdOutlineRecordVoiceOver className="text-xl" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight">
                Cami<span className="text-toffee">Lingual</span>
              </span> */}
            </a>
            <address className=" space-y-1.5 text-xs text-ink/90 not-italic">
              <p className="text-sm font-bold text-toffee">Camila Giraldo</p>
              <p className="flex items-center gap-2">
                <MdOutlineCall className="text-base text-skyline" />
                <a
                  href="tel:5743204518"
                  className="transition-colors hover:text-skyline"
                >
                  (574) 320-4518
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MdOutlineMail className="text-base text-skyline" />
                <a
                  href="mailto:camilingualbiz@gmail.com"
                  className="min-w-0 break-all transition-colors hover:text-skyline"
                >
                  camilingualbiz@gmail.com
                </a>
              </p>
            </address>
          </div>

          {linkGroups.map((group, i) => (
            <div key={group.title} className="flex min-w-0 flex-col gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-skyline">
                {group.title}
              </span>
              <ul className="space-y-2 text-xs text-ink/70">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {i === linkGroups.length - 1 && (
                <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/10 bg-ink/5 px-3 py-1 text-[11px] text-skyline">
                  <span className="h-1.5 w-1.5 rounded-full bg-toffee" />
                  English • Español
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-ink/50 sm:flex-row">
          <p>© 2026 CamiLingual. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
