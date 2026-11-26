import {
  Award,
  ArrowUpRight,
  ExternalLink,
  FileText,
} from "lucide-react";

type Certificate = {
  id: string;
  title: string;
  issuer: string;
  category: string;
  issued: string;
  description: string;
  file: string;
  credentialUrl?: string;
};

const certificates: Certificate[] = [
  {
    id: "gci-world-2026",
    title: "GCI World April 2026",
    issuer:
      "Matsuo-Iwasawa Laboratory · The University of Tokyo",
    category: "Data Science",
    issued: "31 August 2026",
    description:
      "Completed coursework covering foundational data science theory and implementation, including the final assessment.",
    file: "/certificates/gci-world-data-science.pdf",
  },
  {
    id: "ibm-machine-learning",
    title:
      "Machine Learning with Python: Build Real-World ML Models",
    issuer: "IBM · Coursera",
    category: "Machine Learning",
    issued: "20 November 2026",
    description:
      "Completed an IBM-authorized course focused on building machine learning models using Python.",
    file: "/certificates/ibm-machine-learning-python.pdf",
    credentialUrl:
      "https://coursera.org/verify/4JSKXK8WFEHX",
  },
];

export function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-28 border-t border-theme py-14 md:py-16"
    >
      {/* SECTION HEADING */}
      <div className="mb-9 max-w-3xl">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
          PROFESSIONAL DEVELOPMENT
        </p>

        <h2 className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
          Certifications & Credentials
        </h2>

        <p className="mt-4 text-base leading-8 text-secondary">
          I believe learning becomes more valuable when it can be
          applied to real world challenges.Through professional
          courses, certifications and independent learning, I
          continuously expand my technical knowledge and strengthen
          my practical skills across Data Science, Artificial
          Intelligence, Machine Learning and Software Engineering.
        </p>
      </div>

      {/* CERTIFICATE CARDS */}
      <div className="grid items-stretch gap-5 md:grid-cols-2">
        {certificates.map((cert) => (
          <article
            key={cert.id}
            className="group flex min-w-0 flex-col rounded-xl border border-theme bg-surface p-6 transition-colors duration-200 hover:border-[#004A91] dark:hover:border-[#78ACDF] sm:p-7"
          >
            {/* CARD HEADER */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-theme bg-surface-soft">
                <Award
                  size={23}
                  strokeWidth={1.7}
                  className="text-secondary transition-colors group-hover:text-[#004A91] dark:group-hover:text-[#78ACDF]"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">
                  {cert.category}
                </p>

                <h3 className="text-lg font-semibold leading-7 tracking-tight text-primary">
                  {cert.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-secondary">
                  {cert.issuer}
                </p>

                <p className="mt-2 text-xs text-secondary">
                  Issued {cert.issued}
                </p>
              </div>
            </div>

            {/* CERTIFICATE DESCRIPTION */}
            <p className="mt-5 flex-1 text-sm leading-7 text-secondary">
              {cert.description}
            </p>

            {/* CERTIFICATE LINKS */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-theme pt-5">
              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-link inline-flex items-center gap-2 text-sm font-semibold text-primary"
                aria-label={`View certificate: ${cert.title}`}
              >
                <FileText size={17} />
                View Certificate
                <ArrowUpRight size={15} />
              </a>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-link inline-flex items-center gap-2 text-sm font-semibold text-primary"
                  aria-label={`Verify credential: ${cert.title}`}
                >
                  <ExternalLink size={17} />
                  Verify Credential
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}