
"use client";

import { useState, type FormEvent } from "react";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  FolderCode,
} from "lucide-react";

// UPDATE THIS WITH YOUR REAL GITHUB PROFILE
const githubUrl = "https://github.com/TinasheMutanda";

// CONTACT INFORMATION
const contactDetails = [
  {
    label: "Email",
    text: "tinashemutanda28@gmail.com",
    href: "mailto:tinashemutanda28@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    text: "+263 78 402 9455 / +263 71 501 7213",
    href: "tel:+263784029455",
    icon: Phone,
  },
  {
    label: "LinkedIn",
    text: "LinkedIn profile",
    href: "https://www.linkedin.com/in/tinashe-mutanda-19247a348",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    text: "GitHub profile",
    href: githubUrl,
    icon: Github,
  },
];

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  // SEND MESSAGE TO NEXT.JS API
  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSubmitting) return;

    if (
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      setStatus("error");
      return;
    }

    setIsSubmitting(true);
    setStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error("Message could not be sent.");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputClasses =
    "w-full rounded-lg border border-theme bg-surface-soft " +
    "px-4 py-3 text-sm text-primary outline-none " +
    "transition-colors focus:border-[#004A91] " +
    "dark:focus:border-[#78ACDF]";

  return (
    <>
      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="scroll-mt-28 border-t border-theme py-14 md:py-16"
      >
        {/* SECTION HEADING */}
<div className="mb-8">
  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
    CONTACT
  </p>

  <h2 className="font-serif text-4xl font-bold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
    Let&apos;s solve meaningful problems together.
  </h2>

  <p className="mt-4 max-w-3xl text-base leading-7 text-secondary">
    I am currently seeking an industrial attachment
    opportunity where I can apply my skills in Data
    Science, Artificial Intelligence, Machine Learning
    and Software Engineering.I am eager to contribute
    to meaningful projects, collaborate with industry
    professionals and grow through real world challenges.
  </p>

  <p className="mt-3 max-w-3xl text-base leading-7 text-secondary">
    I welcome opportunities, professional connections
    and conversations about how data and technology
    can make a difference.
  </p>
</div>

        {/* TWO-COLUMN LAYOUT */}
        <div className="grid items-start gap-5 lg:grid-cols-[1.4fr_1fr]">

          {/* LEFT: CONTACT FORM */}
          <div className="rounded-xl border border-theme bg-surface p-6 shadow-sm sm:p-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* NAME */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setStatus("idle");
                  }}
                  placeholder="Your name"
                  className={inputClasses}
                />
              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Email
                </label>

                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setStatus("idle");
                  }}
                  placeholder="you@example.com"
                  className={inputClasses}
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={5000}
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    setStatus("idle");
                  }}
                  placeholder="Write your message here..."
                  className={`${inputClasses} resize-y`}
                />
              </div>

              {/* SEND BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="interactive-button-filled flex w-full items-center justify-center gap-2 rounded-lg border border-[#111111] bg-[#111111] px-5 py-3.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 dark:border-white dark:bg-white dark:text-black"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    Send Message
                  </>
                )}
              </button>

              {/* FORM FEEDBACK */}
              <div role="status" aria-live="polite">
                {status === "success" && (
                  <p className="flex items-center gap-2 text-sm text-green-700 dark:text-green-400">
                    <CheckCircle2 size={17} />
                    Your message was submitted successfully.
                  </p>
                )}

                {status === "error" && (
                  <p className="flex items-center gap-2 text-sm text-red-700 dark:text-red-400">
                    <AlertCircle size={17} />
                    Unable to send your message.
                    Please try again or contact me by email.
                  </p>
                )}
              </div>
            </form>
          </div>

          {/* RIGHT: CONTACT INFORMATION */}
          <div className="rounded-xl border border-theme bg-surface p-6 shadow-sm sm:p-7">
            <h3 className="mb-5 text-base font-semibold text-primary">
              Contact Information
            </h3>

            <div className="space-y-3">
              {contactDetails.map((contact) => {
                const Icon = contact.icon;

                const isExternal =
                  contact.href.startsWith("https://");

                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={
                      isExternal ? "_blank" : undefined
                    }
                    rel={
                      isExternal
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={contact.label}
                    className="group flex min-h-[58px] items-center gap-4 rounded-lg border border-theme bg-surface-soft px-4 py-3 transition-colors hover:border-[#004A91] dark:hover:border-[#78ACDF]"
                  >
                    <Icon
                      size={19}
                      strokeWidth={1.8}
                      className="shrink-0 text-secondary transition-colors group-hover:text-[#004A91] dark:group-hover:text-[#78ACDF]"
                    />

                    <span className="min-w-0 break-words text-sm text-secondary transition-colors group-hover:text-[#004A91] dark:group-hover:text-[#78ACDF]">
                      {contact.text}
                    </span>
                  </a>
                );
              })}
            </div>

            {/* PROJECTS LINK */}
            <div className="mt-5 border-t border-theme pt-4">
              <p className="text-sm leading-6 text-secondary">
                Explore my projects to discover how I apply data, technology and analytical thinking to real world challenges
              </p>

              <a
                href="#projects"
                className="interactive-link mt-2 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                <FolderCode size={17} />
                Explore Projects
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-theme py-7">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

          {/* FOOTER IDENTITY */}
          <div>
            <a
              href="#home"
              className="interactive-link text-base font-semibold text-primary"
            >
              Tinashe Mutanda
            </a>

            <p className="mt-1 text-sm leading-6 text-secondary">
              Data Science & Analytics · AI & Machine Learning · Software Engineering
            </p>
          </div>

          {/* FOOTER LINKS */}
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-link text-sm font-medium text-primary"
            >
              GitHub
            </a>

            <a
              href="mailto:tinashemutanda28@gmail.com"
              className="interactive-link text-sm font-medium text-primary"
            >
              Email
            </a>

            <a
              href="https://www.linkedin.com/in/tinashe-mutanda-19247a348"
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-link text-sm font-medium text-primary"
            >
              LinkedIn
            </a>

            <span className="text-sm text-secondary">
              © {new Date().getFullYear()} Tinashe Mutanda
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
