import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  ArrowRight,
  Award,
  Calendar,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Stethoscope,
  Target,
  Telescope,
  Trophy,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BookVisitModal } from "@/components/site/BookVisitModal";
import { Reveal, RevealStagger, RevealItem, revealItemVariants } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import campusHero from "@/assets/campus-hero.jpg";
import directorFemale from "@/assets/director-female.png";
import directorMale from "@/assets/director-male.png";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sri Medha V Junior College — A Culture of Excellence" },
      {
        name: "description",
        content:
          "Discover Sri Medha V Junior College — premium intermediate education in MPC, BiPC, CEC, MEC and an industry-leading ACE programme for CLAT / Law Entrance.",
      },
      { property: "og:title", content: "Sri Medha V Junior College" },
      {
        property: "og:description",
        content: "Where rigour meets care. Shaping the next generation of confident achievers.",
      },
    ],
  }),
  component: AboutPage,
});
const easeOut = [0.22, 1, 0.36, 1];
function AboutPage() {
  const [open, setOpen] = useState(false);
  return (
    <SiteLayout>
      <Hero onBook={() => setOpen(true)} />
      <Intro />
      <Stats />
      <Achievements />
      <Contact />
      <BookVisitModal open={open} onOpenChange={setOpen} />
    </SiteLayout>
  );
}
function Hero({ onBook }) {
  return (
    <section className="relative isolate flex min-h-[60vh] sm:min-h-[75vh] md:min-h-[100svh] items-center md:items-end overflow-hidden bg-primary">
      <motion.img
        src={campusHero}
        alt="Sri Medha V Junior College campus"
        width={1920}
        height={1280}
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: easeOut }}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, #1B293F 55%, transparent) 0%, color-mix(in oklab, #1B293F 35%, transparent) 35%, color-mix(in oklab, #1B293F 78%, transparent) 100%)",
        }}
      />

      <motion.img
        src={directorFemale}
        alt="Director — Smt. Lakshmi Devi"
        width={768}
        height={1024}
        initial={{ opacity: 0, x: -40, y: 30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1.1, delay: 0.6, ease: easeOut }}
        className="pointer-events-none absolute bottom-0 left-0 z-10 h-[32vh] w-auto max-w-[42vw] origin-bottom-left object-contain object-bottom drop-shadow-[0_30px_50px_rgba(0,0,0,0.45)] sm:h-[68vh] sm:max-w-[34vw] md:h-[78vh] md:max-w-[28vw]"
      />
      <motion.img
        src={directorMale}
        alt="Director — Sri Venkat Rao"
        width={768}
        height={1024}
        initial={{ opacity: 0, x: 40, y: 30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1.1, delay: 0.6, ease: easeOut }}
        className="pointer-events-none absolute bottom-0 right-0 z-10 h-[32vh] w-auto max-w-[42vw] origin-bottom-right scale-x-[-1] object-contain object-bottom drop-shadow-[0_30px_50px_rgba(0,0,0,0.45)] sm:h-[68vh] sm:max-w-[34vw] md:h-[78vh] md:max-w-[28vw]"
      />

      <div className="container-page relative z-20 pt-20 pb-56 md:pb-24 md:pt-28 sm:py-20">
        <div className="mx-auto max-w-2xl text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.0, ease: easeOut }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] backdrop-blur-md"
          >
            <Sparkles className="h-3 w-3" />
            Admissions Open
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 1.15, ease: easeOut }}
            className="text-balance font-display text-[1.75rem] leading-[1.08] sm:text-4xl md:text-6xl lg:text-7xl"
          >
            Where discipline meets <em className="text-gradient-soft not-italic">distinction.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.55, ease: easeOut }}
            className="mx-auto mt-4 max-w-lg text-balance text-[0.86rem] leading-relaxed text-white/80"
          >
            Sri Medha V Junior College prepares students for India's most competitive examinations
            with rigour, warmth, and an unwavering commitment to character.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 1.95, ease: easeOut }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              onClick={onBook}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[0.85rem] font-semibold text-primary shadow-[0_10px_40px_-10px_rgba(0,0,0,0.45)] transition-all hover:translate-y-[-2px] hover:shadow-[0_18px_50px_-12px_rgba(0,0,0,0.5)]"
            >
              <Calendar className="h-4 w-4" />
              Book a Campus Visit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
