import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Atom,
  Calculator,
  ChevronDown,
  FlaskConical,
  Landmark,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal, RevealStagger, RevealItem, revealItemVariants } from "@/components/site/Reveal";
export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses Offered — Sri Medha V Junior College" },
      {
        name: "description",
        content:
          "Explore intermediate programs at Sri Medha V — MPC (IIT-JEE, EAMCET), BiPC (NEET, EAMCET), CEC, MEC and the flagship ACE Programme for CLAT / Law Entrance.",
      },
      { property: "og:title", content: "Courses Offered — Sri Medha V Junior College" },
      {
        property: "og:description",
        content: "MPC, BiPC, CEC, MEC and the flagship ACE Programme for CLAT / Law Entrance.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CoursesPage,
});
const courses = [
  {
    code: "MPC",
    title: "Mathematics, Physics, Chemistry",
    blurb:
      "Engineered for engineering aspirants. A two-year arc that builds first-principles thinking, problem-solving stamina, and exam temperament for India's toughest tests.",
    specs: ["IIT-JEE (Main & Advanced)", "TS EAMCET", "MPC Regular"],
    icon: <Atom className="h-5 w-5" />,
    tint: "from-indigo-500/15 to-sky-400/10",
  },
  {
    code: "BiPC",
    title: "Biology, Physics, Chemistry",
    blurb:
      "For the future doctors and life-sciences researchers. Concept-led teaching with weekly diagnostics, NCERT-deep coverage, and dedicated NEET mock cycles.",
    specs: ["NEET UG", "TS EAMCET (Medical)", "BiPC Regular"],
    icon: <FlaskConical className="h-5 w-5" />,
    tint: "from-emerald-500/15 to-teal-400/10",
  },
  {
    code: "CEC",
    title: "Commerce, Economics, Civics",
    blurb:
      "A broad, modern commerce foundation — taught with current case studies, accounting fundamentals, and a working understanding of how the Indian economy operates.",
    specs: ["Commerce stream", "Foundation for CA / CS / CMA", "Law & policy electives"],
    icon: <Landmark className="h-5 w-5" />,
    tint: "from-amber-500/15 to-rose-400/10",
  },
  {
    code: "MEC",
    title: "Mathematics, Economics, Commerce",
    blurb:
      "The analytical commerce track. Mathematics meets markets — a strong runway into finance, actuarial, data and business undergraduate programs.",
    specs: ["Quantitative commerce", "Foundation for BBA / Eco Hons", "CA / CMA aligned"],
    icon: <Calculator className="h-5 w-5" />,
    tint: "from-fuchsia-500/15 to-purple-400/10",
  },
];
function CoursesPage() {
  return (
    <SiteLayout>
      <Hero />
      <CourseGrid />
      <AceProgramme />
    </SiteLayout>
  );
}
function Hero() {
  return (
    <section className="relative overflow-hidden pb-10 pt-28 sm:pt-32">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, color-mix(in oklab, #1B293F 12%, transparent), transparent 70%)",
        }}
      />
      <div className="container-page text-center">
        <Reveal>
          <div className="eyebrow justify-center">Programs · Intake</div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mx-auto mt-3 max-w-3xl font-display text-[2rem] leading-[1.08] text-primary sm:text-[2.6rem] md:text-[3rem]">
            Five focused programs.
            <br />
            One uncompromising standard.
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-4 max-w-xl text-balance text-[0.88rem] text-muted-foreground sm:text-[0.95rem]">
            Each track is taught by senior mentors with a published syllabus, transparent assessment
            cadence, and an outcome-led calendar.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
function CourseGrid() {
  const [openIdx, setOpenIdx] = useState(0);
  return (
    <section className="py-6 sm:py-8">
      <div className="container-page">
        <RevealStagger className="grid gap-4">
          {courses.map((c, i) => {
            const open = openIdx === i;
            return (
              <RevealItem
                key={c.code}
                variants={revealItemVariants}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-soft"
              >
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-4 text-left sm:p-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${c.tint} text-primary ring-1 ring-inset ring-primary/10`}
                    >
                      {c.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        {c.code}
                      </div>
                      <div className="mt-0.5 truncate font-display text-base font-bold text-primary sm:text-lg">
                        {c.title}
                      </div>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-secondary text-primary"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 border-t border-border px-4 py-5 sm:grid-cols-[1.4fr_1fr] sm:px-5">
                        <p className="text-[0.85rem] leading-relaxed text-muted-foreground">
                          {c.blurb}
                        </p>
                        <div>
                          <div className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                            Specializations
                          </div>
                          <ul className="mt-2.5 space-y-1.5">
                            {c.specs.map((s) => (
                              <li
                                key={s}
                                className="flex items-center gap-2.5 rounded-lg border border-border bg-secondary/40 px-3 py-2 text-[0.8rem] font-medium text-foreground"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
function AceProgramme() {
  return (
    <section className="py-10 sm:py-14">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-primary text-primary-foreground shadow-glow">
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.1]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 0% 0%, white 0%, transparent 35%), radial-gradient(circle at 100% 100%, white 0%, transparent 35%)",
              }}
            />
            <div className="relative grid gap-7 p-5 sm:p-7 md:grid-cols-[1.2fr_1fr] md:p-9">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] backdrop-blur">
                  <Sparkles className="h-3 w-3" />
                  Flagship Programme
                </div>
                <h2 className="mt-4 font-display text-[2rem] leading-[1.05] sm:text-[2.6rem] md:text-[3rem]">
                  The <span className="text-gradient-soft">ACE</span> Programme.
                </h2>
                <p className="mt-4 max-w-lg text-[0.9rem] leading-relaxed text-primary-foreground/80">
                  Our flagship Integrated CLAT Programme is designed for students aspiring to pursue
                  a career in Law. Alongside Intermediate education, students receive structured
                  coaching for CLAT, legal aptitude, logical reasoning, English, current affairs,
                  and mock examinations to prepare for admission into India's top National Law
                  Universities.
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {[
                    "Integrated Intermediate + CLAT curriculum",
                    "Expert mentorship by experienced Law faculty",
                    "Regular CLAT mock tests & legal aptitude practice",
                    "Personal guidance for NLU admissions & counselling",
                  ].map((x) => (
                    <li
                      key={x}
                      className="flex items-start gap-2.5 rounded-lg border border-white/15 bg-white/5 p-3 text-[0.8rem]"
                    >
                      <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/90" />
                      <span className="text-primary-foreground/90">{x}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative max-w-md mx-auto w-full md:max-w-none">
                <div className="grid h-full place-items-center rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur">
                  <div className="text-center">
                    <div className="font-display text-[3.5rem] leading-none tracking-tight sm:text-[4.5rem] text-gradient-soft">
                      ACE
                    </div>
                    <div className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-primary-foreground/70">
                      LAW ENTRANCE PROGRAMME
                    </div>
                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {[
                        { v: "60", l: "SEATS" },
                        { v: "2 Yr", l: "INTEGRATED PROGRAMME" },
                        { v: "NLU", l: "FOCUSED PREPARATION" },
                      ].map((s) => (
                        <div key={s.l}>
                          <div className="font-display text-xl">{s.v}</div>
                          <div className="mt-0.5 text-[0.58rem] uppercase tracking-[0.18em] text-primary-foreground/60">
                            {s.l}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
