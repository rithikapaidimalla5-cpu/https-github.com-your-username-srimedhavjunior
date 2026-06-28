import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/site/Navbar";
export const Route = createFileRoute("/careerhub_/medscape")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Doctor — Medscape Hero | CareerHub" },
      {
        name: "description",
        content:
          "Explore NEET, EAMCET, EAPCET, BITSAT, CUET UG, IISER IAT and NEST — premium guidance for India's top medical college admissions.",
      },
    ],
  }),
});
const EXAMS = ["NEET", "TS EAMCET", "AP EAPCET", "BITSAT", "CUET UG", "IISER IAT", "NEST"];
const display = "'Fraunces', 'Instrument Serif', serif";
function Index() {
  const navigate = useNavigate();
  useEffect(() => {
    let touchStartX = 0;
    let touchStartY = 0;
    const handleTouchStart = (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    };
    const handleTouchEnd = (e) => {
      const dX = e.changedTouches[0].screenX - touchStartX;
      const dY = e.changedTouches[0].screenY - touchStartY;
      if (Math.abs(dX) > 60 && Math.abs(dX) > Math.abs(dY)) {
        navigate({ to: "/careerhub" });
      }
    };
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [navigate]);
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      <Navbar />

      <video
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center [object-position:62%_center] sm:[object-position:center] motion-reduce:hidden"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster=""
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
      />

      {/* Soft top gradient */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-black/45 via-black/15 to-transparent" />

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="absolute block rounded-full bg-white/70 shadow-[0_0_6px_2px_rgba(255,255,255,0.5)]"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 29) % 40}%`,
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              opacity: 0.25 + (i % 5) * 0.08,
              animation: `floatYMed ${8 + (i % 6)}s ease-in-out ${i * 0.4}s infinite alternate`,
            }}
          />
        ))}
      </div>

      <section className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 pt-[9vh] sm:pt-[10vh] md:pt-[11vh] lg:pt-[12vh]">
        <h1
          className="text-center font-medium tracking-tight text-white text-[18px] xs:text-[20px] sm:text-[24px] md:text-[30px] lg:text-[36px] leading-[1.15] drop-shadow-[0_2px_18px_rgba(140,180,255,0.35)] max-w-[22ch] sm:max-w-[28ch] md:max-w-[34ch]"
          style={{ fontFamily: display, letterSpacing: "-0.01em" }}
        >
          Discover Examinations That{" "}
          <span className="italic bg-gradient-to-r from-white via-sky-100 to-indigo-200 bg-clip-text text-transparent">
            Open Doors
          </span>{" "}
          to Your Dream Career
        </h1>

        <div className="relative mt-1.5 w-full max-w-[24rem] sm:mt-2.5 sm:max-w-lg md:max-w-xl lg:max-w-2xl">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-4 rounded-[36px] bg-[radial-gradient(ellipse_at_center,rgba(90,140,230,0.15),transparent_65%)] blur-2xl"
          />

          <div
            className="relative mx-auto w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-white/20 p-3.5 sm:p-5 md:p-6"
            style={{
              background:
                "linear-gradient(140deg, rgba(14,28,78,0.04) 0%, rgba(22,44,110,0.03) 45%, rgba(38,78,168,0.03) 100%)",
              backdropFilter: "blur(4px) saturate(160%)",
              boxShadow:
                "0 12px 44px -12px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.35), inset 0 0 0 1px rgba(255,255,255,0.04), 0 0 28px -6px rgba(120,170,255,0.22)",
            }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -top-12 left-1/4 h-24 w-1/2 rounded-full bg-white/[0.08] blur-2xl"
            />

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3">
              {EXAMS.map((exam, i) => {
                const isLast = i === EXAMS.length - 1;
                return (
                  <button
                    key={exam}
                    type="button"
                    className={`group relative inline-flex h-9 w-full items-center justify-center rounded-full border border-white/30 px-3 text-[11px] font-medium text-white/95 transition-all duration-300 hover:scale-[1.05] hover:border-white hover:text-white hover:shadow-[0_0_22px_-4px_rgba(200,220,255,0.95)] active:scale-[0.97] sm:h-10 sm:text-xs md:text-[13px] ${isLast ? "col-span-2 mx-auto w-1/2 md:col-span-3 md:w-1/3" : ""}`}
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))",
                      backdropFilter: "blur(6px) saturate(140%)",
                      fontFamily: "'Inter', sans-serif",
                      letterSpacing: "0.02em",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), 0 1px 6px rgba(0,0,0,0.25)",
                    }}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90"
                    />
                    <span className="relative truncate">{exam}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes floatYMed {
          0% { transform: translateY(0) translateX(0); }
          100% { transform: translateY(-24px) translateX(6px); }
        }
      `}</style>
    </motion.main>
  );
}