function Intro() {
  return (
    <section className="relative py-10 sm:py-14">
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="eyebrow">Hyderabad</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-2.5 font-display text-[1.6rem] leading-[1.12] text-primary sm:text-[2rem] md:text-[2.4rem]">
              A junior college built on care, craft and conviction.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 max-w-2xl text-[0.86rem] leading-relaxed text-muted-foreground">
              For over a decade and a half, Sri Medha V has guided students from across Telangana
              into India's leading institutes — IITs, NITs, AIIMS, and top commerce schools. We do
              this through small batches, deeply involved mentors, and a calendar that respects both
              ambition and adolescence.
            </p>
          </Reveal>

          <RevealStagger className="mt-6 grid gap-3.5 sm:grid-cols-2">
            <PillarCard
              icon={<Telescope className="h-4 w-4" />}
              title="Vision"
              body="To be South India's most trusted junior college — known for the depth of our teaching and the character of our graduates."
            />
            <PillarCard
              icon={<Target className="h-4 w-4" />}
              title="Mission"
              body="Build a measured, personal learning experience where every student is known, stretched, and supported toward their finest result."
            />
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
function PillarCard({ icon, title, body }) {
  return (
    <RevealItem
      variants={revealItemVariants}
      className="group rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="mb-2.5 grid h-8 w-8 place-items-center rounded-lg bg-primary/8 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {icon}
      </div>
      <div className="font-display text-base text-primary">{title}</div>
      <p className="mt-1 text-[0.78rem] leading-relaxed text-muted-foreground">{body}</p>
    </RevealItem>
  );
}
function Stats() {
  const items = [
    { v: 17, s: "+", l: "Years of Excellence" },
    { v: 12500, s: "+", l: "Students Mentored" },
    { v: 4800, s: "+", l: "Successful Alumni" },
    { v: 96, s: "%", l: "Achievement Rate" },
  ];
  return (
    <section className="relative pb-10 sm:pb-14">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[1.5rem] bg-primary px-5 py-7 text-primary-foreground sm:px-8 sm:py-9">
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 0%, white 0%, transparent 40%), radial-gradient(circle at 80% 100%, white 0%, transparent 40%)",
            }}
          />
          <RevealStagger className="relative grid gap-5 grid-cols-2 lg:grid-cols-4">
            {items.map((it) => (
              <RevealItem
                key={it.l}
                variants={revealItemVariants}
                className="text-center sm:text-left"
              >
                <div className="font-display text-[1.85rem] leading-none tracking-tight sm:text-[2.25rem]">
                  <Counter to={it.v} suffix={it.s} />
                </div>
                <div className="mt-1.5 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-primary-foreground/70">
                  {it.l}
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
const ach = [
  {
    name: "Vivaan Patel",
    exam: "JEE Main",
    rank: "AIR 312",
    score: "99.8 %ile",
    category: "IIT / JEE",
    initials: "VP",
    tint: "from-amber-400 to-rose-400",
  },
  {
    name: "Diya Nair",
    exam: "NEET UG",
    rank: "AIR 489",
    score: "692 / 720",
    category: "NEET",
    initials: "DN",
    tint: "from-rose-400 to-pink-500",
  },
  {
    name: "Aanya Iyer",
    exam: "District Topper",
    rank: "Rank 1",
    score: "989 / 1000",
    category: "DISTRICT",
    initials: "AI",
    tint: "from-emerald-400 to-teal-500",
  },
  {
    name: "Ishaan Gupta",
    exam: "JEE Main",
    rank: "AIR 540",
    score: "99.6 %ile",
    category: "IIT / JEE",
    initials: "IG",
    tint: "from-yellow-400 to-amber-500",
  },
  {
    name: "Arjun Krishnan",
    exam: "NEET UG",
    rank: "AIR 220",
    score: "698 / 720",
    category: "NEET",
    initials: "AK",
    tint: "from-fuchsia-400 to-purple-500",
  },
  {
    name: "Meera Joshi",
    exam: "District Topper",
    rank: "Rank 2",
    score: "972 / 1000",
    category: "DISTRICT",
    initials: "MJ",
    tint: "from-lime-400 to-emerald-500",
  },
  {
    name: "Aarav Reddy",
    exam: "JEE Advanced",
    rank: "AIR 47",
    score: "99.9 %ile",
    category: "IIT / JEE",
    initials: "AR",
    tint: "from-orange-400 to-rose-500",
  },
  {
    name: "Ishita Verma",
    exam: "NEET UG",
    rank: "AIR 112",
    score: "705 / 720",
    category: "NEET",
    initials: "IV",
    tint: "from-sky-400 to-indigo-500",
  },
  {
    name: "Karthik Naidu",
    exam: "State Topper",
    rank: "Rank 3",
    score: "981 / 1000",
    category: "DISTRICT",
    initials: "KN",
    tint: "from-teal-400 to-cyan-500",
  },
  {
    name: "Vihaan Gupta",
    exam: "JEE Advanced",
    rank: "AIR 89",
    score: "99.7 %ile",
    category: "IIT / JEE",
    initials: "VG",
    tint: "from-amber-400 to-orange-500",
  },
];
function categoryStyles(c) {
  switch (c) {
    case "IIT / JEE":
      return { bg: "bg-amber-500", text: "text-amber-950", Icon: Trophy };
    case "NEET":
      return { bg: "bg-rose-500", text: "text-white", Icon: Stethoscope };
    case "DISTRICT":
      return { bg: "bg-emerald-500", text: "text-emerald-950", Icon: Award };
  }
}
function Achievements() {
  const row1 = [...ach, ...ach];
  const row2 = [...ach.slice().reverse(), ...ach.slice().reverse()];
  const [activeCard, setActiveCard] = useState(null);
  const isMobile = useIsMobile();
  const handleCardClick = (row, index) => {
    if (!isMobile) return;
    setActiveCard((prev) => {
      if (prev?.row === row && prev?.index === index) {
        return null;
      }
      return { row, index };
    });
  };
  return (
    <section className="relative overflow-hidden bg-primary py-12 text-primary-foreground sm:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 10%, white 0%, transparent 35%), radial-gradient(circle at 85% 90%, white 0%, transparent 40%)",
        }}
      />
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <h2 className="font-display text-[1.75rem] leading-[1.08] sm:text-[2.4rem]">
              Our Students <em className="text-gradient-soft not-italic">Make Us Proud</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mx-auto mt-2.5 h-px w-20 bg-white/25" />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-3 text-[0.82rem] text-primary-foreground/75">
              Celebrating the achievers shaping tomorrow — across JEE, NEET, and State Boards.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-8 space-y-4">
        <ResultsMarquee
          items={row1}
          direction="left"
          activeIdx={activeCard?.row === 1 ? activeCard.index : null}
          onCardClick={(i) => handleCardClick(1, i)}
        />
        <ResultsMarquee
          items={row2}
          direction="right"
          activeIdx={activeCard?.row === 2 ? activeCard.index : null}
          onCardClick={(i) => handleCardClick(2, i)}
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-primary to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-primary to-transparent" />
      </div>
    </section>
  );
}
function ResultsMarquee({ items, direction, activeIdx, onCardClick }) {
  const isPaused = activeIdx !== null;
  return (
    <div className="overflow-hidden py-4 -my-4">
      <div
        className={`flex w-max gap-3.5 px-4 ${direction === "left" ? "animate-marquee-left" : "animate-marquee-right"}`}
        style={isPaused ? { animationPlayState: "paused" } : undefined}
      >
        {items.map((a, i) => (
          <ResultCard
            key={`${a.name}-${i}`}
            a={a}
            isActive={activeIdx === i}
            onClick={() => onCardClick(i)}
          />
        ))}
      </div>
    </div>
  );
}
function categoryGradient(c) {
  switch (c) {
    case "IIT / JEE":
      return "bg-gradient-to-r from-sky-400 to-indigo-500 text-white";
    case "NEET":
      return "bg-gradient-to-r from-rose-400 to-fuchsia-500 text-white";
    case "DISTRICT":
      return "bg-gradient-to-r from-emerald-400 to-teal-500 text-white";
  }
}
function ResultCard({ a, isActive, onClick }) {
  const { Icon } = categoryStyles(a.category);
  return (
    <article
      onClick={onClick}
      className={cn(
        "group relative w-[18rem] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition-all hover:-translate-y-1 hover:bg-white/[0.07] hover:border-[#D4AF37]/80 hover:shadow-[0_20px_50px_-20px_rgba(120,140,200,0.45)] cursor-pointer select-none",
        isActive &&
          "-translate-y-1 bg-white/[0.07] border-[#D4AF37]/80 shadow-[0_20px_50px_-20px_rgba(120,140,200,0.45)]",
      )}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent group-hover:via-[#D4AF37]",
          isActive && "via-[#D4AF37]",
        )}
      />
      <div className="flex items-center gap-3">
        <div
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br ${a.tint} font-display text-sm text-white ring-1 ring-white/30`}
        >
          {a.initials}
        </div>
        <div className="min-w-0 flex-1">
          <span
            className={`inline-flex items-center gap-1 rounded-full ${categoryGradient(a.category)} px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-wider`}
          >
            <Icon className="h-2.5 w-2.5" strokeWidth={2.5} />
            {a.category}
          </span>
          <div className="mt-1 truncate font-display text-[0.95rem] leading-tight text-white">
            {a.name}
          </div>
          <div className="truncate text-[0.66rem] text-white/60">{a.exam}</div>
        </div>
      </div>

      <div className="mt-3 flex items-end justify-between border-t border-white/10 pt-2.5">
        <div>
          <div className="text-[0.54rem] font-semibold uppercase tracking-[0.18em] text-white/45">
            Rank
          </div>
          <div className="mt-0.5 font-display text-[1.15rem] leading-none text-gradient-soft">
            {a.rank}
          </div>
        </div>
        <div className="text-right">
          <div className="text-[0.54rem] font-semibold uppercase tracking-[0.18em] text-white/45">
            Score
          </div>
          <div className="mt-0.5 font-display text-[0.95rem] leading-none text-white">
            {a.score}
          </div>
        </div>
      </div>
    </article>
  );
}
function Contact() {
  return (
    <section id="contact" className="relative py-10 sm:py-14">
      <div className="container-page">
        <div className="mx-auto mb-7 max-w-2xl text-center">
          <Reveal>
            <div className="eyebrow justify-center">Get in touch</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-2.5 font-display text-[1.6rem] text-primary sm:text-[2rem]">
              Visit our campus.
            </h2>
          </Reveal>
        </div>

        <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-primary p-7 text-primary-foreground shadow-glow sm:p-8">
              <div>
                <div className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground/70">
                  Reach us
                </div>
                <h3 className="mt-2 font-display text-2xl">We'd love to hear from you.</h3>
                <p className="mt-2 max-w-sm text-[0.85rem] leading-relaxed text-primary-foreground/75">
                  Drop by anytime during working hours, or send us a note — our admissions team
                  responds within a business day.
                </p>
              </div>

              <ul className="mt-8 space-y-4">
                <ContactRow
                  icon={<Phone className="h-4 w-4" />}
                  label="Phone"
                  value="+91 90000 00000"
                />
                <ContactRow
                  icon={<Mail className="h-4 w-4" />}
                  label="Email"
                  value="info@srimedhavjc.edu.in"
                />
                <ContactRow
                  icon={<MapPin className="h-4 w-4" />}
                  label="Address"
                  value="Sri Medha V Junior College, Hyderabad, Telangana 500001"
                />
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-border shadow-soft">
              <iframe
                title="College location"
                src="https://www.google.com/maps?q=Hyderabad%20Telangana&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
function ContactRow({ icon, label, value }) {
  return (
    <li className="flex items-start gap-3.5">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/10">{icon}</div>
      <div className="min-w-0">
        <div className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground/60">
          {label}
        </div>
        <div className="mt-0.5 text-[0.85rem] text-primary-foreground/95 break-all">{value}</div>
      </div>
    </li>
  );
}
