
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      {/* NAVIGATION */}
      <Navbar />

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-6xl px-5 sm:px-8">

        {/* 01 — HOME */}
        <div id="home" className="scroll-mt-28">
          <Hero />
        </div>

        {/* 02 — ABOUT */}
        <About />

        {/* 03 — TECHNICAL SKILLS */}
        <Skills />

        {/* 04 — INTERACTIVE PROJECTS */}
        <Projects />

        {/* 05 — CERTIFICATIONS & CREDENTIALS */}
        <Certifications />

        {/* 06 — CONTACT & FOOTER */}
        <Contact />

      </main>
    </>
  );
}
