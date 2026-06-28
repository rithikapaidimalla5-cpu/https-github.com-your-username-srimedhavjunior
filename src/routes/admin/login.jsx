import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { authService, isSupabaseConfigured } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { KeyRound, Mail, AlertCircle, Sparkles, HelpCircle, ChevronLeft } from "lucide-react";
import { toast } from "sonner";
import logoImg from "@/assets/logo.png";

export const Route = createFileRoute("/admin/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Empty by default for clean typing

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email.trim() || !password) {
      setErrorMsg("Please enter both email and password");
      return;
    }

    setLoading(true);
    try {
      const res = await authService.signIn(email, password);
      if (res.success) {
        toast.success("Successfully logged in!");
        navigate({ to: "/admin" });
      } else {
        setErrorMsg(res.error || "Invalid username or password");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("An unexpected error occurred during login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-start">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors group"
          >
            <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to website
          </a>
        </div>

        <div className="flex flex-col items-center text-center">
          <img src={logoImg} alt="Sri Medha V Logo" className="h-20 w-20 object-contain mb-3" />
          <h2 className="font-sans text-2xl font-bold tracking-tight text-slate-900">
            Sri Medha V Junior College
          </h2>
          <p className="mt-1 text-sm text-slate-500 font-medium">Admissions CRM Portal</p>
        </div>

        <Card className="border-slate-200/80 shadow-glow rounded-3xl overflow-hidden bg-white">
          <CardHeader className="space-y-1 bg-[#1B293F]/5 border-b border-slate-100 px-6 py-5">
            <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-slate-700" />
              Administrative Access
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              Enter your credentials below to access the management dashboard.
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4 pt-6 px-6">
              {/* Alert notice if in Sandbox Mode */}
              {!isSupabaseConfigured && (
                <Alert className="bg-amber-50 border-amber-200 text-amber-900 rounded-2xl">
                  <AlertCircle className="h-4 w-4 text-amber-700 mt-0.5 shrink-0" />
                  <div>
                    <AlertTitle className="text-xs font-semibold text-amber-800 flex items-center gap-1.5">
                      Sandbox Mock Mode Active
                      <Sparkles className="h-3 w-3 text-amber-500 animate-pulse" />
                    </AlertTitle>
                    <AlertDescription className="text-[11px] leading-relaxed text-amber-700 mt-0.5">
                      Database variables are not set. Try logging in with the prefilled test
                      account:
                      <code className="block bg-amber-100 px-1.5 py-0.5 rounded font-mono text-[10px] text-amber-900 mt-1">
                        admin@srimedhav.edu / admin123
                      </code>
                    </AlertDescription>
                  </div>
                </Alert>
              )}

              <div className="space-y-1.5">
                <Label
                  htmlFor="email"
                  className="text-xs font-medium text-slate-700 uppercase tracking-wider"
                >
                  Email address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@srimedhav.edu"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMsg) setErrorMsg("");
                    }}
                    className="pl-9 h-10 rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label
                    htmlFor="password"
                    className="text-xs font-medium text-slate-700 uppercase tracking-wider"
                  >
                    Password
                  </Label>
                  <Link
                    to="/admin/reset-password"
                    className="text-xs text-[#1B293F] font-semibold hover:underline"
                  >
                    Forgot?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  className="h-10 rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800"
                />
              </div>
            </CardContent>

            <CardFooter className="pb-6 pt-2 px-6 flex flex-col gap-3">
              {errorMsg && (
                <div className="w-full text-xs font-medium text-red-500 flex items-start gap-1.5 bg-red-50/50 p-2.5 rounded-lg border border-red-100">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 bg-[#1B293F] text-white hover:bg-[#1B293F]/90 rounded-xl shadow-soft font-semibold text-sm font-sans flex items-center justify-center gap-2"
              >
                {loading ? "Authenticating..." : "Sign In to Dashboard"}
              </Button>
            </CardFooter>
          </form>
        </Card>

        {isSupabaseConfigured && (
          <div className="text-center text-xs text-slate-400 flex items-center justify-center gap-1">
            <HelpCircle className="h-3 w-3" />
            Protected by Supabase Access Controls
          </div>
        )}
      </div>
    </div>
  );
}
