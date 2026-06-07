import Image from "next/image";
import {
  ArrowUpRight,
  Code2,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

const contactLinks = [
  {
    label: "Email",
    value: "yaseenmb252003@gmail.com",
    href: "mailto:yaseenmb252003@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/Ymb2525003",
    href: "https://github.com/Ymb2525003",
    icon: Code2,
  },
  {
    label: "Location",
    value: "Johor Bahru, Malaysia",
    href: "https://maps.google.com/?q=Johor%20Bahru%2C%20Malaysia",
    icon: MapPin,
  },
];

const skillGroups = [
  {
    title: "Programming Languages",
    accent: "from-sky-500 to-indigo-500",
    skills: ["TypeScript", "JavaScript", "Dart", "C++", "HTML/CSS", "SQL"],
  },
  {
    title: "Frameworks & Libraries",
    accent: "from-indigo-500 to-violet-500",
    skills: [
      "Next.js",
      "React JS",
      "Node.js",
      "Express.js",
      "Flutter",
      "Provider",
      "Tailwind CSS",
    ],
  },
  {
    title: "Tools & Databases",
    accent: "from-cyan-500 to-sky-500",
    skills: [
      "MongoDB",
      "Cloud Firestore",
      "Firebase Auth",
      "Git",
      "GitHub",
      "Vercel",
      "Zod",
      "Vitest",
    ],
  },
  {
    title: "AI Assistants & IDEs",
    accent: "from-fuchsia-500 to-indigo-500",
    skills: ["Cursor AI", "VS Code", "Claude", "Codex"],
  },
  {
    title: "Soft Skills",
    accent: "from-emerald-500 to-cyan-500",
    skills: [
      "Team Leadership",
      "Public Outreach",
      "Project Management",
      "Cross-cultural Communication",
    ],
  },
];

const projects = [
  {
    name: "Farage Fitness",
    stack: ["Next.js", "TypeScript", "Tailwind", "MongoDB", "Zod", "Vitest"],
    summary:
      "Coach-led full-stack meal-plan management web app with secure HTTP-only sessions, coach-client dashboards, and Vercel cron jobs for subscription tracking.",
    href: "https://github.com/Ymb2525003",
    metric: "Secure sessions",
  },
  {
    name: "Nobatia E-Commerce",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Firebase",
      "Cloud Firestore",
      "Vercel",
    ],
    summary:
      "Production-ready full-stack dessert ordering platform for authentic Sudanese and Egyptian rice pudding, featuring role-protected admin dashboards and analytics summaries.",
    href: "https://github.com/Ymb2525003",
    metric: "Admin analytics",
  },
  {
    name: "AppTracker (MAP Group Project)",
    stack: [
      "Flutter",
      "Dart",
      "Cloud Firestore",
      "Firebase Auth",
      "Provider",
      "MVVM",
    ],
    summary:
      "Mobile pharmacy stock-tracking application with multi-role accessibility, inventory CRUD, barcode medicine lookup, and offline persistence.",
    href: "https://github.com/Ymb2525003",
    metric: "Offline ready",
  },
  {
    name: "ISS Team Space",
    stack: ["Next.js", "TypeScript", "Tailwind", "MongoDB", "Radix UI"],
    summary:
      "Internal team collaboration and task management platform implementing role-based analytics dashboards and an automatically generated dynamic task calendar.",
    href: "https://github.com/Ymb2525003",
    metric: "Role dashboards",
  },
];

const leadership = [
  {
    organization: "Nexus Community Software (UTM)",
    role: "Head of Outreach Department",
    date: "Jan. 2026 - Present",
  },
  {
    organization: "iss-space (ISS Team Space)",
    role: "Core Full-Stack Developer & Admin",
    date: "Apr. 2026",
  },
  {
    organization: "ISS Sudan (UTM)",
    role: "Active Member",
    date: "Oct. 2025 - Present",
  },
];

const stats = [
  { value: "4", label: "Featured builds" },
  { value: "15+", label: "Core technologies" },
  { value: "2027", label: "Expected graduation" },
];

