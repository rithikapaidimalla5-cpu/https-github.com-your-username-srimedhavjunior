import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/site/Navbar";
import ca1 from "@/assets/sky/ca1.png";
import ca2 from "@/assets/sky/ca2.png";
import ca3 from "@/assets/sky/ca3.png";
import ca4 from "@/assets/sky/ca4.png";
import ca5 from "@/assets/sky/ca5.png";
import ca6 from "@/assets/sky/ca6.png";
export const Route = createFileRoute("/careerhub_/sky")({
    head: () => ({
        meta: [
            { title: "Chartered Accountant — Fly Towards Your Dream Career | CareerHub" },
            { name: "description", content: "Begin your CA journey and soar towards your dream career with Sri Medha V." },
            { property: "og:title", content: "Fly Towards Your Dream Career" },
            { property: "og:description", content: "Begin your CA journey and soar towards your dream career with Sri Medha V." },
        ],
    }),
    component: Index,
});
const TESTIMONIALS = [
    {
        stage: "Class 11 & 12 at Sri Medha V",
        heading: "Start Your CA Journey Early",
        desc: "Begin your CA Foundation preparation alongside Intermediate at Sri Medha V Junior College with expert guidance, structured learning, and a career-focused curriculum.",
        image: ca1,
    },
    {
        stage: "CA Foundation",
        heading: "Build a Strong Foundation",
        desc: "Develop a solid understanding of Accounting, Business Laws, Economics, and Mathematics while preparing for the CA Foundation examination.",
        image: ca2,
    },
    {
        stage: "CA Intermediate",
        heading: "Advance Towards Your Goal",
        desc: "Strengthen your expertise in taxation, auditing, financial management, and corporate laws as you progress to the next level.",
        image: ca3,
    },
    {
        stage: "Articleship Training",
        heading: "Learn Through Practical Experience",
        desc: "Gain hands-on exposure to auditing, taxation, compliance, and professional practices under experienced Chartered Accountants.",
        image: ca4,
    },
    {
        stage: "CA Final",
        heading: "Prepare for Professional Excellence",
        desc: "Master advanced concepts and develop the skills required to successfully clear the CA Final examination.",
        image: ca5,
    },
    {
        stage: "Become a Chartered Accountant",
        heading: "Achieve Your Dream Career",
        desc: "Join the ranks of respected finance professionals and unlock opportunities in auditing, taxation, consulting, finance, and entrepreneurship.",
        image: ca6,
    },
];
const SCROLL_RANGE = 720;
function lerp(a, b, t) {
    return a + (b - a) * t;
}
function Index() {
    const navigate = useNavigate();
    const [progress, setProgress] = useState(0);
    const [active, setActive] = useState(0);
    const scrollY = useRef(0);
    const smoothed = useRef(0);
    const rafId = useRef(null);
    // Lock body scrolling while this route is mounted (sky uses custom wheel scrolling)
    useEffect(() => {
        const prevHtml = document.documentElement.style.overflow;
        const prevBody = document.body.style.overflow;
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        return () => {
            document.documentElement.style.overflow = prevHtml;
            document.body.style.overflow = prevBody;
        };
    }, []);
    useEffect(() => {
        const tick = () => {
            smoothed.current += (scrollY.current - smoothed.current) * 0.2;
            const next = smoothed.current / SCROLL_RANGE;
            setProgress((prev) => (Math.abs(prev - next) > 0.0005 ? next : prev));
            rafId.current = requestAnimationFrame(tick);
        };
        rafId.current = requestAnimationFrame(tick);
        const onWheel = (e) => {
            const newScrollY = Math.max(0, Math.min(SCROLL_RANGE, scrollY.current + e.deltaY * 2.4));
            if (newScrollY !== scrollY.current) {
                e.preventDefault();
                scrollY.current = newScrollY;
            }
        };
        let touchStart = 0;
        let touchStartX = 0;
        let touchStartY = 0;
        const onTouchStart = (e) => {
            touchStart = e.touches[0].clientY;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
        };
        const onTouchMove = (e) => {
            const dy = touchStart - e.touches[0].clientY;
            touchStart = e.touches[0].clientY;
            scrollY.current = Math.max(0, Math.min(SCROLL_RANGE, scrollY.current + dy * 3.4));
        };
        const onTouchEnd = (e) => {
            const dX = e.changedTouches[0].clientX - touchStartX;
            const dY = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dX) > 60 && Math.abs(dX) > Math.abs(dY)) {
                navigate({ to: "/careerhub" });
            }
        };
        window.addEventListener("wheel", onWheel, { passive: false });
        window.addEventListener("touchstart", onTouchStart, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: true });
        window.addEventListener("touchend", onTouchEnd, { passive: true });
        return () => {
            if (rafId.current)
                cancelAnimationFrame(rafId.current);
            window.removeEventListener("wheel", onWheel);
            window.removeEventListener("touchstart", onTouchStart);
            window.removeEventListener("touchmove", onTouchMove);
            window.removeEventListener("touchend", onTouchEnd);
        };
    }, [navigate]);
    // Easing — accelerate into the window (feels like diving in)
    const eased = progress * progress * (3 - 2 * progress); // smoothstep
    const accel = Math.pow(progress, 1.15); // quick cinematic push-through
    // The whole porthole scales up dramatically — like flying through it
    const frameScale = lerp(1, 12, accel);
    // The blue pane scales further inside the frame so blue fills everything first
    const paneScale = lerp(1, 5.2, accel);
    // Frame fades out as we pass through it
    const frameOpacity = Math.max(0, 1 - Math.max(0, (progress - 0.22) / 0.28));
    // Text disappears early
    const textOpacity = Math.max(0, 1 - progress * 4.5);
    // Background darkness lifts as blue takes over
    const heroBgOpacity = Math.max(0, 1 - eased * 1.3);
    // Section 2 starts revealing once we're inside the blue, with a slight zoom-out
    const s2Progress = Math.max(0, Math.min(1, (progress - 0.24) / 0.28));
    const section2Opacity = s2Progress;
    const section2Scale = lerp(1.15, 1, s2Progress);
    const next = () => setActive((a) => (a + 1) % TESTIMONIALS.length);
    const prev = () => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    return (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="auragate-root">
      <Navbar />
      {/* HERO */}
      <section className="hero" style={{ pointerEvents: progress > 0.85 ? "none" : "auto" }}>
        <div className="hero-bg" style={{ opacity: heroBgOpacity }}/>
        <div className="vignette" style={{ opacity: heroBgOpacity }}/>

        <div className="window-wrap">
          <div className="window-frame" style={{
            transform: `scale(${frameScale})`,
            opacity: frameOpacity,
        }}>
            <div className="window-inner">
              <div className="window-pane" style={{ transform: `scale(${paneScale})` }}/>
            </div>
          </div>
        </div>

        <div className="hero-center" style={{ opacity: textOpacity }}>
          <h1 className="dream-career">
            <span className="dc-kicker">Fly towards your</span>
            <span className="dc-main">dream career</span>
          </h1>
        </div>
        <div className="scroll-cue" style={{ opacity: textOpacity }}>
          <span>Scroll to begin your journey <span style={{ marginLeft: "6px" }}>↓</span></span>
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="section-two" style={{
            opacity: section2Opacity,
            transform: `scale(${section2Scale})`,
            pointerEvents: section2Opacity > 0.5 ? "auto" : "none",
        }}>
        <div className="clouds"/>
        <div className="carousel">
          {TESTIMONIALS.map((item, i) => {
            const offset = i - active;
            const wrapped = offset > TESTIMONIALS.length / 2
                ? offset - TESTIMONIALS.length
                : offset < -TESTIMONIALS.length / 2
                    ? offset + TESTIMONIALS.length
                    : offset;
            const abs = Math.abs(wrapped);
            if (abs > 2)
                return null;
            const isActive = wrapped === 0;
            // Semicircular arc layout — cards fan around a bottom pivot
            const radius = 520;
            const angleStep = 14; // degrees between cards
            const angle = wrapped * angleStep;
            const rad = (angle * Math.PI) / 180;
            const x = Math.sin(rad) * radius;
            const y = (1 - Math.cos(rad)) * radius * 0.35;
            const scale = isActive ? 1 : 0.82 - (abs - 1) * 0.08;
            const opacity = isActive ? 1 : abs === 1 ? 0.7 : 0.35;
            return (<div key={i} className={`card ${isActive ? "active" : ""}`} style={{
                    transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${angle}deg) scale(${scale})`,
                    zIndex: 10 - abs,
                    opacity,
                }}>
                <div className="card-stage">{item.stage}</div>
                <div className="card-image" style={{ backgroundImage: `url(${item.image})` }}/>
                <h3 className="card-heading">{item.heading}</h3>
                <p className="card-desc">{item.desc}</p>
              </div>);
        })}
        </div>

        <div className="nav-buttons">
          <button onClick={prev} aria-label="Previous">‹</button>
          <button onClick={next} aria-label="Next">›</button>
        </div>
      </section>

      <style>{`
        .auragate-root {
          position: fixed;
          inset: 0;
          overflow: hidden;
          font-family: 'Playfair Display', Georgia, serif;
        }
        .hero {
          position: absolute;
          inset: 0;
          background: #1a1c1f;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 85% 75% at 50% 45%, #6b6f74 0%, #4a4e53 25%, #34373b 55%, #232528 85%, #1a1c1f 100%);
          z-index: 0;
        }
        .vignette {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 820px 820px at center, transparent 40%, rgba(20,22,25,0.55) 75%, #1a1c1f 100%);
          pointer-events: none;
          z-index: 2;
        }
        .top-bar {
          position: absolute;
          top: 0; left: 0; right: 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 28px 40px;
          z-index: 5;
        }
        .logo {
          font-family: 'Dancing Script', cursive;
          font-size: 28px;
          color: white;
          font-weight: 700;
        }
        .logo-dark { color: white; }
        .watch-demo {
          background: white;
          border: none;
          padding: 10px 22px;
          border-radius: 999px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          color: #1a1a1a;
          box-shadow: 0 4px 14px rgba(0,0,0,0.2);
        }
        .window-wrap {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1;
        }
        .window-frame {
          width: 420px;
          height: 560px;
          border-radius: 150px / 260px;
          background:
            radial-gradient(ellipse at 30% 14%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.35) 18%, transparent 36%),
            linear-gradient(135deg, #ffffff 0%, #d7d8d9 18%, #8c9094 43%, #5f6469 54%, #cdd0d2 78%, #ffffff 100%);
          padding: 42px;
          box-shadow:
            inset 0 18px 24px rgba(255,255,255,0.9),
            inset 0 -24px 42px rgba(0,0,0,0.5),
            inset 14px 0 28px rgba(255,255,255,0.26),
            inset -16px 0 30px rgba(0,0,0,0.34),
            0 42px 110px rgba(0,0,0,0.66),
            0 0 0 2px rgba(255,255,255,0.28),
            0 0 0 12px rgba(36,38,40,0.25);
          position: relative;
          top: 50px;
          transform-origin: center center;
          will-change: transform, opacity;
        }
        .window-frame::before {
          /* inner metallic bezel ring */
          content: '';
          position: absolute;
          top: 20px; left: 20px; right: 20px; bottom: 20px;
          border-radius: 135px / 240px;
          background:
            linear-gradient(180deg, #777d83 0%, #f7f7f6 24%, #d3d5d6 50%, #6b7075 100%);
          box-shadow:
            inset 0 12px 18px rgba(0,0,0,0.34),
            inset 0 -8px 14px rgba(255,255,255,0.5),
            inset 0 0 0 1px rgba(0,0,0,0.2);
        }
        .window-frame::after {
          /* outer rim highlight */
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background:
            radial-gradient(ellipse at 24% 10%, rgba(255,255,255,0.75) 0%, transparent 34%),
            radial-gradient(ellipse at 78% 88%, rgba(255,255,255,0.24) 0%, transparent 44%),
            linear-gradient(90deg, rgba(255,255,255,0.25), transparent 28%, transparent 68%, rgba(0,0,0,0.28));
          pointer-events: none;
        }
        .window-inner {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 120px / 220px;
          overflow: hidden;
          background: #111;
          box-shadow:
            inset 0 0 0 5px #111315,
            inset 0 0 0 12px #454a4f,
            inset 0 0 0 15px #191b1e,
            inset 0 20px 42px rgba(0,0,0,0.9),
            inset 0 -8px 26px rgba(0,0,0,0.64);
        }
        .window-pane {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 50% 38%, #8de1f9 0%, #38C6F4 55%, #1fa9d8 100%);
          transform-origin: center;
          will-change: transform;
        }
        .window-pane::after {
          /* soft reflection sheen on the glass */
          content: '';
          position: absolute;
          top: 8%;
          left: 12%;
          width: 45%;
          height: 40%;
          background: radial-gradient(ellipse, rgba(255,255,255,0.35) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }
        .hero-center {
          position: absolute;
          left: 50%;
          bottom: calc(50% + 232px);
          top: auto;
          transform: translateX(-50%);
          text-align: center;
          color: #ffffff;
          z-index: 4;
          width: 92%;
          max-width: 760px;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .dream-career {
          margin: 0;
          font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif;
          font-weight: 400;
          font-style: italic;
          font-size: clamp(26px, 3.6vw, 46px);
          letter-spacing: 0.01em;
          color: rgba(255,255,255,0.96);
          text-shadow: 0 2px 22px rgba(0,0,0,0.7);
          line-height: 1.1;
        }
        .dc-kicker { display: block; font-weight: 300; opacity: 0.88; font-size: 0.72em; letter-spacing: 0.04em; }
        .dc-main { display: block; font-weight: 500; letter-spacing: 0.005em; }
        .scroll-cue {
          position: absolute;
          top: calc(50% + 50px);
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 5;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 10px 22px;
          border-radius: 999px;
          background: linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.05));
          border: 1px solid rgba(255,255,255,0.32);
          backdrop-filter: blur(12px);
          font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif;
          font-style: italic;
          font-size: clamp(13px, 1.3vw, 16px);
          font-weight: 500;
          letter-spacing: 0.04em;
          animation: bob 1.6s ease-in-out infinite;
          color: rgba(255,255,255,0.94);
          box-shadow: 0 16px 42px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.22);
          pointer-events: none;
        }
        .hero-sub {
          margin-top: 16px;
          font-size: 14px;
          opacity: 0.7;
          max-width: 380px;
        }
        .scroll-hint {
          position: absolute;
          bottom: 30px;
          right: 40px;
          color: rgba(255,255,255,0.5);
          font-size: 12px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          animation: bob 2s ease-in-out infinite;
          z-index: 3;
        }
        @keyframes bob {
          0%, 100% { transform: translate(-50%, -50%) translateY(0); }
          50% { transform: translate(-50%, -50%) translateY(6px); }
        }

        .section-two {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, #38C6F4 0%, #6FD8F7 100%);
          overflow: hidden;
          transform-origin: center center;
          will-change: transform, opacity;
        }
        .clouds {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 300px 80px at 12% 75%, rgba(255,255,255,0.7), transparent 70%),
            radial-gradient(ellipse 400px 100px at 88% 70%, rgba(255,255,255,0.55), transparent 70%),
            radial-gradient(ellipse 250px 60px at 50% 95%, rgba(255,255,255,0.4), transparent 70%),
            radial-gradient(ellipse 200px 50px at 30% 30%, rgba(255,255,255,0.25), transparent 70%);
          pointer-events: none;
        }
        .rw-header {
          position: absolute;
          top: 90px;
          left: 0; right: 0;
          text-align: center;
          color: white;
          z-index: 3;
          padding: 0 20px;
        }
        .rw-header h2 {
          font-size: 64px;
          font-weight: 800;
          margin: 0;
          letter-spacing: -0.02em;
          text-shadow: 0 2px 10px rgba(0,0,0,0.08);
        }
        .rw-header p {
          margin-top: 10px;
          font-size: 16px;
          font-weight: 400;
          opacity: 0.95;
          max-width: 420px;
          margin-left: auto;
          margin-right: auto;
        }
        .carousel {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -35%);
          width: 320px;
          height: 420px;
          perspective: 1200px;
        }
        .card {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 320px;
          height: 420px;
          background: rgba(255,255,255,0.25);
          border-radius: 24px;
          padding: 14px 16px 16px;
          display: flex;
          flex-direction: column;
          text-align: center;
          color: rgba(255,255,255,0.9);
          transition: transform 0.5s cubic-bezier(0.22,1,0.36,1), opacity 0.5s ease;
          backdrop-filter: blur(4px);
          box-shadow: 0 20px 50px rgba(0,0,0,0.1);
          transform-origin: center center;
          overflow: hidden;
        }
        .card.active {
          background: white;
          color: #1a1a1a;
          box-shadow: 0 40px 80px rgba(0,0,0,0.25), 0 0 60px rgba(255,255,255,0.4);
        }
        .card-stage {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          opacity: 0.75;
          margin-bottom: 8px;
        }
        .card-image {
          width: 100%;
          height: 58%;
          border-radius: 16px;
          background-size: cover;
          background-position: center;
          background-color: rgba(255,255,255,0.15);
          flex-shrink: 0;
        }
        .card-heading {
          font-size: 16px;
          font-weight: 700;
          margin: 10px 0 6px;
          line-height: 1.2;
          letter-spacing: -0.01em;
        }
        .card-desc {
          font-size: 11.5px;
          line-height: 1.4;
          margin: 0;
          opacity: 0.85;
          font-weight: 400;
        }
        .nav-buttons {
          position: absolute;
          bottom: 60px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 14px;
          z-index: 5;
        }
        .nav-buttons button {
          width: 48px;
          height: 48px;
          border-radius: 999px;
          border: none;
          background: white;
          color: #38C6F4;
          font-size: 24px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 6px 18px rgba(0,0,0,0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
        }
        .nav-buttons button:hover { transform: scale(1.05); }

        @media (max-width: 768px) {
          .hero-center {
            bottom: calc(50% + min(31vh, 230px) - 38px);
            top: auto;
          }
          .window-frame { width: 78vw; max-width: 360px; height: 62vh; max-height: 460px; top: 40px; }
          .scroll-cue { top: calc(50% + 40px); }
          .hero-text h1 { font-size: 36px; }
          .hero-text .script { font-size: 42px; }
          .rw-header h2 { font-size: 40px; }
          .carousel { width: 240px; height: 340px; }
          .nav-buttons { bottom: 28px; }
          .nav-buttons button { width: 54px; height: 54px; font-size: 26px; }
        }
      `}</style>
    </motion.div>);
}
