import { Link, useRouterState } from "@tanstack/react-router";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logoImg from "@/assets/logo.png";
const links = [
  { to: "/", label: "About" },
  { to: "/courses", label: "Courses Offered" },
  { to: "/careerhub", label: "CareerHub" },
  { to: "/gallery", label: "Gallery" },
];
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));
  // Routes where the hero has a dark background; nav needs light text when not scrolled
  const onDarkHero = pathname === "/" || pathname.startsWith("/careerhub");
  const lightMode = onDarkHero && !scrolled;
  return (
    <motion.header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border/60 bg-background/75 backdrop-blur-xl"
          : "bg-gradient-to-b from-black/30 to-transparent",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between py-3 md:h-[4.5rem]">
        <Link
          to="/admin"
          className="group flex min-w-0 items-center gap-3 outline-none cursor-pointer"
        >
          <div
            className={cn(
              "grid h-14 w-14 shrink-0 place-items-center rounded-xl shadow-soft transition-transform group-hover:scale-105",
              lightMode
                ? "bg-white/10 text-primary backdrop-blur-sm"
                : "bg-primary/5 text-primary-foreground backdrop-blur-none",
            )}
          >
            <img
              src={logoImg}
              alt="Sri Medha V Logo"
              className="h-full w-full object-contain p-0.5"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <div
              className={cn(
                "truncate font-display text-[1.05rem] font-bold tracking-tight md:text-[1.15rem]",
                lightMode ? "text-white" : "text-primary",
              )}
            >
              Sri Medha V
            </div>
            <div
              className={cn(
                "truncate text-[0.62rem] font-medium uppercase tracking-[0.18em]",
                lightMode ? "text-white/70" : "text-muted-foreground",
              )}
            >
              Junior College
            </div>
          </div>
        </Link>

        <nav className="ml-auto hidden items-center gap-1.5 md:flex">
          {links.map((l) => {
            const active = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
            // Replace if we are navigating between navbar sections, but keep "/" as the root.
            const shouldReplace = pathname !== "/";
            return (
              <Link
                key={l.to}
                to={l.to}
                replace={shouldReplace}
                className={cn(
                  "group relative rounded-full px-3.5 py-1.5 text-[0.82rem] md:text-[0.95rem] font-medium transition-colors",
                  lightMode
                    ? "text-white/85 hover:text-white"
                    : "text-foreground/75 hover:text-primary",
                )}
              >
                <span className="relative z-10">{l.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className={cn(
                      "absolute inset-0 -z-0 rounded-full",
                      lightMode ? "bg-white/15" : "bg-primary/8",
                    )}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "ml-auto grid h-10 w-10 place-items-center rounded-lg border md:hidden",
            lightMode ? "border-white/30 bg-white/10 text-white" : "border-border bg-background/60",
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden"
        >
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                replace={pathname !== "/"}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-foreground/85 hover:bg-primary/8 hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