export default function Home() {
  return (
    <main className="relative isolate overflow-hidden">
      <div className="tech-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px]" />
      <div className="pointer-events-none absolute left-[7%] top-28 -z-10 h-64 w-64 rounded-full bg-cyan-200/40 blur-3xl" />
      <div className="pointer-events-none absolute right-[8%] top-12 -z-10 h-72 w-72 rounded-full bg-indigo-200/45 blur-3xl" />

      <Header />

      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:px-10 lg:pb-20 lg:pt-16">
        <div className="flex min-w-0 flex-col justify-center">
          <div className="reveal-up inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            Software Engineering Student at UTM
          </div>

          <h1 className="reveal-up reveal-up-delay-1 mt-8 max-w-5xl text-4xl font-semibold leading-[1.04] tracking-[0] text-slate-950 sm:text-5xl lg:text-6xl">
            YASEEN MOHAMED BARAKAT AHMED
          </h1>

          <p className="reveal-up reveal-up-delay-2 mt-6 max-w-2xl text-xl font-medium leading-8 text-indigo-700 sm:text-2xl">
            Full-Stack Software Engineer
          </p>

          <p className="reveal-up reveal-up-delay-2 mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Software Engineering student at Universiti Teknologi Malaysia
            (UTM). Passionate about building robust web and mobile applications
            using Next.js, TypeScript, and modern backend ecosystems.
          </p>

          <div className="reveal-up reveal-up-delay-3 mt-8 grid gap-3 sm:grid-cols-2">
            {contactLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`group min-w-0 rounded-lg border border-slate-200 bg-white/85 p-4 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-soft-blue ${
                    item.label === "Email" ? "sm:col-span-2" : ""
                  }`}
                  target={item.label === "Email" ? undefined : "_blank"}
                  rel={item.label === "Email" ? undefined : "noreferrer"}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Icon className="h-4 w-4 shrink-0 text-indigo-600" />
                    {item.label}
                  </div>
                  <p className="mt-2 min-w-0 break-words text-sm leading-6 text-slate-600">
                    {item.value}
                  </p>
                </a>
              );
            })}
          </div>
        </div>

        <div className="reveal-up reveal-up-delay-2 relative mx-auto flex w-full max-w-xl items-center justify-center lg:justify-end">
          <TechFigure />
          <div className="relative w-full max-w-md">
            <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full border border-cyan-300/70" />
            <div className="absolute -bottom-5 -right-5 h-28 w-28 rounded-full border border-indigo-300/70" />
            <div className="relative overflow-hidden rounded-lg border border-white bg-slate-950 p-2 shadow-soft-blue">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-slate-900">
                <Image
                  src="/professional-picture.jpeg"
                  alt="Portrait of Yaseen Mohamed Barakat Ahmed"
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 86vw"
                  className="object-cover object-[50%_35%]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-5">
                  <div className="inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase text-slate-950">
                    Open to software roles
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-7 left-6 right-6 grid grid-cols-3 gap-2 rounded-lg border border-slate-200 bg-white/95 p-3 shadow-soft-blue backdrop-blur">
              {stats.map((stat) => (
                <div key={stat.label} className="min-w-0 text-center">
                  <p className="text-lg font-semibold text-slate-950">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-4 text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionShell
        eyebrow="Technical range"
        title="A modern full-stack toolkit with product-minded collaboration."
        description="Organized for fast scanning by recruiters and engineering teams, with each cluster showing the depth behind the portfolio."
        id="skills"
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-soft-blue"
            >
              <div
                className={`h-1.5 w-16 rounded-full bg-gradient-to-r ${group.accent}`}
              />
              <h3 className="mt-5 text-lg font-semibold text-slate-950">
                {group.title}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Featured projects"
        title="Production-style builds across web, mobile, databases, and dashboards."
        description="Each project is presented with a clear product outcome, concise stack tags, and a direct code action."
        id="projects"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="group relative overflow-hidden rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-soft-blue"
            >
              <div className="absolute right-0 top-0 h-24 w-24 bg-gradient-to-bl from-indigo-100 to-transparent" />
              <div className="relative flex min-w-0 items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-sm text-indigo-600">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold leading-8 text-slate-950">
                    {project.name}
                  </h3>
                </div>
                <span className="shrink-0 rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800">
                  {project.metric}
                </span>
              </div>
              <p className="relative mt-5 text-base leading-8 text-slate-600">
                {project.summary}
              </p>
              <div className="relative mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="relative mt-7 inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                <Code2 className="h-4 w-4" />
                GitHub Code Link
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Experience & leadership"
        title="Trusted in student communities, product teams, and technical delivery."
        description="A concise timeline showing leadership, ownership, and ongoing community engagement at UTM."
        id="experience"
      >
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="space-y-4">
            {leadership.map((item) => (
              <article
                key={`${item.organization}-${item.role}`}
                className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50/70 p-5 sm:grid-cols-[1fr_auto]"
              >
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-slate-950">
                    {item.organization}
                  </h3>
                  <p className="mt-2 text-base leading-7 text-slate-600">
                    {item.role}
                  </p>
                </div>
                <p className="w-fit rounded-full border border-indigo-200 bg-white px-3 py-1 text-sm font-semibold text-indigo-700 sm:justify-self-end">
                  {item.date}
                </p>
              </article>
            ))}
          </div>
        </div>
      </SectionShell>

      <section className="mx-auto w-full max-w-7xl px-5 pb-12 sm:px-8 lg:px-10">
        <div className="grid gap-5 rounded-lg bg-slate-950 p-6 text-white shadow-soft-blue sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-cyan-300">
              Recruiter-ready portfolio
            </p>
            <h2 className="mt-3 max-w-3xl text-2xl font-semibold leading-9 sm:text-3xl">
              Building reliable products with sharp UI, typed systems, and
              collaborative engineering discipline.
            </h2>
          </div>
          <a
            href="mailto:yaseenmb252003@gmail.com"
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100"
          >
            <Mail className="h-4 w-4" />
            Contact Yaseen
          </a>
        </div>
      </section>
    </main>
  );
}

function Header() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <a href="#" className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-sm font-bold text-white">
          YB
        </span>
        <span className="hidden text-sm font-semibold text-slate-700 sm:block">
          Yaseen Barakat
        </span>
      </a>
      <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
        <a className="transition hover:text-indigo-700" href="#skills">
          Skills
        </a>
        <a className="transition hover:text-indigo-700" href="#projects">
          Projects
        </a>
        <a className="transition hover:text-indigo-700" href="#experience">
          Experience
        </a>
      </nav>
      <a
        href="mailto:yaseenmb252003@gmail.com"
        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-indigo-200 hover:text-indigo-700"
      >
        <Mail className="h-4 w-4" />
        <span className="hidden sm:inline">Contact</span>
      </a>
    </header>
  );
}

