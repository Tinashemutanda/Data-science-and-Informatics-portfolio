
"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    function updateActiveSection() {
      let current = "home";
      const position = window.scrollY + 160;

      for (const item of navLinks) {
        const id = item.href.substring(1);
        const element = document.getElementById(id);

        if (
          element &&
          element.getBoundingClientRect().top +
            window.scrollY <= position
        ) {
          current = id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20
      ) {
        current = "contact";
      }

      setActiveSection(current);
    }

    updateActiveSection();

    window.addEventListener(
      "scroll",
      updateActiveSection,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      updateActiveSection
    );

    return () => {
      window.removeEventListener(
        "scroll",
        updateActiveSection
      );

      window.removeEventListener(
        "resize",
        updateActiveSection
      );
    };
  }, []);

  function navigate(href: string) {
    setActiveSection(href.substring(1));
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-theme bg-theme backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">

        {/* PORTFOLIO NAME */}
        <a
          href="#home"
          onClick={() => navigate("#home")}
          className="interactive-link shrink-0 text-xl font-bold tracking-tight text-primary sm:text-2xl"
        >
          Tinashe Mutanda.
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-4 md:flex lg:gap-6">
          {navLinks.map((item) => {
            const active =
              activeSection === item.href.substring(1);

            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => navigate(item.href)}
                aria-current={
                  active ? "location" : undefined
                }
                className={`nav-link whitespace-nowrap text-sm font-medium ${
                  active ? "nav-link-active" : ""
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* DESKTOP CONTROLS */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">

          <ThemeToggle />

          <a
            href="/resume.pdf"
            download
            className="interactive-button-filled inline-flex items-center gap-2 rounded-lg border border-[#111111] bg-[#111111] px-4 py-3 text-sm font-medium text-white dark:border-white dark:bg-white dark:text-black"
          >
            <Download size={16} />
            Download CV
          </a>
        </div>

        {/* MOBILE CONTROLS */}
        <div className="flex items-center gap-2 md:hidden">

          <ThemeToggle />

          <button
            type="button"
            onClick={() =>
              setMenuOpen((value) => !value)
            }
            aria-label={
              menuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="interactive-button rounded-lg border border-theme p-2 text-primary"
          >
            {menuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-theme bg-theme px-5 py-5 md:hidden"
        >
          <div className="flex flex-col gap-5">
            {navLinks.map((item) => {
              const active =
                activeSection === item.href.substring(1);

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => navigate(item.href)}
                  aria-current={
                    active ? "location" : undefined
                  }
                  className={`nav-link w-fit text-sm font-medium ${
                    active ? "nav-link-active" : ""
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {/* MOBILE DOWNLOAD CV */}
            <a
              href="/resume.pdf"
              download
              onClick={() => setMenuOpen(false)}
              className="interactive-button-filled inline-flex w-fit items-center gap-2 rounded-lg border border-[#111111] bg-[#111111] px-5 py-3 text-sm font-medium text-white dark:border-white dark:bg-white dark:text-black"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
