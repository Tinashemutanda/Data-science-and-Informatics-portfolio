
"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageSquareText,
} from "lucide-react";

const expertise = [
  {
    icon: BrainCircuit,
    title: "Machine Learning & Artificial Intelligence",
    description:
    "Applying predictive modeling, intelligent algorithms and machine learning techniques to practical problems."
    
  },
  {
    icon: ChartNoAxesCombined,
    title: "Data Science & Analytics",
    description:
  "Transforming data into meaningful insights through statistical analysis, visualization and data driven problem solving"
  },
  {
    icon: MessageSquareText,
    title: "Natural Language Processing",
    description:
      "Applying text processing and language analysis techniques to extract meaningful information from unstructured data.",
  },
  {
    icon: Code2,
    title: "Software Engineering & Informatics",
    description:
      "Building practical software solutions that integrate data,technology and real world business requirements.",
  },
];

export function Hero() {
  return (
    <section className="grid items-start gap-8 pt-8 pb-10 md:grid-cols-[1.2fr_1fr] md:gap-12 md:pt-10 md:pb-12">
      {/* LEFT: INTRODUCTION */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="min-w-0 pt-0 md:pt-6"
      >
        <p className="mb-5 max-w-2xl text-[11px] font-semibold uppercase leading-5 tracking-[0.13em] text-secondary sm:text-xs">
          Data Science & Analytics · AI & Machine Learning ·
          Software Engineering 
        </p>

        <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-primary sm:text-6xl lg:text-[4rem]">
          Hi, I&apos;m Tinashe.
        </h1>

        <div className="mt-7 max-w-xl space-y-4 text-base leading-8 text-secondary md:text-[17px]">
          <p>
           I love solving problems and exploring how data and technology can drive smarter solutions.
           I&apos;m a Data Science and Informatics student at Midlands State University,
            passionate about Artificial Intelligence,
            Machine Learning, Data Analytics and Software Engineering.
            I enjoy uncovering insights from data, exploring emerging technologies and turning ideas into practical, meaningful solutions.
          </p>

        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="interactive-button-filled inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#111111] bg-[#111111] px-5 py-3 text-sm font-semibold text-white transition-colors dark:border-white dark:bg-white dark:text-black"
          >
            View My Work
            <ArrowUpRight size={17} />
          </a>

          <a
            href="/resume.pdf"
            download
            className="interactive-button inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-theme bg-surface px-5 py-3 text-sm font-semibold text-primary transition-colors"
          >
            <Download size={17} />
            Download CV
          </a>
        </div>

        <div className="mt-7 flex items-center gap-5">
          <a
            href="https://github.com/TinasheMutanda"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="interactive-icon text-primary"
          >
            <Github size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/tinashe-mutanda-19247a348"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="interactive-icon text-primary"
          >
            <Linkedin size={20} />
          </a>

          <a
            href="mailto:tinashemutanda28@gmail.com"
            aria-label="Send email"
            className="interactive-icon text-primary"
          >
            <Mail size={20} />
          </a>
        </div>

        <p className="mt-7 text-xs leading-6 text-secondary">
          Python · R · C++ · JavaScript · SQL · Machine Learning
        </p>
      </motion.div>

      {/* RIGHT: PHOTO AND EXPERTISE */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex min-w-0 flex-col items-center gap-5"
      >
        <div className="relative h-52 w-52 shrink-0 overflow-hidden rounded-full border-[3px] border-[#D8D8D8] bg-[#F5F5F5] sm:h-56 sm:w-56">
          <Image
            src="/profile.jpg"
            alt="Tinashe Mutanda"
            fill
            priority
            sizes="224px"
            className="object-cover"
          />
        </div>

        <div className="w-full rounded-xl border border-theme bg-surface p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-primary">
              Technical Expertise
            </h2>

          </div>

          <div className="divide-y divide-[#E5E5E5] dark:divide-neutral-800">
            {expertise.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-theme bg-surface-soft">
                    <Icon
                      size={19}
                      strokeWidth={1.7}
                      className="text-secondary"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-6 text-primary">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-secondary">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
