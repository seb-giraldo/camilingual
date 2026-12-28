"use client";

import { useState, type FormEvent } from "react";
import {
  MdCheckCircle,
  MdOutlineCall,
  MdOutlineExpandMore,
  MdOutlineSend,
  MdError,
} from "react-icons/md";

export const CONTACT_EMAIL = "camilingualbiz@gmail.com";

const languages = [
  { value: "Spanish", label: "Spanish (Español)" },
  { value: "English", label: "English (Inglés)" },
  { value: "Both", label: "Both / Bilingual" },
];

const programs = [
  "Private English Tutoring",
  "Private Spanish Tutoring",
  "Group Classes",
  "Staff Language Training",
  "General Inquiry",
];

const levels = [
  { value: "Beginner (A1)", label: "Beginner (A1)" },
  { value: "Elementary (A2)", label: "Elementary (A2)" },
  { value: "Intermediate (B1-B2)", label: "Intermediate (B1-B2)" },
  { value: "Advanced (C1-C2)", label: "Advanced (C1-C2)" },
];

const fieldClass =
  "w-full rounded-lg border border-line bg-sand px-4 py-2.5 text-ink outline-none transition-all placeholder:text-ink/40 focus:bg-white focus:ring-2 focus:ring-toffee";
const labelClass = "text-sm font-semibold text-ink";

export function ContactForm() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = new FormData(form);
    const formData = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim() || undefined,
      language: String(data.get("language") ?? "").trim(),
      program: String(data.get("program") ?? "").trim(),
      level: String(data.get("level") ?? "").trim() || undefined,
      message: String(data.get("message") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const result = await response.json();
        setErrorMessage(
          result.error || "Failed to send message. Please try again.",
        );
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      setErrorMessage(
        "Network error. Please check your connection and try again.",
      );
      setStatus("error");
    }
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className={labelClass} htmlFor="name">
            Full Name <span className="text-toffee">*</span>
          </label>
          <input
            className={fieldClass}
            id="name"
            name="name"
            placeholder="e.g. Sofia Navarro"
            required
            type="text"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass} htmlFor="email">
            Email Address <span className="text-toffee">*</span>
          </label>
          <input
            className={fieldClass}
            id="email"
            name="email"
            placeholder="sofia@example.com"
            required
            type="email"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          className={`${labelClass} flex items-center justify-between`}
          htmlFor="phone"
        >
          <span>Phone Number / WhatsApp</span>
          <span className="text-sm font-normal text-ink/60">Optional</span>
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-ink/50">
            <MdOutlineCall className="text-lg" />
          </span>
          <input
            className={`${fieldClass} pl-11`}
            id="phone"
            name="phone"
            placeholder="+1 (555) 000-0000"
            type="tel"
          />
        </div>
      </div>

      <fieldset className="flex flex-col gap-2 pt-1">
        <legend className={`${labelClass} mb-2`}>
          Target Language Focus <span className="text-toffee">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {languages.map((l, i) => (
            <label key={l.value} className="cursor-pointer">
              <input
                className="peer sr-only"
                defaultChecked={i === 0}
                name="language"
                required
                type="radio"
                value={l.value}
              />
              <div className="rounded-lg border border-line bg-sand p-2.5 text-center text-sm font-semibold text-ink shadow-soft transition-all peer-checked:border-toffee peer-checked:bg-toffee peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-toffee">
                {l.label}
              </div>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label className={labelClass} htmlFor="program">
          Inquiring About <span className="text-toffee">*</span>
        </label>
        <div className="relative">
          <select
            className={`${fieldClass} appearance-none pr-10`}
            defaultValue=""
            id="program"
            name="program"
            required
          >
            <option disabled value="">
              Select a program...
            </option>
            {programs.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-ink/50">
            <MdOutlineExpandMore className="text-xl" />
          </span>
        </div>
      </div>

      <fieldset className="flex flex-col gap-1.5">
        <legend
          className={`${labelClass} mb-1.5 flex w-full items-center justify-between`}
        >
          <span>Current Self-Assessed Level</span>
          <span className="text-sm font-normal text-ink/60">Approximate</span>
        </legend>
        <div className="grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
          {levels.map((l) => (
            <label key={l.value} className="cursor-pointer">
              <input
                className="peer sr-only"
                name="level"
                type="radio"
                value={l.value}
              />
              <div className="rounded-lg border border-line bg-sand p-2 text-xs font-bold text-ink/70 shadow-soft transition-all peer-checked:border-ocean peer-checked:bg-ocean peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-ocean">
                {l.label}
              </div>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label className={labelClass} htmlFor="message">
          Message, Goals &amp; Preferred Schedule{" "}
          <span className="text-toffee">*</span>
        </label>
        <textarea
          className={`${fieldClass} resize-y`}
          id="message"
          name="message"
          placeholder="Share your background, what you're hoping to achieve, preferred weekly schedule, etc."
          required
          rows={4}
        />
      </div>

      {status === "success" && (
        <div
          className="flex items-start gap-2 rounded-lg bg-ocean/10 p-4 text-ink"
          role="status"
        >
          <MdCheckCircle className="text-xl text-ocean" />
          <span className="text-sm font-semibold">
            Message sent successfully! We’ll get back to you as soon as
            possible.
          </span>
        </div>
      )}

      {status === "error" && (
        <div
          className="flex items-start gap-2 rounded-lg bg-red-100/50 p-4 text-red-900"
          role="alert"
        >
          <MdError className="text-xl text-red-600" />
          <span className="text-sm font-semibold">{errorMessage}</span>
        </div>
      )}

      <div className="flex flex-col items-center justify-end gap-4 pt-1 sm:flex-row">
        <button
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-toffee/95 px-8 py-3 text-sm font-bold text-white shadow-md shadow-toffee/20 transition-all hover:scale-98 active:scale-95 active:bg-toffee disabled:opacity-50 disabled:cursor-not-allowed sm:w-auto"
          type="submit"
          disabled={status === "loading"}
        >
          <span>{status === "loading" ? "Sending..." : "Send Message"}</span>
          <MdOutlineSend className="text-lg" />
        </button>
      </div>
    </form>
  );
}
