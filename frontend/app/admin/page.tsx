
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  FolderKanban,
  Plus,
  LogOut,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
} from "lucide-react";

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

type ProjectForm = {
  title: string;
  slug: string;
  summary: string;
  methods: string;
  repository_url: string;
  demo_url: string;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

const emptyProject: ProjectForm = {
  title: "",
  slug: "",
  summary: "",
  methods: "",
  repository_url: "",
  demo_url: "",
};

const inputStyle =
  "w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition-colors placeholder:text-neutral-400 focus:border-[#004A91] focus:ring-1 focus:ring-[#004A91] dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:focus:border-[#78ACDF] dark:focus:ring-[#78ACDF]";

const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200";

const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:border-[#004A91] hover:text-[#004A91] disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-[#78ACDF] dark:hover:text-[#78ACDF]";

const cardStyle =
  "rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900";

function parseMethods(value: string): string[] {
  return value
    .split(",")
    .map((method) => method.trim())
    .filter(Boolean);
}

export default function AdminDashboard() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(true);

  const [projects, setProjects] = useState<Project[]>([]);
  const [projectsError, setProjectsError] = useState("");

  const [showProjectForm, setShowProjectForm] =
    useState(false);

  const [editingProjectId, setEditingProjectId] =
    useState<number | null>(null);

  const [projectForm, setProjectForm] =
    useState<ProjectForm>({ ...emptyProject });

  const [savingProject, setSavingProject] =
    useState(false);

  const [busyProjectId, setBusyProjectId] =
    useState<number | null>(null);

  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const publishedCount = projects.filter(
    (project) => project.published
  ).length;

  const draftCount = projects.length - publishedCount;

  // ---------------------------------
  // Authentication and initial data
  // ---------------------------------

  useEffect(() => {
    const token = sessionStorage.getItem("admin_token");

    if (!token) {
      router.replace("/admin/login");
      return;
    }

    let cancelled = false;

    async function loadDashboard() {
      try {
        const authResponse = await fetch(
          `${API_URL}/api/admin/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!authResponse.ok) {
          if (
            authResponse.status === 401 ||
            authResponse.status === 403
          ) {
            throw new Error("Session expired");
          }

          throw new Error(
            "Unable to verify your admin session."
          );
        }

        const adminData = await authResponse.json();

        if (cancelled) return;

        setUsername(adminData.username);

        const projectsResponse = await fetch(
          `${API_URL}/api/admin/projects`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            cache: "no-store",
          }
        );

        if (
          projectsResponse.status === 401 ||
          projectsResponse.status === 403
        ) {
          throw new Error("Session expired");
        }

        if (!projectsResponse.ok) {
          throw new Error("Unable to load projects.");
        }

        const data: Project[] =
          await projectsResponse.json();

        if (!cancelled) {
          setProjects(data);
          setProjectsError("");
        }
      } catch (error) {
        if (cancelled) return;

        if (
          error instanceof Error &&
          error.message === "Session expired"
        ) {
          sessionStorage.removeItem("admin_token");
          router.replace("/admin/login");
        } else {
          setProjectsError(
            error instanceof Error
              ? error.message
              : "Unable to connect to the backend."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, [router]);

  // ---------------------------------
  // Authentication helpers
  // ---------------------------------

  function getToken(): string | null {
    const token = sessionStorage.getItem("admin_token");

    if (!token) {
      router.replace("/admin/login");
      return null;
    }

    return token;
  }

  function handleUnauthorized() {
    sessionStorage.removeItem("admin_token");
    router.replace("/admin/login");
  }

  function handleLogout() {
    sessionStorage.removeItem("admin_token");
    router.replace("/admin/login");
  }

  // ---------------------------------
  // Form helpers
  // ---------------------------------

  function updateField(
    field: keyof ProjectForm,
    value: string
  ) {
    setProjectForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function openCreateForm() {
    setEditingProjectId(null);
    setProjectForm({ ...emptyProject });
    setFormError("");
    setFormSuccess("");
    setShowProjectForm(true);
  }

  function openEditForm(project: Project) {
    setEditingProjectId(project.id);

    setProjectForm({
      title: project.title,
      slug: project.slug,
      summary: project.summary,
      methods: project.methods.join(", "),
      repository_url: project.repository_url || "",
      demo_url: project.demo_url || "",
    });

    setFormError("");
    setFormSuccess("");
    setShowProjectForm(true);

    window.scrollTo({
      top: 300,
      behavior: "smooth",
    });
  }

  function closeProjectForm() {
    setShowProjectForm(false);
    setEditingProjectId(null);
    setProjectForm({ ...emptyProject });
    setFormError("");
  }

  // ---------------------------------
  // Create or update project
  // ---------------------------------

  async function handleSaveProject(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const token = getToken();
    if (!token) return;

    setSavingProject(true);
    setFormError("");
    setFormSuccess("");

    const isEditing = editingProjectId !== null;

    const endpoint = isEditing
      ? `${API_URL}/api/admin/projects/${editingProjectId}`
      : `${API_URL}/api/admin/projects`;

    const payload = {
      title: projectForm.title.trim(),
      slug: projectForm.slug.trim(),
      summary: projectForm.summary.trim(),
      methods: parseMethods(projectForm.methods),
      repository_url:
        projectForm.repository_url.trim() || null,
      demo_url:
        projectForm.demo_url.trim() || null,
    };

    try {
      const response = await fetch(endpoint, {
        method: isEditing ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        handleUnauthorized();
        return;
      }

      if (response.status === 409) {
        throw new Error(
          "A project with this slug already exists."
        );
      }

      if (!response.ok) {
        throw new Error(
          "Unable to save project. Check your fields."
        );
      }

      const savedProject: Project =
        await response.json();

      if (isEditing) {
        setProjects((previous) =>
          previous.map((project) =>
            project.id === savedProject.id
              ? savedProject
              : project
          )
        );
      } else {
        setProjects((previous) => [
          savedProject,
          ...previous,
        ]);
      }

      closeProjectForm();

      setFormSuccess(
        isEditing
          ? "Project updated successfully."
          : "Project saved successfully as a draft."
      );
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Unable to save project."
      );
    } finally {
      setSavingProject(false);
    }
  }

  // ---------------------------------
  // Publish / Unpublish
  // ---------------------------------

  async function handleTogglePublish(project: Project) {
    const token = getToken();
    if (!token) return;

    setBusyProjectId(project.id);
    setProjectsError("");
    setFormSuccess("");

    try {
      const response = await fetch(
        `${API_URL}/api/admin/projects/${project.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            published: !project.published,
          }),
        }
      );

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error(
          "Unable to update publishing status."
        );
      }

      const updatedProject: Project =
        await response.json();

      setProjects((previous) =>
        previous.map((item) =>
          item.id === updatedProject.id
            ? updatedProject
            : item
        )
      );

      setFormSuccess(
        updatedProject.published
          ? "Project published successfully."
          : "Project unpublished successfully."
      );
    } catch (error) {
      setProjectsError(
        error instanceof Error
          ? error.message
          : "Unable to update project."
      );
    } finally {
      setBusyProjectId(null);
    }
  }

  // ---------------------------------
  // Delete project
  // ---------------------------------

  async function handleDeleteProject(project: Project) {
    const confirmed = window.confirm(
      `Permanently delete "${project.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    const token = getToken();
    if (!token) return;

    setBusyProjectId(project.id);
    setProjectsError("");
    setFormSuccess("");

    try {
      const response = await fetch(
        `${API_URL}/api/admin/projects/${project.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        handleUnauthorized();
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to delete project.");
      }

      setProjects((previous) =>
        previous.filter(
          (item) => item.id !== project.id
        )
      );

      if (editingProjectId === project.id) {
        closeProjectForm();
      }

      setFormSuccess(
        "Project deleted successfully."
      );
    } catch (error) {
      setProjectsError(
        error instanceof Error
          ? error.message
          : "Unable to delete project."
      );
    } finally {
      setBusyProjectId(null);
    }
  }

  // ---------------------------------
  // Loading state
  // ---------------------------------

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white">
        <p className="text-sm text-neutral-500">
          Loading dashboard...
        </p>
      </main>
    );
  }

  if (!username) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white dark:bg-neutral-950">
        <p className="text-sm text-neutral-500">
          Unable to load your admin session.
        </p>
      </main>
    );
  }

  // ---------------------------------
  // Dashboard interface
  // ---------------------------------

  return (
    <main className="min-h-screen bg-white px-5 py-10 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-100 sm:px-8 md:py-14">
      <div className="mx-auto max-w-5xl">

        {/* Navigation */}

        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-6 dark:border-neutral-800">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 transition-colors hover:text-[#004A91] dark:text-neutral-400 dark:hover:text-[#78ACDF]"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className={secondaryButton}
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>

        {/* Dashboard heading */}

        <header className="mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
            Portfolio Administration
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Dashboard
          </h1>

          <p className="mt-4 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
            Welcome back, {username}. Manage your
            portfolio projects and publication status.
          </p>
        </header>

        {/* Statistics */}

        <section className="grid gap-4 sm:grid-cols-3">
          <div className={cardStyle}>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                Total Projects
              </h2>
              <FolderKanban
                size={18}
                className="text-neutral-400"
              />
            </div>

            <p className="mt-5 text-4xl font-semibold tracking-tight">
              {projects.length}
            </p>

            <p className="mt-2 text-xs text-neutral-500">
              Projects stored in PostgreSQL
            </p>
          </div>

          <div className={cardStyle}>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                Published
              </h2>
              <Eye
                size={18}
                className="text-[#004A91] dark:text-[#78ACDF]"
              />
            </div>

            <p className="mt-5 text-4xl font-semibold tracking-tight">
              {publishedCount}
            </p>

            <p className="mt-2 text-xs text-neutral-500">
              Visible on your public portfolio
            </p>
          </div>

          <div className={cardStyle}>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                Drafts
              </h2>
              <EyeOff
                size={18}
                className="text-neutral-400"
              />
            </div>

            <p className="mt-5 text-4xl font-semibold tracking-tight">
              {draftCount}
            </p>

            <p className="mt-2 text-xs text-neutral-500">
              Not visible to public visitors
            </p>
          </div>
        </section>

        {/* Project management */}

        <section className="mt-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Your Projects
              </h2>

              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                Add, edit, publish, and manage your work.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (showProjectForm) {
                  closeProjectForm();
                } else {
                  openCreateForm();
                }
              }}
              disabled={savingProject}
              className={primaryButton}
            >
              {showProjectForm ? (
                "Cancel"
              ) : (
                <>
                  <Plus size={17} />
                  Add New Project
                </>
              )}
            </button>
          </div>

          {/* Feedback messages */}

          {formSuccess && (
            <div
              role="status"
              className="mb-6 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200"
            >
              {formSuccess}
            </div>
          )}

          {projectsError && (
            <div
              role="alert"
              className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
            >
              {projectsError}
            </div>
          )}

          {/* Create / Edit form */}

          {showProjectForm && (
            <form
              onSubmit={handleSaveProject}
              className="mb-8 space-y-6 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 sm:p-8"
            >
              <div className="border-b border-neutral-200 pb-5 dark:border-neutral-800">
                <h3 className="text-xl font-semibold tracking-tight">
                  {editingProjectId !== null
                    ? "Edit Project"
                    : "Add New Project"}
                </h3>

                <p className="mt-2 text-sm text-neutral-500">
                  {editingProjectId !== null
                    ? "Update your project details."
                    : "New projects are saved as drafts."}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="project-title"
                    className="mb-2 block text-sm font-medium"
                  >
                    Project Title
                  </label>

                  <input
                    id="project-title"
                    required
                    minLength={3}
                    maxLength={200}
                    value={projectForm.title}
                    onChange={(event) =>
                      updateField(
                        "title",
                        event.target.value
                      )
                    }
                    className={inputStyle}
                    placeholder="Customer Churn Prediction"
                  />
                </div>

                <div>
                  <label
                    htmlFor="project-slug"
                    className="mb-2 block text-sm font-medium"
                  >
                    Project Slug
                  </label>

                  <input
                    id="project-slug"
                    required
                    minLength={3}
                    maxLength={120}
                    pattern="[a-z0-9]+(-[a-z0-9]+)*"
                    value={projectForm.slug}
                    onChange={(event) =>
                      updateField(
                        "slug",
                        event.target.value
                      )
                    }
                    className={inputStyle}
                    placeholder="customer-churn-prediction"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="project-summary"
                  className="mb-2 block text-sm font-medium"
                >
                  Project Summary
                </label>

                <textarea
                  id="project-summary"
                  required
                  minLength={10}
                  rows={4}
                  value={projectForm.summary}
                  onChange={(event) =>
                    updateField(
                      "summary",
                      event.target.value
                    )
                  }
                  className={inputStyle}
                  placeholder="Describe the problem, methods, and results..."
                />
              </div>

              <div>
                <label
                  htmlFor="project-methods"
                  className="mb-2 block text-sm font-medium"
                >
                  Technologies and Methods
                </label>

                <input
                  id="project-methods"
                  value={projectForm.methods}
                  onChange={(event) =>
                    updateField(
                      "methods",
                      event.target.value
                    )
                  }
                  className={inputStyle}
                  placeholder="Python, Pandas, Scikit-learn"
                />

                <p className="mt-2 text-xs text-neutral-500">
                  Separate technologies with commas.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="project-repository"
                    className="mb-2 block text-sm font-medium"
                  >
                    GitHub Repository (optional)
                  </label>

                  <input
                    id="project-repository"
                    type="url"
                    maxLength={500}
                    value={projectForm.repository_url}
                    onChange={(event) =>
                      updateField(
                        "repository_url",
                        event.target.value
                      )
                    }
                    className={inputStyle}
                    placeholder="https://github.com/..."
                  />
                </div>

                <div>
                  <label
                    htmlFor="project-demo"
                    className="mb-2 block text-sm font-medium"
                  >
                    Live Demo (optional)
                  </label>

                  <input
                    id="project-demo"
                    type="url"
                    maxLength={500}
                    value={projectForm.demo_url}
                    onChange={(event) =>
                      updateField(
                        "demo_url",
                        event.target.value
                      )
                    }
                    className={inputStyle}
                    placeholder="https://..."
                  />
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="text-sm text-red-600 dark:text-red-400"
                >
                  {formError}
                </p>
              )}

              <div className="flex flex-wrap gap-3 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                <button
                  type="submit"
                  disabled={savingProject}
                  className={primaryButton}
                >
                  {savingProject
                    ? "Saving..."
                    : editingProjectId !== null
                      ? "Save Changes"
                      : "Save as Draft"}
                </button>

                <button
                  type="button"
                  onClick={closeProjectForm}
                  disabled={savingProject}
                  className={secondaryButton}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Empty state */}

          {projects.length === 0 && (
            <div className="rounded-xl border border-dashed border-neutral-300 bg-white p-10 text-center dark:border-neutral-700 dark:bg-neutral-900">
              <FolderKanban
                size={28}
                className="mx-auto mb-4 text-neutral-400"
              />

              <h3 className="font-semibold">
                No projects added yet
              </h3>

              <p className="mt-2 text-sm leading-7 text-neutral-500">
                Add your completed machine learning
                projects whenever you are ready.
              </p>
            </div>
          )}

          {/* Project cards */}

          {projects.length > 0 && (
            <div className="space-y-4">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="rounded-xl border border-neutral-200 bg-white p-6 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {project.title}
                    </h3>

                    <span
                      className={
                        project.published
                          ? "rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-[#004A91] dark:border-blue-900 dark:bg-blue-950 dark:text-[#78ACDF]"
                          : "rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                      }
                    >
                      {project.published
                        ? "Published"
                        : "Draft"}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
                    {project.summary}
                  </p>

                  {project.methods.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.methods.map(
                        (method, index) => (
                          <span
                            key={`${method}-${index}`}
                            className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                          >
                            {method}
                          </span>
                        )
                      )}
                    </div>
                  )}

                  <p className="mt-4 break-all text-xs text-neutral-400">
                    Slug: {project.slug}
                  </p>

                  {(project.repository_url ||
                    project.demo_url) && (
                    <div className="mt-4 flex flex-wrap gap-4">
                      {project.repository_url && (
                        <a
                          href={project.repository_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#004A91] hover:underline dark:text-[#78ACDF]"
                        >
                          Repository
                          <ExternalLink size={14} />
                        </a>
                      )}

                      {project.demo_url && (
                        <a
                          href={project.demo_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#004A91] hover:underline dark:text-[#78ACDF]"
                        >
                          Live Demo
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  )}

                  {/* Project actions */}

                  <div className="mt-5 flex flex-wrap gap-3 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                    <button
                      type="button"
                      onClick={() => openEditForm(project)}
                      disabled={
                        busyProjectId !== null ||
                        savingProject
                      }
                      className={secondaryButton}
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleTogglePublish(project)
                      }
                      disabled={
                        busyProjectId !== null ||
                        savingProject
                      }
                      className={
                        project.published
                          ? secondaryButton
                          : primaryButton
                      }
                    >
                      {project.published ? (
                        <EyeOff size={15} />
                      ) : (
                        <Eye size={15} />
                      )}

                      {busyProjectId === project.id
                        ? "Updating..."
                        : project.published
                          ? "Unpublish"
                          : "Publish"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleDeleteProject(project)
                      }
                      disabled={
                        busyProjectId !== null ||
                        savingProject
                      }
                      className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:bg-neutral-900 dark:text-red-400 dark:hover:bg-red-950"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

