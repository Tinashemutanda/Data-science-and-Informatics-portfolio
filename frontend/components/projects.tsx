
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  Github,
  FolderCode,
  ChevronDown,
  ExternalLink,
  RefreshCw,
} from "lucide-react";

// ---------------------------------
// Project type
// ---------------------------------

type Project = {
  id: number;
  slug: string;
  title: string;
  summary: string;
  methods: string[];
  repository_url: string | null;
  demo_url: string | null;
  published: boolean;
};

// ---------------------------------
// API configuration
// ---------------------------------

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://127.0.0.1:8000";

// ---------------------------------
// Project categories
// ---------------------------------

function getCategory(project: Project): string {
  const methods = project.methods
    .join(" ")
    .toLowerCase();

  if (
    methods.includes("nlp") ||
    methods.includes("natural language") ||
    methods.includes("transformer") ||
    methods.includes("bert")
  ) {
    return "NLP";
  }

  if (
    methods.includes("machine learning") ||
    methods.includes("scikit-learn") ||
    methods.includes("pytorch") ||
    methods.includes("tensorflow") ||
    methods.includes("classification") ||
    methods.includes("deep learning") ||
    methods.includes("federated learning")
  ) {
    return "Machine Learning";
  }

  if (
    methods.includes("pandas") ||
    methods.includes("analytics") ||
    methods.includes("statistics") ||
    methods.includes("visualization") ||
    methods.includes("data science")
  ) {
    return "Data Science";
  }

  return "Other";
}

const categories = [
  "All",
  "Machine Learning",
  "Data Science",
  "NLP",
  "Other",
];

// ---------------------------------
// Main Projects component
// ---------------------------------

