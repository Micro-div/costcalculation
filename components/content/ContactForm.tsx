"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-[#ddd8e4] bg-white px-3.5 py-3 text-sm text-[#2f2a37] shadow-sm outline-none transition focus:border-[#8c7bea] focus:ring-2 focus:ring-[#c9bfff]";

export function ContactForm() {
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "General question").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(`CostCalc enquiry — ${topic}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setPrepared(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="text-sm font-semibold text-[#37323f]"
          >
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className={fieldClass}
            placeholder="Alex Morgan"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="text-sm font-semibold text-[#37323f]"
          >
            Your email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className={fieldClass}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="text-sm font-semibold text-[#37323f]"
        >
          What is this about?
        </label>
        <select id="contact-topic" name="topic" className={fieldClass}>
          <option>General question</option>
          <option>Feedback on an estimate</option>
          <option>Content correction</option>
          <option>Privacy or data request</option>
          <option>Something is not working</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="text-sm font-semibold text-[#37323f]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          className={fieldClass}
          placeholder="Tell us what you need help with. If you are reporting a problem, include the page and what you expected to happen."
        />
      </div>

      <p className="text-xs leading-5 text-[#7b7682]">
        This form does not store anything on our servers. It opens your own
        email app with the message filled in, and you choose whether to send it.
        Read our{" "}
        <a
          href="/privacy-policy"
          className="font-semibold text-[#5b48c9] underline underline-offset-2"
        >
          Privacy Policy
        </a>
        .
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#211e29] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#35313e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b56d8]"
        >
          Open email draft
        </button>
        <p aria-live="polite" className="text-xs font-medium text-[#4c7a5e]">
          {prepared
            ? "Your email app should open with the message. If it does not, use the direct email address on this page."
            : ""}
        </p>
      </div>
    </form>
  );
}
