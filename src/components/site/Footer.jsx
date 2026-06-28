import { Link, useRouterState } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import logoImg from "@/assets/logo.png";
export function Footer() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <footer className="mt-16 border-t border-border bg-primary text-primary-foreground">
      <div className="container-page py-16">
        <div className="grid gap-12 grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link to="/admin" className="group flex w-fit items-center gap-3.5 outline-none">
              <div className="grid h-16 w-16 place-items-center rounded-xl bg-white/10 transition-transform group-hover:scale-105">
                <img
                  src={logoImg}
                  alt="Sri Medha V Logo"
                  className="h-full w-full object-contain p-0.5"
                />
              </div>
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold transition-colors group-hover:text-white">
                  Sri Medha V
                </div>
                <div className="text-[0.68rem] uppercase tracking-[0.18em] text-primary-foreground/70 transition-colors group-hover:text-primary-foreground/90">
                  Junior College
                </div>
              </div>
            </Link>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-primary-foreground/70">
              Shaping disciplined minds and confident futures through rigorous academics,
              mentorship, and a culture of excellence.
            </p>
          </div>

          <div>
            <div className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground/60">
              Explore
            </div>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: "/", l: "About" },
                { to: "/courses", l: "Courses Offered" },
                { to: "/careerhub", l: "CareerHub" },
                { to: "/gallery", l: "Gallery" },
                { to: "/admin", l: "Admin Portal" },
              ].map((i) => (
                <li key={i.to}>
                  <Link
                    to={i.to}
                    replace={pathname !== "/"}
                    className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    {i.l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground/60">
              Contact
            </div>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                <span>+91 90000 00000</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="break-all">info@srimedhavjc.edu.in</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Hyderabad, Telangana, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Sri Medha V Junior College. All rights reserved.</div>
          <div>Crafted with care for students and parents.</div>
        </div>
      </div>
    </footer>
  );
}