function SectionShell({
  eyebrow,
  title,
  description,
  id,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
      <div className="mb-8 grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <p className="text-sm font-semibold uppercase text-indigo-600">
            {eyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-10 text-slate-950 sm:text-4xl">
            {title}
          </h2>
        </div>
        <p className="max-w-2xl text-base leading-8 text-slate-600 lg:justify-self-end">
          {description}
        </p>
      </div>
      {children}
    </section>
  );
}

function TechFigure() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
      <div className="aurora-ring absolute h-72 w-72 rounded-full border border-indigo-300/60" />
      <div className="aurora-ring absolute h-96 w-96 rounded-full border border-cyan-300/40" />
      <div className="aurora-ring absolute h-[30rem] w-[30rem] rounded-full border border-slate-300/40" />
      <svg
        className="absolute h-[27rem] w-[27rem] text-indigo-500/45"
        viewBox="0 0 420 420"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="signal-line"
          d="M60 220C106 156 150 125 210 125C286 125 323 178 360 220"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          className="signal-line"
          d="M72 282C120 248 158 234 210 234C267 234 304 251 348 282"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="210" cy="125" r="5" fill="currentColor" />
        <circle cx="348" cy="282" r="5" fill="currentColor" />
        <circle cx="72" cy="282" r="5" fill="currentColor" />
      </svg>
    </div>
  );
}
