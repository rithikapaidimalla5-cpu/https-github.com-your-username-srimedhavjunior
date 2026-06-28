import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { inquiryService } from "@/lib/supabase";
import { toast } from "sonner";
import { Navbar } from "@/components/site/Navbar";
import kidDoctor from "@/assets/figurine/kid-doctor.png";
import kidEngineer from "@/assets/figurine/kid-engineer.png";
import kidCA from "@/assets/figurine/kid-ca.png";
import kidGraduate from "@/assets/figurine/kid-graduate.png";
export const Route = createFileRoute("/careerhub")({
  head: () => ({
    meta: [
      { title: "CareerHub — Sri Medha V Junior College" },
      {
        name: "description",
        content:
          "Meet CareerHub: charming teen figurines styled as Doctor, Engineer, CA and Lawyer — explore future careers at Sri Medha V Junior College.",
      },
      { property: "og:title", content: "CareerHub — Sri Medha V Junior College" },
      {
        property: "og:description",
        content:
          "Meet CareerHub: charming teen figurines styled as Doctor, Engineer, CA and Lawyer.",
      },
    ],
  }),
  component: CareerHubPage,
});
const IMAGES = [
  { src: kidDoctor, bg: "#0a2234", panel: "#374151", label: "DOCTOR", to: "/careerhub/medscape" },
  {
    src: kidEngineer,
    bg: "#0a2234",
    panel: "#1F2937",
    label: "ENGINEER",
    to: "/careerhub/cinematic",
  },
  {
    src: kidCA,
    bg: "#0a2234",
    panel: "#2A3B57",
    label: "CHARTERED ACCOUNTANT",
    to: "/careerhub/sky",
  },
  { src: kidGraduate, bg: "#0a2234", panel: "#2C201A", label: "LAWYER", to: "/careerhub/lawyer" },
];
const GRAIN_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='0.08'/></svg>`,
  );
const EASING = "cubic-bezier(0.4,0,0.2,1)";
function CareerHubPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 640 : false,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingTargetRoute, setPendingTargetRoute] = useState(null);
  const [selectedCareer, setSelectedCareer] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [visit, setVisit] = useState("yes");
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const navigate = useNavigate();
  // Preload all figurine images for smooth transitions
  useEffect(() => {
    IMAGES.forEach((i) => {
      const img = new Image();
      img.src = i.src;
    });
  }, []);
  // Track viewport size for mobile/desktop layout
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  // Swipe gesture detection to navigate to the home page (/)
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
        navigate({ to: "/" });
      }
    };
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [navigate]);
  // Auto-rotate carousel every 1.5s unless paused
  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 4);
    }, 1500);
    return () => window.clearInterval(id);
  }, [isPaused]);
  const roles = {
    [activeIndex]: "center",
    [(activeIndex + 3) % 4]: "left",
    [(activeIndex + 1) % 4]: "right",
    [(activeIndex + 2) % 4]: "back",
  };
  const getAutoCourse = (label) => {
    if (label.includes("DOCTOR")) return "BiPC";
    if (label.includes("ENGINEER")) return "MPC";
    if (label.includes("CHARTERED")) return "MEC";
    if (label.includes("LAWYER")) return "CEC";
    return "";
  };
  const handleFigurineClick = (index, role) => {
    if (role === "center") {
      const isSubmitted =
        typeof window !== "undefined" &&
        localStorage.getItem("careerhub_inquiry_submitted") === "true";
      if (isSubmitted) {
        navigate({ to: IMAGES[index].to });
      } else {
        const career = IMAGES[index];
        setPendingTargetRoute(career.to);
        setSelectedCareer({ label: career.label, to: career.to });
        setVisit("yes");
        setIsModalOpen(true);
      }
    } else {
      setActiveIndex(index);
      // Briefly pause auto-rotation so the user can see the newly-centered figurine
      setIsPaused(true);
      setTimeout(() => setIsPaused(false), 3000);
    }
  };
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCareer) return;
    const fd = new FormData(e.currentTarget);
    const studentName = String(fd.get("studentName") ?? "").trim();
    const parentName = String(fd.get("parentName") ?? "").trim();
    const course = String(fd.get("course") ?? "").trim();
    const mobile = String(fd.get("mobile") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    if (!studentName || studentName.length < 2) {
      toast.error("Enter student name (min 2 chars)");
      return;
    }
    if (!parentName || parentName.length < 2) {
      toast.error("Enter parent name (min 2 chars)");
      return;
    }
    if (!course) {
      toast.error("Select a preferred course");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      toast.error("Enter a valid 10-digit mobile number");
      return;
    }
    setSubmitting(true);
    try {
      await inquiryService.addInquiry({
        student_name: studentName,
        parent_name: parentName,
        preferred_course: course,
        mobile_number: mobile,
        message: `CareerHub: Interested in ${selectedCareer.label}. ${message}`,
        campus_visit_requested: visit === "yes",
      });
      setSubmitSuccess(true);
      if (typeof window !== "undefined") {
        localStorage.setItem("careerhub_inquiry_submitted", "true");
      }
      setTimeout(() => {
        setIsModalOpen(false);
        setSubmitSuccess(false);
        if (pendingTargetRoute) {
          navigate({ to: pendingTargetRoute });
        }
      }, 2000);
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };
  const getItemStyle = (index, role) => {
    const base = {
      position: "absolute",
      aspectRatio: "0.6 / 1",
      transition: `transform 650ms ${EASING}, filter 650ms ${EASING}, opacity 650ms ${EASING}, left 650ms ${EASING}, bottom 650ms ${EASING}, height 650ms ${EASING}`,
      willChange: "transform, filter, opacity",
      cursor: "pointer",
    };
    const isHovered = hoveredIndex === index;
    if (role === "center") {
      return {
        ...base,
        transform: `translateX(-50%) scale(${isMobile ? (isHovered ? 1.02 : 0.95) : isHovered ? 1.28 : 1.2})`,
        filter: "blur(0px)",
        opacity: 1,
        zIndex: 20,
        left: "50%",
        height: isMobile ? "55%" : "78%",
        bottom: isMobile ? "26%" : "8%",
      };
    }
    if (role === "left") {
      return {
        ...base,
        transform: `translateX(-50%) scale(${isHovered ? 1.06 : 1})`,
        filter: "blur(2px)",
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? "20%" : "30%",
        height: isMobile ? "16%" : "28%",
        bottom: isMobile ? "36%" : "16%",
      };
    }
    if (role === "right") {
      return {
        ...base,
        transform: `translateX(-50%) scale(${isHovered ? 1.06 : 1})`,
        filter: "blur(2px)",
        opacity: 0.85,
        zIndex: 10,
        left: isMobile ? "80%" : "70%",
        height: isMobile ? "16%" : "28%",
        bottom: isMobile ? "36%" : "16%",
      };
    }
    return {
      ...base,
      transform: "translateX(-50%) scale(1)",
      filter: "blur(4px)",
      opacity: 1,
      zIndex: 5,
      left: "50%",
      height: isMobile ? "13%" : "22%",
      bottom: isMobile ? "36%" : "16%",
    };
  };
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: IMAGES[activeIndex].bg,
        transition: `background-color 650ms ${EASING}`,
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div className="relative w-full" style={{ height: "100vh", overflow: "hidden" }}>
        {/* Navbar */}
        <Navbar />

        {/* Grain overlay */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 50,
            opacity: 0.4,
            backgroundImage: `url("${GRAIN_SVG}")`,
            backgroundSize: "200px 200px",
            backgroundRepeat: "repeat",
          }}
        />

        {/* Giant ghost CAREERHUB lettering behind the figurines */}
        <div
          aria-hidden
          className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none overflow-hidden w-full px-2 md:px-4"
          style={{ zIndex: 2, top: "18%" }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display SC', serif",
              fontSize: "15vw",
              fontWeight: 900,
              color: "#eae6e5",
              opacity: 1,
              lineHeight: 1,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
              whiteSpace: "nowrap",
              width: "100%",
              textAlign: "center",
            }}
          >
            CAREERHUB
          </span>
        </div>

        {/* Figurine carousel */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {IMAGES.map((img, i) => {
            const role = roles[i];
            const isCenter = role === "center";
            const isHovered = hoveredIndex === i;
            return (
              <div
                key={i}
                style={getItemStyle(i, role)}
                onClick={() => handleFigurineClick(i, role)}
                onMouseEnter={() => {
                  setHoveredIndex(i);
                  if (isCenter) setIsPaused(true);
                }}
                onMouseLeave={() => {
                  setHoveredIndex(null);
                  if (isCenter) setIsPaused(false);
                }}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  draggable={false}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    objectPosition: "bottom center",
                    transition: "transform 300ms ease",
                    transform: img.label === "LAWYER" ? "scale(1.06)" : "none",
                    transformOrigin: "bottom center",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    left: "50%",
                    bottom: isCenter ? "20px" : "12px",
                    transform: `translateX(-50%) scale(${isCenter && isHovered ? 1.05 : 1})`,
                    fontFamily: "Inter, system-ui, sans-serif",
                    fontWeight: 700,
                    fontSize: isCenter ? "clamp(13px, 1.4vw, 20px)" : "clamp(9px, 0.9vw, 12px)",
                    color: "#1a1a1a",
                    backgroundColor: isCenter && isHovered ? "#ffffff" : "rgba(255,255,255,0.95)",
                    padding: isCenter ? "6px 14px" : "3px 8px",
                    borderRadius: "999px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                    boxShadow:
                      isCenter && isHovered
                        ? "0 8px 24px rgba(0,0,0,0.3), 0 0 15px rgba(255,255,255,0.6)"
                        : "0 4px 14px rgba(0,0,0,0.18)",
                    opacity: role === "back" ? 0 : 1,
                    transition: `opacity 650ms ${EASING}, font-size 650ms ${EASING}, transform 300ms ease, background-color 300ms ease, box-shadow 300ms ease`,
                  }}
                >
                  {img.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Tagline above CAREERHUB */}
        <p
          className="absolute left-1/2 -translate-x-1/2 text-center select-none"
          style={{
            zIndex: 60,
            top: "12%",
            margin: 0,
            padding: "6px 16px",
            color: "#ffffff",
            backgroundColor: "rgba(0,0,0,0.28)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.35)",
            borderRadius: "999px",
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            fontSize: "clamp(12px, 1.2vw, 16px)",
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
            textShadow: "0 2px 8px rgba(0,0,0,0.4)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
          }}
        >
          ✨ Tap on the one you see yourself as ✨
        </p>

        {/* Career Inquiry Modal with Background Blur */}
        <Dialog.Root open={isModalOpen} onOpenChange={setIsModalOpen}>
          <AnimatePresence>
            {isModalOpen && (
              <Dialog.Portal forceMount>
                <Dialog.Overlay asChild>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-xl"
                  />
                </Dialog.Overlay>
                <Dialog.Content asChild>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 12 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed left-1/2 top-1/2 z-[70] w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[1.2rem] sm:rounded-[2rem] bg-white/10 p-4 text-white shadow-[0_8px_32px_rgba(0,0,0,0.37)] border border-white/20 backdrop-blur-2xl max-h-[85vh] overflow-y-auto"
                  >
                    <Dialog.Close
                      className="absolute right-3 top-3 z-[80] grid h-7 w-7 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/20 hover:text-white"
                      aria-label="Close"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className="h-4 w-4"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </Dialog.Close>

                    <div className="text-[9px] sm:text-[10px] font-bold tracking-[0.15em] uppercase text-white/70 mt-1">
                      INQUIRY
                    </div>
                    <Dialog.Title className="mt-0.5 font-display text-lg sm:text-2xl font-normal text-white pr-6 leading-tight">
                      Begin the conversation
                    </Dialog.Title>
                    <Dialog.Description className="mt-1 text-[11px] sm:text-[12px] leading-snug text-white/80">
                      Share a few details and our admissions team will be in touch.
                    </Dialog.Description>

                    {submitSuccess && (
                      <div className="mt-4 rounded-lg bg-green-500/20 border border-green-500/50 p-3 text-center text-xs font-semibold text-green-400 backdrop-blur-sm shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                        Inquiry submitted successfully! Unlocking your career pathway...
                      </div>
                    )}

                    <form onSubmit={handleFormSubmit} className={`mt-3 grid gap-2.5 sm:gap-3 ${submitSuccess ? 'opacity-50 pointer-events-none' : ''}`}>
                      <div className="grid gap-2 grid-cols-2">
                        <div className="grid gap-1">
                          <label className="text-[9px] font-bold uppercase tracking-wider text-white/70">
                            Student Name
                          </label>
                          <input
                            name="studentName"
                            required
                            placeholder="Aarav Sharma"
                            className="h-8 sm:h-10 w-full rounded-md sm:rounded-lg border border-white/20 bg-black/20 px-2.5 sm:px-3 text-xs text-white transition-all placeholder:text-white/40 focus:border-white/50 focus:bg-black/30 focus:outline-none focus:ring-2 focus:ring-white/20"
                          />
                        </div>
                        <div className="grid gap-1">
                          <label className="text-[9px] font-bold uppercase tracking-wider text-white/70">
                            Parent Name
                          </label>
                          <input
                            name="parentName"
                            required
                            placeholder="Rajesh Sharma"
                            className="h-8 sm:h-10 w-full rounded-md sm:rounded-lg border border-white/20 bg-black/20 px-2.5 sm:px-3 text-xs text-white transition-all placeholder:text-white/40 focus:border-white/50 focus:bg-black/30 focus:outline-none focus:ring-2 focus:ring-white/20"
                          />
                        </div>
                      </div>

                      <div className="grid gap-2 grid-cols-2">
                        <div className="grid gap-1">
                          <label className="text-[9px] font-bold uppercase tracking-wider text-white/70">
                            Course
                          </label>
                          <div className="relative">
                            <select
                              name="course"
                              defaultValue={
                                selectedCareer ? getAutoCourse(selectedCareer.label) : ""
                              }
                              className="w-full h-8 sm:h-10 rounded-md sm:rounded-lg border border-white/20 bg-black/20 px-2.5 sm:px-3 text-[11px] sm:text-xs text-white transition-all focus:border-white/50 focus:bg-black/30 focus:outline-none focus:ring-2 focus:ring-white/20 appearance-none pr-6 [&>option]:text-black"
                            >
                              <option value="" disabled>
                                Select
                              </option>
                              <option value="MPC">MPC</option>
                              <option value="BiPC">BiPC</option>
                              <option value="CEC">CEC</option>
                              <option value="MEC">MEC</option>
                              <option value="ACE Programme">ACE</option>
                            </select>
                            <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-white/50">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="12"
                                height="12"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                className="h-3 w-3"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M19 9l-7 7-7-7"
                                />
                              </svg>
                            </div>
                          </div>
                        </div>
                        <div className="grid gap-1">
                          <label className="text-[9px] font-bold uppercase tracking-wider text-white/70">
                            Mobile
                          </label>
                          <input
                            name="mobile"
                            required
                            placeholder="98XXXXXXXX"
                            inputMode="numeric"
                            className="h-8 sm:h-10 w-full rounded-md sm:rounded-lg border border-white/20 bg-black/20 px-2.5 sm:px-3 text-[11px] sm:text-xs text-white transition-all placeholder:text-white/40 focus:border-white/50 focus:bg-black/30 focus:outline-none focus:ring-2 focus:ring-white/20"
                          />
                        </div>
                      </div>

                      <div className="grid gap-1">
                        <label className="text-[9px] font-bold uppercase tracking-wider text-white/70">
                          Message (Optional)
                        </label>
                        <textarea
                          name="message"
                          rows={1}
                          placeholder="Anything specific to discuss?"
                          className="resize-none rounded-md sm:rounded-lg border border-white/20 bg-black/20 px-2.5 sm:px-3 py-1.5 text-xs text-white transition-all placeholder:text-white/40 focus:border-white/50 focus:bg-black/30 focus:outline-none focus:ring-2 focus:ring-white/20"
                        />
                      </div>

                      <div className="grid gap-1.5 rounded-lg bg-black/20 border border-white/10 p-2.5 mt-0.5">
                        <div className="text-[10px] sm:text-[11px] font-semibold text-white uppercase tracking-wider">
                          Book a campus visit
                        </div>
                        <div className="flex gap-2">
                          {["yes", "no"].map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setVisit(v)}
                              className={`flex-1 h-7 rounded-md text-xs font-bold capitalize transition-all duration-200 ${
                                visit === v
                                  ? "bg-white text-black shadow-[0_0_12px_rgba(255,255,255,0.4)]"
                                  : "bg-black/40 border border-white/20 text-white hover:bg-black/60"
                              }`}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="group mt-1 flex h-8 sm:h-10 items-center justify-center gap-1.5 rounded-md sm:rounded-lg bg-white px-5 text-xs font-bold text-black shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all hover:bg-white/90 disabled:opacity-60 cursor-pointer"
                      >
                        {submitting ? "Submitting…" : "Submit inquiry"}
                        <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </form>
                  </motion.div>
                </Dialog.Content>
              </Dialog.Portal>
            )}
          </AnimatePresence>
        </Dialog.Root>
      </div>
    </div>
  );
}
