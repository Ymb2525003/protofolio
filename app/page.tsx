import Image from "next/image";
import {
  ArrowUpRight,
  Code2,
  Database,
  Layers3,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
  Terminal,
  Users,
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
    label: "Johor Bahru, Malaysia",
    value: "Based in Malaysia",
    href: "https://maps.google.com/?q=Johor%20Bahru%2C%20Malaysia",
    icon: MapPin,
  },
];

const skillGroups = [
  {
    title: "Programming",
    icon: Terminal,
    accent: "from-cyan-300 to-sky-400",
    skills: ["TypeScript", "JavaScript", "Dart", "C++", "HTML/CSS", "SQL"],
  },
  {
    title: "Frameworks",
    icon: Layers3,
    accent: "from-indigo-300 to-cyan-300",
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
    title: "Data & Tools",
    icon: Database,
    accent: "from-emerald-300 to-cyan-300",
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
    title: "AI & IDEs",
    icon: Sparkles,
    accent: "from-fuchsia-300 to-indigo-300",
    skills: ["Cursor AI", "VS Code", "Claude", "Codex"],
  },
  {
    title: "Leadership",
    icon: Users,
    accent: "from-amber-200 to-cyan-300",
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
    name: "AppTracker",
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
      "Internal collaboration and task management platform implementing role-based analytics dashboards and an automatically generated dynamic task calendar.",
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
  { value: "4", label: "Featured Projects" },
  { value: "15+", label: "Modern Technologies" },
  { value: "2027", label: "Expected Graduation" },
];

export default function Home() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#020817] text-slate-100">
      <div className="site-grid pointer-events-none fixed inset-0 -z-30" />
      <div className="soft-vignette pointer-events-none fixed inset-0 -z-20" />
      <div className="dashed-orbit dashed-orbit-one" />
      <div className="dashed-orbit dashed-orbit-two" />
      <div className="dashed-orbit dashed-orbit-three" />

      <Header />

      <section className="mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-6xl grid-cols-1 items-center gap-14 px-5 pb-20 pt-20 sm:px-8 lg:grid-cols-[1.14fr_0.86fr] lg:px-6 lg:pt-12">
        <div className="relative z-10 min-w-0">
          <div className="reveal-up inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100 shadow-[0_0_40px_rgba(34,211,238,0.12)] backdrop-blur">
            <Sparkles className="h-4 w-4 shrink-0 text-cyan-300" />
            <span className="truncate">Software Engineering student at UTM</span>
          </div>

          <h1 className="reveal-up reveal-up-delay-1 mt-8 max-w-4xl text-[clamp(2.75rem,5.2vw,3.9rem)] font-black leading-[0.98] tracking-[0] text-white">
            Yaseen Mohamed Barakat Ahmed
          </h1>

          <p className="reveal-up reveal-up-delay-2 mt-7 text-xl font-bold leading-8 text-slate-300 sm:text-2xl">
            Full-Stack Software Engineer
          </p>

          <div className="reveal-up reveal-up-delay-2 mt-5 h-8 overflow-hidden text-lg font-bold text-cyan-300 sm:text-xl">
            <span className="typing-line">Next.js | TypeScript | Flutter</span>
          </div>

          <p className="reveal-up reveal-up-delay-3 mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Software Engineering student at Universiti Teknologi Malaysia
            (UTM), passionate about building robust web and mobile applications
            using Next.js, TypeScript, and modern backend ecosystems.
          </p>

          <div className="reveal-up reveal-up-delay-3 mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-[0_18px_50px_rgba(34,211,238,0.28)] transition hover:-translate-y-1 hover:bg-cyan-200"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/Ymb2525003"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-bold text-slate-200 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/40 hover:text-cyan-200"
            >
              <Code2 className="h-4 w-4" />
              GitHub
            </a>
          </div>

          <div className="reveal-up reveal-up-delay-3 mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border-l border-cyan-300/35 bg-white/[0.035] px-4 py-4 backdrop-blur"
              >
                <p className="text-2xl font-black leading-7 text-white">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase leading-5 text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal-up reveal-up-delay-2 relative mx-auto flex w-full max-w-[29rem] justify-center lg:justify-end">
          <HeroFigure />
          <div className="profile-glow relative w-full max-w-[25rem] rounded-[1.4rem] border border-cyan-200/18 bg-white/[0.06] p-2 shadow-[0_30px_120px_rgba(34,211,238,0.14)] backdrop-blur-xl">
            <div className="relative aspect-[0.82] overflow-hidden rounded-[1rem] bg-slate-950">
              <Image
                src="/professional-picture.jpeg"
                alt="Portrait of Yaseen Mohamed Barakat Ahmed"
                fill
                priority
                sizes="(min-width: 1024px) 400px, 86vw"
                className="scale-[1.02] object-cover object-[50%_35%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-[#020817]/18 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/72 px-3 py-1.5 text-xs font-bold text-slate-100 ring-1 ring-white/15 backdrop-blur">
                  <MapPin className="h-3.5 w-3.5 text-cyan-300" />
                  Johor Bahru
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/72 px-3 py-1.5 text-xs font-bold text-slate-100 ring-1 ring-white/15 backdrop-blur">
                  <Rocket className="h-3.5 w-3.5 text-cyan-300" />
                  UTM Software Engineering
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-10 sm:px-8 lg:px-6">
        <div className="grid gap-3 sm:grid-cols-3">
          {contactLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="group min-w-0 rounded-lg border border-white/10 bg-white/[0.045] p-4 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-300/[0.08]"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cyan-300/10 text-cyan-300 ring-1 ring-cyan-300/25">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white">
                      {item.label}
                    </p>
                    <p className="mt-1 break-words text-sm leading-5 text-slate-400">
                      {item.value}
                    </p>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <SectionShell
        eyebrow="Experience"
        title="Leadership that shows ownership beyond the code editor."
        description="Community work, product ownership, and team delivery all reinforce the way Yaseen approaches software: organized, useful, and reliable."
        id="experience"
      >
        <div className="grid gap-4">
          {leadership.map((item, index) => (
            <article
              key={`${item.organization}-${item.role}`}
              className="group grid gap-4 rounded-lg border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.07] md:grid-cols-[auto_1fr_auto] md:items-center"
            >
              <div className="grid h-12 w-12 place-items-center rounded-full border border-cyan-300/25 bg-cyan-300/10 font-mono text-sm font-bold text-cyan-200">
                0{index + 1}
              </div>
              <div className="min-w-0">
                <h3 className="text-xl font-black leading-7 text-white">
                  {item.organization}
                </h3>
                <p className="mt-1 text-base leading-7 text-slate-400">
                  {item.role}
                </p>
              </div>
              <p className="w-fit rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-sm font-bold text-cyan-100">
                {item.date}
              </p>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        eyebrow="Projects"
        title="Full-stack products with real workflows, dashboards, and data."
        description="Each card highlights the product outcome first, then the technologies behind the delivery."
        id="projects"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="project-card group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] p-6 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.07]"
            >
              <div className="absolute right-0 top-0 h-32 w-32 bg-gradient-to-bl from-cyan-300/18 to-transparent" />
              <div className="relative flex min-w-0 items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-sm font-bold text-cyan-300">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 text-2xl font-black leading-8 text-white">
                    {project.name}
                  </h3>
                </div>
                <span className="shrink-0 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-100">
                  {project.metric}
                </span>
              </div>
              <p className="relative mt-6 text-base leading-8 text-slate-400">
                {project.summary}
              </p>
              <div className="relative mt-6 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-slate-950/55 px-3 py-1.5 text-xs font-bold text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-cyan-200"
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
        eyebrow="Skills"
        title="A focused technical stack for polished software products."
        description="The skill system is grouped by how recruiters scan portfolios: programming, frameworks, databases, AI tools, and collaboration."
        id="skills"
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <article
                key={group.title}
                className="rounded-lg border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-white/[0.07]"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${group.accent} text-slate-950`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-black text-white">
                    {group.title}
                  </h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-slate-950/55 px-3 py-1.5 text-sm font-semibold text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </SectionShell>

      <section className="mx-auto w-full max-w-6xl px-5 pb-28 pt-4 sm:px-8 lg:px-6">
        <div className="relative overflow-hidden rounded-lg border border-cyan-300/20 bg-cyan-300/[0.08] p-6 shadow-[0_30px_100px_rgba(34,211,238,0.08)] backdrop-blur sm:p-8 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-8">
          <div className="absolute right-0 top-0 h-36 w-36 bg-cyan-300/15 blur-3xl" />
          <div className="relative">
            <p className="text-sm font-black uppercase text-cyan-300">
              Recruiter-ready portfolio
            </p>
            <h2 className="mt-3 max-w-3xl text-2xl font-black leading-9 text-white sm:text-3xl">
              Building reliable products with sharp UI, typed systems, and
              collaborative engineering discipline.
            </h2>
          </div>
          <a
            href="mailto:yaseenmb252003@gmail.com"
            className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-cyan-100 lg:mt-0"
          >
            <Mail className="h-4 w-4" />
            Contact Yaseen
          </a>
        </div>
      </section>

      <BottomDock />
    </main>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-t border-cyan-400/70 bg-[#020817]/70 backdrop-blur-2xl">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-6">
        <a href="#" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-sm font-black text-cyan-200">
            YB
          </span>
          <span className="hidden truncate text-sm font-black text-white sm:block">
            Yaseen Mohamed Barakat
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.045] p-1 text-sm font-bold text-slate-300 shadow-[0_12px_45px_rgba(2,8,23,0.35)] md:flex">
          {["Experience", "Projects", "Skills"].map((item) => (
            <a
              key={item}
              className="rounded-full px-4 py-2 transition hover:bg-cyan-300/10 hover:text-cyan-200"
              href={`#${item.toLowerCase()}`}
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="mailto:yaseenmb252003@gmail.com"
          className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-2 text-sm font-extrabold text-slate-950 shadow-[0_12px_40px_rgba(34,211,238,0.22)] transition hover:bg-cyan-200"
        >
          <Mail className="h-4 w-4" />
          <span className="hidden sm:inline">Contact</span>
        </a>
      </div>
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
    <section
      id={id}
      className="scroll-mt-24 mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 lg:px-6"
    >
      <div className="mb-9 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <p className="text-sm font-black uppercase text-cyan-300">
            {eyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-black leading-10 text-white sm:text-4xl">
            {title}
          </h2>
        </div>
        <p className="max-w-2xl text-base leading-8 text-slate-400 lg:justify-self-end">
          {description}
        </p>
      </div>
      {children}
    </section>
  );
}

function HeroFigure() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
      <div className="hero-ring hero-ring-one" />
      <div className="hero-ring hero-ring-two" />
      <svg
        className="absolute h-[27rem] w-[27rem] text-cyan-300/30"
        viewBox="0 0 420 420"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="signal-line"
          d="M48 248C104 180 156 146 212 146C282 146 320 190 372 248"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          className="signal-line"
          d="M78 306C126 268 164 252 214 252C264 252 306 270 342 306"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="212" cy="146" r="5" fill="currentColor" />
        <circle cx="342" cy="306" r="5" fill="currentColor" />
        <circle cx="78" cy="306" r="5" fill="currentColor" />
      </svg>
    </div>
  );
}

function BottomDock() {
  return (
    <div className="fixed bottom-5 left-1/2 z-50 hidden -translate-x-1/2 rounded-full border border-white/10 bg-[#071224]/88 p-2 shadow-[0_18px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl xl:flex">
      {contactLinks.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
            className="grid h-11 w-11 place-items-center rounded-full text-slate-400 transition hover:bg-cyan-300 hover:text-slate-950"
            aria-label={item.label}
          >
            <Icon className="h-5 w-5" />
          </a>
        );
      })}
    </div>
  );
}
