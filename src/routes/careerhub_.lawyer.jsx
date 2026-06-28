import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { ChevronRight, Scale } from "lucide-react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/site/Navbar";
import desktopVideoUrl from "@/assets/lawyer/lawyer-hero-desktop.mp4?url";
import mobileVideoUrl from "@/assets/lawyer/lawyer-hero-mobile.mp4?url";
const desktopVideo = { url: desktopVideoUrl };
const mobileVideo = { url: mobileVideoUrl };
export const Route = createFileRoute("/careerhub_/lawyer")({
  head: () => ({
    meta: [
      { title: "Lawyer — Law Career Path | CareerHub" },
      {
        name: "description",
        content:
          "Explore premier law entrance examinations — CLAT, AILET, TS LAWCET, AP LAWCET, CUET UG — and begin your journey toward a distinguished legal career.",
      },
    ],
  }),
  component: Index,
});
const EXAMS = ["CLAT", "AILET", "TS LAWCET", "AP LAWCET", "CUET UG"];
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
      className="relative h-[100svh] w-full overflow-hidden bg-noir"
    >
      <Navbar />

      {/* Side-by-side layout — card left, animation right */}
      <div className="relative z-0 flex h-full w-full flex-row">
        {/* LEFT: Card column */}
        <div className="relative flex h-full w-[48%] items-center justify-center px-3 py-4 md:w-[42%] md:px-6 lg:w-[40%] lg:px-10">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-noir via-noir/95 to-transparent" />

          {/* Floating golden dust */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className="dust"
                style={{
                  left: `${(i * 9.1) % 90}%`,
                  top: `${(i * 11.3) % 100}%`,
                  animationDelay: `${(i * 0.7) % 6}s`,
                  animationDuration: `${9 + (i % 4)}s`,
                }}
              />
            ))}
          </div>

          <GlassCard />
        </div>

        {/* RIGHT: Animation column */}
        <div className="relative h-full w-[52%] md:w-[58%] lg:w-[60%]">
          {/* Mobile/tablet video */}
          <video
            className="pointer-events-none absolute inset-0 h-full w-full object-cover md:hidden"
            src={mobileVideo.url}
            autoPlay
            loop
            muted
            playsInline
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
          />
          {/* Desktop/tablet video */}
          <video
            className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover md:block"
            src={desktopVideo.url}
            autoPlay
            loop
            muted
            playsInline
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-noir to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(10,7,6,0.55)_100%)]" />
        </div>
      </div>
    </motion.main>
  );
}
function GlassCard() {
  return (
    <div className="relative z-10 flex h-full max-h-[94svh] w-full max-w-[440px] flex-col justify-center">
      <h1 className="mb-4 text-center font-display leading-[1.1] text-gold-gradient text-[clamp(1.35rem,4.5vw,2.6rem)] md:mb-6 md:text-left">
        Discover Examinations That Open Doors to Your Dream Career
      </h1>

      <div className="mb-4 flex w-full items-center justify-center md:mb-6">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold" />
        <span className="mx-4 h-1.5 w-1.5 rotate-45 bg-gold shadow-[0_0_12px_rgba(212,175,55,0.9)]" />
        <span className="h-px flex-1 bg-gradient-to-r from-gold to-transparent" />
      </div>

      <div className="glass-card py-7 px-3 md:p-5">
        <div className="flex flex-col gap-3.5 md:gap-4">
          {EXAMS.map((exam) => (
            <button
              key={exam}
              className="exam-btn group py-3 px-3.5 md:py-2.5 md:px-4"
              type="button"
            >
              <span className="exam-shimmer" />
              <Scale className="h-4 w-4 shrink-0 text-gold drop-shadow-[0_0_6px_rgba(212,175,55,0.8)] md:h-5 md:w-5" />
              <span className="flex-1 text-center font-display tracking-[0.14em] text-gold-soft text-[clamp(0.75rem,2.3vw,1.15rem)]">
                {exam}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-gold transition-transform group-hover:translate-x-1 md:h-5 md:w-5" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
