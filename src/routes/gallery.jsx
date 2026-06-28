import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ImageIcon } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal, RevealStagger, RevealItem, revealItemVariants } from "@/components/site/Reveal";
export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Sri Medha V Junior College" },
      {
        name: "description",
        content:
          "A glimpse into life at Sri Medha V — campus, annual day, achievements, cultural events and more.",
      },
      { property: "og:title", content: "Gallery — Sri Medha V" },
      {
        property: "og:description",
        content: "Moments from our campus, achievements and community.",
      },
    ],
  }),
  component: GalleryPage,
});
const items = [
  {
    title: "Campus",
    category: "Spaces",
    span: "tall",
    tint: "from-indigo-500 via-blue-500 to-sky-400",
  },
  {
    title: "Annual Day 2024",
    category: "Celebrations",
    tint: "from-amber-400 via-orange-500 to-rose-500",
  },
  {
    title: "National Awards",
    category: "Awards",
    tint: "from-emerald-500 via-teal-500 to-cyan-500",
  },
  {
    title: "Founders & Directors",
    category: "Directors",
    span: "wide",
    tint: "from-slate-700 via-slate-800 to-primary",
  },
  {
    title: "Toppers of the Year",
    category: "Student Achievements",
    span: "tall",
    tint: "from-fuchsia-500 via-purple-500 to-indigo-500",
  },
  {
    title: "Cultural Fest",
    category: "Cultural Events",
    tint: "from-rose-400 via-pink-500 to-fuchsia-500",
  },
  {
    title: "Diwali Celebrations",
    category: "Celebrations",
    tint: "from-yellow-400 via-amber-500 to-orange-500",
  },
  {
    title: "Career Seminar",
    category: "Seminars",
    span: "wide",
    tint: "from-cyan-500 via-blue-500 to-indigo-600",
  },
  {
    title: "Sports Meet",
    category: "Cultural Events",
    tint: "from-lime-400 via-emerald-500 to-teal-500",
  },
  {
    title: "Lab Olympiad",
    category: "Student Achievements",
    tint: "from-violet-500 via-purple-500 to-fuchsia-500",
  },
  {
    title: "Republic Day",
    category: "Celebrations",
    span: "tall",
    tint: "from-orange-500 via-white to-emerald-500",
  },
  { title: "Library Hall", category: "Spaces", tint: "from-stone-500 via-stone-700 to-primary" },
  {
    title: "Alumni Meet",
    category: "Celebrations",
    tint: "from-purple-600 via-indigo-600 to-blue-500",
  },
  {
    title: "Science Exhibition",
    category: "Seminars",
    tint: "from-cyan-400 via-teal-500 to-emerald-500",
  },
  {
    title: "Independence Day",
    category: "Celebrations",
    tint: "from-amber-500 via-orange-600 to-red-500",
  },
];
const categories = [
  "All",
  "Spaces",
  "Celebrations",
  "Awards",
  "Directors",
  "Student Achievements",
  "Cultural Events",
  "Seminars",
];
function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);
  const filtered = filter === "All" ? items : items.filter((i) => i.category === filter);
  return (
    <SiteLayout>
      <section className="pb-8 pt-28 sm:pt-32">
        <div className="container-page text-center">
          <Reveal>
            <div className="eyebrow justify-center">Gallery</div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mx-auto mt-3 max-w-3xl font-display text-[2rem] leading-[1.08] text-primary sm:text-[2.6rem] md:text-[3rem]">
              Moments from our world.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-3 max-w-xl text-[0.88rem] text-muted-foreground sm:text-[0.95rem]">
              A working scrapbook of campus life, milestones and the people who make it all
              possible.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-14">
        <div className="container-page">
          <Reveal>
            <div className="mb-7 flex flex-wrap justify-center gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`rounded-full border px-3.5 py-1.5 text-[0.72rem] font-medium transition-all ${
                    filter === c
                      ? "border-primary bg-primary text-primary-foreground shadow-soft"
                      : "border-border bg-card text-foreground/75 hover:border-primary/30 hover:text-primary"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          <RevealStagger
            key={filter}
            stagger={0.04}
            className="grid grid-flow-row-dense auto-rows-[170px] grid-cols-2 gap-3.5 sm:auto-rows-[200px] sm:grid-cols-3 lg:grid-cols-4"
          >
            {filtered.map((it, i) => (
              <RevealItem
                key={`${it.title}-${i}`}
                variants={revealItemVariants}
                onClick={() => setActive(it)}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl shadow-soft transition-all hover:-translate-y-1 hover:shadow-elevated ${
                  it.span === "tall" ? "row-span-2" : it.span === "wide" ? "col-span-2" : ""
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${it.tint}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-30 transition-opacity group-hover:opacity-60">
                  <ImageIcon className="h-10 w-10 text-white/80" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <div className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/75">
                    {it.category}
                  </div>
                  <div className="mt-1 font-display text-lg font-semibold text-white">
                    {it.title}
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[80] grid place-items-center bg-primary/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-[16/10] w-full max-w-4xl overflow-hidden rounded-3xl shadow-glow"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${active.tint}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-8">
                <div className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/80">
                  {active.category}
                </div>
                <div className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
                  {active.title}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SiteLayout>
  );
}
