
import {
  GraduationCap,
  BriefcaseBusiness,
  Target,
  Download,
  ArrowUpRight,
} from "lucide-react";

const aboutDetails = [
  {
    label: "EDUCATION",
    title: "Midlands State University",
    description:
      "Bachelor of Commerce Honours Degree in Data Science and Informatics.",
    extra: "2025–2029 · Expected graduation",
    icon: GraduationCap,
  },
  {
    label: "CAREER OBJECTIVE",
    title: "Industrial Attachment",
    description:
      "Applying my technical skills to real world projects while gaining practical industry experience in Data Science, AI/ML, Analytics and Software Engineering.",
    icon: BriefcaseBusiness,
  },
  {
    label: "PROFESSIONAL FOCUS",
    title: "Data Driven Problem Solving",
    description:
     "Leveraging data,intelligent systems and software engineering to solve real world challenges and deliver meaningful solutions.",
    icon: Target,
  },
];

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-28 border-t border-theme pt-12 pb-14 md:pt-14 md:pb-16"
    >
      <div className="grid items-start gap-10 md:grid-cols-2 md:gap-12">

        {/* LEFT: ABOUT CONTENT */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
            ABOUT ME
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl lg:text-[42px]">
            Building practical solutions through data
            and technology.
          </h2>

          <div className="mt-7 space-y-5 text-base leading-8 text-secondary">
            <p>
              I am currently pursuing a Bachelor of Commerce Honours Degree in Data Science and Informatics at Midlands State University,
               where I am building a strong foundation in data analysis, intelligent systems and software development.
            </p>

            <p>
              Driven by curiosity and a passion for problem solving,I enjoy exploring how data and technology can address real world challenges.
              My interests span Machine Learning,Artificial Intelligence, Data Analytics and Software Engineering, with a focus on turning knowledge into practical solutions.
            </p>

            <p>
             I am seeking an industrial attachment opportunity where I can apply my technical skills,
              contribute to meaningful projects,collaborate with experienced professionals and continue growing as a technology professional.
            </p>
          </div>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/resume.pdf"
              download
              className="interactive-button-filled inline-flex items-center gap-2 rounded-lg border border-[#111111] bg-[#111111] px-5 py-3 text-sm font-semibold text-white dark:border-white dark:bg-white dark:text-black"
            >
              <Download size={17} />
              Download CV
            </a>

            <a
              href="#contact"
              className="interactive-button inline-flex items-center gap-2 rounded-lg border border-theme bg-surface px-5 py-3 text-sm font-semibold text-primary"
            >
              Get in Touch
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        {/* RIGHT: INFORMATION CARDS */}
        <div className="space-y-3">
          {aboutDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-xl border border-theme bg-surface p-6"
              >
                <div className="flex items-start gap-4">

                  {/* ICON */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-theme bg-surface-soft">
                    <Icon
                      size={19}
                      strokeWidth={1.7}
                      className="text-secondary"
                    />
                  </div>

                  {/* CARD CONTENT */}
                  <div className="min-w-0">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-secondary">
                      {item.label}
                    </p>

                    <h3 className="text-sm font-semibold text-primary">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-secondary">
                      {item.description}
                    </p>

                    {item.extra && (
                      <p className="mt-2 text-xs font-medium text-secondary">
                        {item.extra}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
