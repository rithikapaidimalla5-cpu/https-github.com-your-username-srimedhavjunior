import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  Atom,
  Sigma,
  FlaskConical,
  Beaker,
  Rocket,
  Telescope,
  GraduationCap,
  Building2,
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/site/Navbar";
export const Route = createFileRoute("/careerhub_/cinematic")({
  head: () => ({
    meta: [
      { title: "Engineer — Cinematic Glass Hero | CareerHub" },
      {
        name: "description",
        content:
          "Explore JEE, EAMCET, BITSAT, CUET, NDA and more — your gateway to a dream engineering career.",
      },
    ],
  }),
  component: Index,
});
const exams = [
  { name: "JEE Mains", Icon: Atom },
  { name: "JEE Advanced", Icon: Sigma },
  { name: "AP EAPCET", Icon: FlaskConical },
  { name: "TS EAMCET", Icon: Beaker },
  { name: "BITSAT", Icon: Rocket },
  { name: "IISER IAT", Icon: Telescope },
  { name: "CUET UG", Icon: GraduationCap },
  { name: "NATA", Icon: Building2 },
  { name: "NDA", Icon: Shield },
];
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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="relative isolate min-h-screen w-full overflow-hidden bg-black font-sans"
    >
      <Navbar />

      {/* Background video */}
      <video
        className="pointer-events-none fixed inset-0 z-0 h-full w-full object-cover"
        crossOrigin="anonymous"
        muted
        autoPlay
        playsInline
        preload="auto"
        loop
        style={{ opacity: 1 }}
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
      >
        <source src="/hero-bg.webm" type="video/webm" />
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4"
          type="video/mp4"
        />
      </video>

      {/* Cosmic ambient glows */}
      <div className="pointer-events-none fixed inset-0 z-[1]">
        <div className="absolute top-[10%] left-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,179,255,0.18),transparent_60%)] blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[50vmin] w-[50vmin] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.15),transparent_60%)] blur-3xl" />
        <div className="absolute top-[40%] left-[-10%] h-[40vmin] w-[40vmin] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12),transparent_60%)] blur-3xl" />
      </div>

      {/* Floating particles */}
      <div className="pointer-events-none fixed inset-0 z-[2]">
        {Array.from({ length: 24 }).map((_, i) => {
          const left = (i * 37) % 100;
          const top = (i * 53) % 100;
          const delay = (i % 8) * 0.6;
          const size = 1 + ((i * 13) % 3);
          const dur = 6 + ((i * 7) % 8);
          return (
            <span
              key={i}
              className="absolute rounded-full bg-white/70 shadow-[0_0_8px_rgba(180,210,255,0.9)]"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: `${size}px`,
                height: `${size}px`,
                animation: `floatY ${dur}s ease-in-out ${delay}s infinite alternate, twinkle ${dur * 0.7}s ease-in-out ${delay}s infinite`,
                opacity: 0.45,
              }}
            />
          );
        })}
      </div>

      {/* Subtle vignette for readability */}
      <div className="pointer-events-none fixed inset-0 z-[3] bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.55)_100%)]" />

      {/* Local keyframes */}
      <style>{`
        @keyframes floatY {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-22px); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 0.9; }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 50px -14px rgba(99,179,255,0.30), 0 20px 60px -24px rgba(0,0,0,0.6); }
          50% { box-shadow: 0 0 80px -10px rgba(99,179,255,0.50), 0 20px 60px -24px rgba(0,0,0,0.6); }
        }
        .glow-card { animation: glowPulse 6s ease-in-out infinite; }
        .text-glow {
          text-shadow:
            0 0 18px rgba(120, 180, 255, 0.45),
            0 2px 18px rgba(0, 0, 0, 0.55);
        }
        .exam-grid > *:last-child {
          grid-column: 1 / -1;
          justify-self: center;
          width: min(60%, 200px);
        }
        @media (min-width: 640px) {
          .exam-grid > *:last-child {
            grid-column: auto;
            justify-self: auto;
            width: auto;
          }
        }
      `}</style>

      {/* Hero content */}
      <main className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-start px-5 pt-[2vh] sm:pt-[3vh] md:pt-[4vh] pb-6">
        <h1
          className="text-glow mx-auto max-w-3xl text-center font-serif text-[clamp(1.1rem,3vw,2.25rem)] leading-[1.15] font-semibold tracking-tight text-white"
          style={{ fontFamily: '"Instrument Serif", "Times New Roman", serif' }}
        >
          Discover Examinations That Open Doors to{" "}
          <span className="bg-gradient-to-r from-sky-200 via-white to-indigo-200 bg-clip-text italic text-transparent">
            Your Dream Career
          </span>
        </h1>

        <div className="h-[1.5vh] sm:h-[2vh] md:h-[2.5vh]" />

        {/* Glass card */}
        <div
          className="glow-card liquid-glass relative w-full max-w-[18rem] rounded-[20px] p-2.5 sm:max-w-md sm:rounded-[24px] sm:p-4"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.45)",
            backdropFilter: "blur(20px) saturate(130%)",
          }}
        >
          <div className="pointer-events-none absolute inset-0 rounded-[20px] bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_45%)] sm:rounded-[24px]" />

          <div className="exam-grid relative grid grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2">
            {exams.map(({ name, Icon }) => (
              <button
                key={name}
                type="button"
                className="group relative flex items-center justify-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-2 py-2 text-[11px] font-medium text-white/85 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:border-white/30 hover:bg-white/[0.10] hover:text-white hover:shadow-[0_0_20px_-3px_rgba(99,179,255,0.45)] sm:gap-1.5 sm:px-2.5 sm:py-2.5 sm:text-xs"
              >
                <Icon
                  size={12}
                  className="shrink-0 text-sky-200/90 transition-colors group-hover:text-white sm:size-[14px]"
                />
                <span className="truncate">{name}</span>
              </button>
            ))}
          </div>
        </div>
      </main>
    </motion.div>
  );
}
