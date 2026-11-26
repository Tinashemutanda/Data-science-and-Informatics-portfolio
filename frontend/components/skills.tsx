
"use client";

import { motion } from "motion/react";
import {
  BrainCircuit,
  ChartNoAxesCombined,
  Languages,
  Code2,
} from "lucide-react";

const skillCategories = [
  {
    title: "Machine Learning & Artificial Intelligence",
    icon: BrainCircuit,
    groups: [
      {
        label: "Tools & Libraries",
        skills: ["Python", "Scikit-learn"],
      },
      {
        label: "Methods & Techniques",
        skills: [
          "Machine Learning",
          "Predictive Modeling",
          "Classification",
          "Regression",
          "Model Evaluation",
          "Computer Vision",
        ],
      },
    ],
  },
  {
    title: "Data Science & Analytics",
    icon: ChartNoAxesCombined,
    groups: [
      {
        label: "Languages & Tools",
        skills: [
          "Python",
          "R",
          "SQL",
          "Pandas",
          "NumPy",
          "Microsoft Excel",
          "Power BI",
        ],
      },
      {
        label: "Analytical Techniques",
        skills: [
          "Statistical Analysis",
          "Data Cleaning",
          "Data Visualization",
        ],
      },
    ],
  },
  {
    title: "Natural Language Processing",
    icon: Languages,
    groups: [
      {
        label: "Programming",
        skills: ["Python"],
      },
      {
        label: "Methods & Techniques",
        skills: [
          "Text Preprocessing",
          "Tokenization",
          "Text Classification",
          "Sentiment Analysis",
          "Feature Extraction",
        ],
      },
    ],
  },
  {
    title: "Software Engineering & Informatics",
    icon: Code2,
    groups: [
      {
        label: "Programming Languages",
        skills: [
          "Python",
          "C++",
          "JavaScript",
          "TypeScript",
        ],
      },
      {
        label: "Frameworks & Development",
        skills: [
          "React",
          "Next.js",
          "FastAPI",
          "REST APIs",
          "Git & GitHub",
        ],
      },
    ],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-28 border-t border-theme py-14 md:py-16"
    >
      {/* SECTION INTRODUCTION */}
      <div className="mb-9">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
          SKILLS
        </p>

        <h2 className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
          A broad toolkit, kept practical.
        </h2>

        <p className="mt-5 max-w-3xl text-base leading-8 text-secondary">
          A combination of programming languages, analytical techniques,
          machine learning methods and development tools that I use to uncover insights,
          solve problems and build practical technology solutions.
        </p>
      </div>

      {/* SKILL CATEGORY CARDS */}
      <div className="grid gap-5 md:grid-cols-2">
        {skillCategories.map((category, index) => {
          const Icon = category.icon;

          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
              }}
              className="rounded-xl border border-theme bg-surface p-6 sm:p-7"
            >
              {/* CATEGORY HEADING */}
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-theme bg-surface-soft">
                  <Icon
                    size={21}
                    strokeWidth={1.7}
                    className="text-secondary"
                  />
                </div>

                <h3 className="text-base font-semibold text-primary">
                  {category.title}
                </h3>
              </div>

              {/* GROUPED SKILLS */}
              <div className="space-y-5">
                {category.groups.map((group) => (
                  <div key={group.label}>
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">
                      {group.label}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-theme bg-surface-soft px-3 py-2 text-xs font-medium text-secondary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