export function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeCategory, setActiveCategory] =
    useState("All");

  const [expandedId, setExpandedId] =
    useState<number | null>(null);

  const [refreshKey, setRefreshKey] = useState(0);

  // ---------------------------------
  // Fetch projects from FastAPI
  // ---------------------------------

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${API_URL}/api/projects`,
          {
            signal: controller.signal,
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(
            "Unable to load projects."
          );
        }

        const data: Project[] =
          await response.json();

        if (!controller.signal.aborted) {
          setProjects(
            data.filter(
              (project) => project.published
            )
          );
        }
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(
          error instanceof Error
            ? error.message
            : "Unable to connect to the portfolio API."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProjects();

    return () => controller.abort();
  }, [refreshKey]);

  // ---------------------------------
  // Filter projects by category
  // ---------------------------------

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) =>
            getCategory(project) === activeCategory
        );

  // ---------------------------------
  // Component interface
  // ---------------------------------

  return (
    <section
      id="projects"
      className="scroll-mt-28 border-t border-theme py-14 md:py-16"
    >
      {/* Section heading */}

      <div className="mb-8 max-w-3xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
          SELECTED WORK
        </p>

        <h2 className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
          Projects & Case Studies
        </h2>

        <p className="mt-4 text-base leading-7 text-secondary">
          A showcase of my work across Data Science, Machine Learning, Artificial Intelligence and Software Engineering.
          Each project demonstrates my approach to problem-solving, technical implementation and the application of knowledge to real world challenges.
        </p>
      </div>

      {/* Loading state */}

      {loading && (
        <div
          role="status"
          className="rounded-xl border border-theme bg-surface p-8 text-center"
        >
          <p className="text-sm text-secondary">
            Loading projects...
          </p>
        </div>
      )}

      {/* Error state */}

      {!loading && error && (
        <div
          role="alert"
          className="rounded-xl border border-theme bg-surface p-8 text-center"
        >
          <p className="text-sm text-secondary">
            {error}
          </p>

          <button
            type="button"
            onClick={() =>
              setRefreshKey(
                (previous) => previous + 1
              )
            }
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-theme bg-surface px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-[#004A91] hover:text-[#004A91] dark:hover:border-[#78ACDF] dark:hover:text-[#78ACDF]"
          >
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      )}

      {/* Empty projects state */}

      {!loading &&
        !error &&
        projects.length === 0 && (
          <div className="rounded-xl border border-dashed border-theme bg-surface p-10 text-center">
            <FolderCode
              size={28}
              className="mx-auto mb-4 text-secondary"
            />

            <h3 className="text-lg font-semibold text-primary">
              Projects coming soon
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-secondary">
              Completed projects will appear
              here once they have been
              published.
            </p>
          </div>
        )}

      {/* Categories and projects */}

      {!loading &&
        !error &&
        projects.length > 0 && (
          <>
            {/* Category filters */}

            <div className="mb-7 flex flex-wrap gap-2">
              {categories.map((category) => {
                const isActive =
                  activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveCategory(category);
                      setExpandedId(null);
                    }}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? "border-[#004A91] bg-[#004A91] text-white dark:border-[#78ACDF] dark:bg-[#78ACDF] dark:text-neutral-950"
                        : "border-theme bg-surface text-secondary hover:border-[#004A91] hover:text-[#004A91] dark:hover:border-[#78ACDF] dark:hover:text-[#78ACDF]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Project cards */}

            <motion.div
              layout
              className="grid items-start gap-5 md:grid-cols-2"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => {
                  const isExpanded =
                    expandedId === project.id;

                  const category =
                    getCategory(project);

                  return (
                    <motion.article
                      layout
                      key={project.id}
                      initial={{
                        opacity: 0,
                        y: 12,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: 8,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                      className="flex min-w-0 flex-col rounded-xl border border-theme bg-surface p-6 transition-colors duration-200 hover:border-[#004A91] dark:hover:border-[#78ACDF] sm:p-7"
                    >
                      {/* Card header */}

                      <div className="mb-5 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-secondary">
                          {category}
                        </span>

                        <FolderCode
                          size={20}
                          className="text-secondary"
                        />
                      </div>

                      {/* Project title */}

                      <h3 className="text-xl font-semibold tracking-tight text-primary">
                        {project.title}
                      </h3>

                      {/* Project summary */}

                      <p className="mt-3 text-sm leading-7 text-secondary">
                        {project.summary}
                      </p>

                      {/* Technologies and methods */}

                      {project.methods.length > 0 && (
                        <div className="mt-5">
                          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">
                            Technologies & Methods
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {project.methods.map(
                              (method, index) => (
                                <span
                                  key={`${method}-${index}`}
                                  className="rounded-md border border-theme bg-surface-soft px-2.5 py-1 text-xs text-secondary"
                                >
                                  {method}
                                </span>
                              )
                            )}
                          </div>
                        </div>
                      )}

                      {/* Status and expand button */}

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-theme pt-5">
                        <span className="text-xs text-secondary">
                          Published Project
                        </span>

                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={`project-details-${project.id}`}
                          onClick={() =>
                            setExpandedId(
                              isExpanded
                                ? null
                                : project.id
                            )
                          }
                          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-[#004A91] dark:hover:text-[#78ACDF]"
                        >
                          {isExpanded
                            ? "Hide Details"
                            : "Explore Project"}

                          <ChevronDown
                            size={17}
                            className={`transition-transform duration-200 ${
                              isExpanded
                                ? "rotate-180"
                                : ""
                            }`}
                          />
                        </button>
                      </div>

                      {/* Expandable project details */}

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            id={`project-details-${project.id}`}
                            initial={{
                              height: 0,
                              opacity: 0,
                            }}
                            animate={{
                              height: "auto",
                              opacity: 1,
                            }}
                            exit={{
                              height: 0,
                              opacity: 0,
                            }}
                            transition={{
                              duration: 0.25,
                            }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 space-y-5 border-t border-theme pt-5">

                              {/* Project overview */}

                              <div>
                                <h4 className="mb-2 text-sm font-semibold text-primary">
                                  Project Overview
                                </h4>

                                <p className="text-sm leading-7 text-secondary">
                                  {project.summary}
                                </p>
                              </div>

                              {/* Project links */}

                              {(project.repository_url ||
                                project.demo_url) && (
                                <div className="flex flex-wrap gap-4 border-t border-theme pt-4">

                                  {project.repository_url && (
                                    <a
                                      href={project.repository_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="interactive-link inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-[#004A91] dark:hover:text-[#78ACDF]"
                                    >
                                      <Github size={17} />
                                      View Code
                                      <ArrowUpRight size={15} />
                                    </a>
                                  )}

                                  {project.demo_url && (
                                    <a
                                      href={project.demo_url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="interactive-link inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-[#004A91] dark:hover:text-[#78ACDF]"
                                    >
                                      <ExternalLink size={17} />
                                      Live Demo
                                      <ArrowUpRight size={15} />
                                    </a>
                                  )}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            {/* Empty category state */}

            {filteredProjects.length === 0 && (
              <div className="rounded-xl border border-dashed border-theme bg-surface p-8 text-center">
                <p className="text-sm text-secondary">
                  No published projects in this category.
                </p>
              </div>
            )}
          </>
        )}
    </section>
  );
}
