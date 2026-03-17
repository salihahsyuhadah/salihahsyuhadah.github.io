"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/personal";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-2xl">
        <SectionHeading title="Get In Touch" />
        <p className="mb-10 text-center text-gray-600">
          Ada soalan atau nak bekerjasama? Jangan segan untuk hubungi saya!
        </p>

        {submitted ? (
          <div className="rounded-xl bg-green-50 p-8 text-center">
            <p className="text-lg font-medium text-green-800">
              Terima kasih! Mesej anda telah dihantar.
            </p>
          </div>
        ) : (
          <form
            action={`https://formspree.io/f/your-form-id`}
            method="POST"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" },
              }).then((res) => {
                if (res.ok) setSubmitted(true);
              });
            }}
            className="space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Send Message
            </button>
          </form>
        )}

        <div className="mt-10 flex justify-center gap-6 text-sm text-gray-500">
          <a
            href={`mailto:${personalInfo.email}`}
            className="transition-colors hover:text-blue-600"
          >
            {personalInfo.email}
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-blue-600"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
