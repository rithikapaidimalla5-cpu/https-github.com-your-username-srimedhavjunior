import { createFileRoute, Outlet, Link, useNavigate, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Users, LogOut, Database, AlertTriangle, Menu, X, Globe } from "lucide-react";
import { authService, isSupabaseConfigured } from "@/lib/supabase";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});
function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAuthPage =
    location.pathname.includes("/admin/login") ||
    location.pathname.includes("/admin/reset-password");
  // Load session
  const checkAuth = async () => {
    try {
      const activeSession = await authService.getSession();
      setSession(activeSession);
      if (!activeSession.user && !isAuthPage) {
        navigate({ to: "/admin/login" });
      } else if (activeSession.user && isAuthPage) {
        navigate({ to: "/admin" });
      }
    } catch (err) {
      console.error("Auth check failed", err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    checkAuth();
  }, [location.pathname]);
  // Fetch inquiries for notification badges removed
  const handleLogout = async () => {
    await authService.signOut();
    toast.success("Logged out successfully");
    navigate({ to: "/admin/login" });
  };
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-900 border-t-transparent" />
          <p className="text-sm font-medium text-slate-600">Verifying administrator session...</p>
        </div>
      </div>
    );
  }
  // If not logged in and requesting a protected admin route, show redirect screen
  if (!session?.user && !isAuthPage) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#1B293F] border-t-transparent" />
          <p className="text-sm font-medium text-slate-600">Redirecting to login portal...</p>
        </div>
      </div>
    );
  }
  // If it's an auth page (Login or Reset Password), don't show the layout frame
  if (isAuthPage) {
    return <Outlet />;
  }
  const menuItems = [
    {
      name: "Inquiries Manager",
      path: "/admin/inquiries",
      icon: Users,
    },
    {
      name: "Back to Website",
      path: "/",
      icon: Globe,
    },
  ];
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800">
      {/* Sidebar - Desktop */}
      <aside className="hidden w-64 border-r border-slate-200 bg-[#1B293F] text-white md:flex md:flex-col h-screen sticky top-0">
        <div className="flex h-16 items-center gap-2 px-6 border-b border-slate-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#1B293F] font-bold text-lg">
            M
          </div>
          <div>
            <h1 className="font-sans font-bold tracking-tight text-sm">Sri Medha V</h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">
              Admin Dashboard
            </p>
          </div>
        </div>

        {/* Database Mode Banner */}
        <div className="px-4 py-3 mx-3 my-4 rounded-xl bg-slate-900/40 border border-slate-800 flex items-start gap-2">
          {isSupabaseConfigured ? (
            <>
              <Database className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-[11px] text-slate-300">
                <span className="font-semibold text-emerald-400 block">Supabase Connected</span>
                Storing records in live database.
              </div>
            </>
          ) : (
            <>
              <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-[11px] text-slate-300">
                <span className="font-semibold text-amber-400 block">Sandbox Mock Mode</span>
                No Supabase credentials. Saving to Local Storage.
              </div>
            </>
          )}
        </div>

        <nav className="flex-1 space-y-1 px-3 py-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            // Back to Website uses a plain anchor to exit admin router context
            if (item.path === "/") {
              return (
                <a
                  key={item.name}
                  href="/"
                  className="group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  <item.icon className="h-4 w-4 text-slate-400 group-hover:text-white transition-colors duration-200" />
                  {item.name}
                </a>
              );
            }
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-white/10 text-white font-semibold shadow-soft"
                    : "text-slate-300 hover:bg-white/5 hover:text-white",
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon
                    className={cn(
                      "h-4 w-4 transition-colors duration-200",
                      isActive ? "text-white" : "text-slate-400 group-hover:text-white",
                    )}
                  />
                  {item.name}
                </div>
                {item.badge && (
                  <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User / Footer */}
        <div className="border-t border-slate-800 p-4">
          <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-900/30 p-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">
                {session?.user?.email || "Admin Counselor"}
              </p>
              <p className="text-[10px] text-slate-400">Admissions Counselor</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:bg-white/10 hover:text-white rounded-lg"
              title="Log out"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Header - Top Bar */}
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 backdrop-blur-sm px-4 md:px-8 shadow-sm sticky top-0 z-30">
          {/* Left: Mobile Toggle & Page Title */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden focus:outline-none"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h2 className="text-lg font-bold font-sans tracking-tight text-slate-900 hidden sm:block">
              Admissions Inquiries
            </h2>
          </div>

          {/* Right: User Info */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1B293F] text-white font-semibold text-xs shadow-soft">
                AC
              </div>
              <div className="hidden sm:block text-left text-xs">
                <p className="font-semibold text-slate-800">Admin Counselor</p>
                <p className="text-[10px] text-slate-500">Sri Medha V Jr. College</p>
              </div>
            </div>
          </div>
        </header>

        {/* View Content Outlet */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          {/* Slideout Content */}
          <aside className="relative flex w-full max-w-xs flex-col bg-[#1B293F] text-white p-6 shadow-xl animate-in slide-in-from-left duration-250">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-4 top-4 rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 pb-6 border-b border-slate-800">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#1B293F] font-bold text-lg">
                M
              </div>
              <div>
                <h1 className="font-sans font-bold tracking-tight text-sm">Sri Medha V</h1>
                <p className="text-[10px] text-slate-400 font-medium">Admin Dashboard</p>
              </div>
            </div>

            <div className="py-4">
              <div className="px-3 py-2.5 rounded-xl bg-slate-900/40 border border-slate-800 flex items-start gap-2">
                {isSupabaseConfigured ? (
                  <>
                    <Database className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-[11px] text-emerald-400 font-semibold">
                      Live Database
                    </span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-[11px] text-amber-400 font-semibold">
                      Mock Storage Mode
                    </span>
                  </>
                )}
              </div>
            </div>

            <nav className="flex-1 space-y-1 mt-4">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                // Back to Website uses plain anchor to exit admin router context
                if (item.path === "/") {
                  return (
                    <a
                      key={item.name}
                      href="/"
                      className="group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 text-slate-300 hover:bg-white/5 hover:text-white"
                    >
                      <item.icon className="h-4 w-4 text-slate-400 group-hover:text-white transition-colors duration-200" />
                      {item.name}
                    </a>
                  );
                }
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-white/10 text-white font-semibold"
                        : "text-slate-300 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon
                        className={cn(
                          "h-4 w-4 transition-colors duration-200",
                          isActive ? "text-white" : "text-slate-400 group-hover:text-white",
                        )}
                      />
                      {item.name}
                    </div>
                    {item.badge && (
                      <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-slate-800 pt-4">
              <div className="flex items-center justify-between gap-2 p-2">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">
                    {session?.user?.email || "Admin Counselor"}
                  </p>
                </div>
                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  className="text-slate-400 hover:bg-white/10 hover:text-white flex gap-1.5 text-xs py-1.5 h-auto px-2.5 rounded-lg"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </Button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
