"use client";

import Link from "next/link";
import { useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoCloseOutline } from "react-icons/io5";

const navLinks = [
  { href: "courses", label: "Courses" },
  { href: "#testimonials", label: "Reviews" },
  { href: "/about", label: "About Cami" },
  {
    href: "https://substack.com/@camilingual",
    label: "Substack",
    target: "_blank",
  },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative sticky top-0 z-50 border-b border-line bg-cream/92 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="group flex items-center gap-3">
          <figure className="flex w-40">
            <img
              className="w-full h-full"
              src="logo.png"
              alt="CamiLingual Logo"
            />
          </figure>
        </Link>

        <nav className="hidden items-center gap-8 text-base font-semibold text-ink/80 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.target}
              className="py-1 transition-colors hover:text-ocean"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <RxHamburgerMenu
          className="block md:hidden text-3xl mr-3 text-ocean"
          onClick={() => {
            setMobileMenuOpen(true);
          }}
        />

        {mobileMenuOpen && (
          <div
            className="absolute top-0 left-0 bg-black/60 h-screen w-full"
            onClick={() => setMobileMenuOpen(false)}
          >
            {/* <IoCloseOutline
              className="absolute top-5.5 right-6 md:hidden text-4xl mr-2.5"
              onClick={() => {
                setMobileMenuOpen(false);
              }}
            /> */}

            <div
              className="h-full w-100 bg-sand"
              onClick={(e) => e.stopPropagation()}
            >
              <Link href="/" className="flex items-center gap-3 p-4">
                <figure className="flex w-40">
                  <img
                    className="w-full h-full"
                    src="logo.png"
                    alt="CamiLingual Logo"
                  />
                </figure>
              </Link>

              <ul className="absolute top-25 left-6 flex flex-col text-2xl gap-4">
                <li
                  className="cursor-pointer text-ink/80 transition-colors duration-100 hover:text-toffee/80"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link href="/courses">Courses</Link>
                </li>
                <li
                  className="cursor-pointer text-ink/80 transition-colors duration-100 hover:text-toffee/80"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link href="/reviews">Reviews</Link>
                </li>
                <li
                  className="cursor-pointer text-ink/80 transition-colors duration-100 hover:text-toffee/80"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link href="/about">About Cami</Link>
                </li>
                <li
                  className="cursor-pointer text-ink/80 transition-colors duration-100 hover:text-toffee/80"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Link href="/substack">Substack</Link>
                </li>
              </ul>
            </div>
          </div>
        )}
        <a
          href="/contact"
          className="hidden md:flex items-center justify-center rounded-xl bg-toffee px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
        >
          Contact
        </a>
      </div>
    </header>
  );
}
