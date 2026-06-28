import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { authService } from "@/lib/supabase";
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
import { KeyRound, Mail, ArrowLeft, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
export const Route = createFileRoute("/admin/reset-password")({
  component: ResetPasswordPage,
});
function ResetPasswordPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [linkSent, setLinkSent] = useState(false);
  // Check if user has navigated to reset password using an access token (i.e. is updating password)
  const isUpdatingPassword =
    typeof window !== "undefined" && window.location.hash.includes("type=recovery");
  const handleRequestReset = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }
    setLoading(true);
    try {
      const res = await authService.resetPassword(email);
      if (res.success) {
        setLinkSent(true);
        toast.success("Password reset request sent! Check your inbox.");
      } else {
        toast.error(res.error || "Failed to submit reset request");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to request password reset");
    } finally {
      setLoading(false);
    }
  };
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      toast.error("Please fill in both fields");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      const res = await authService.updatePassword(password);
      if (res.success) {
        toast.success("Password updated successfully! You can now log in.");
        navigate({ to: "/admin/login" });
      } else {
        toast.error(res.error || "Failed to update password");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update password");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1B293F] text-white font-bold text-2xl shadow-elevated mb-3">
            M
          </div>
          <h2 className="font-sans text-2xl font-bold tracking-tight text-slate-900">
            Sri Medha V Junior College
          </h2>
          <p className="mt-1 text-sm text-slate-500 font-medium">Admissions CRM Portal</p>
        </div>

        <Card className="border-slate-200/80 shadow-glow rounded-3xl overflow-hidden bg-white">
          <CardHeader className="space-y-1 bg-[#1B293F]/5 border-b border-slate-100 px-6 py-5">
            <CardTitle className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-slate-700" />
              {isUpdatingPassword ? "Update Password" : "Reset Password"}
            </CardTitle>
            <CardDescription className="text-xs text-slate-500">
              {isUpdatingPassword
                ? "Enter your new password below to update your account."
                : "Enter your registered email to receive a recovery link."}
            </CardDescription>
          </CardHeader>

          {isUpdatingPassword ? (
            <form onSubmit={handleUpdatePassword}>
              <CardContent className="space-y-4 pt-6 px-6">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="pass"
                    className="text-xs font-medium text-slate-700 uppercase tracking-wider"
                  >
                    New Password
                  </Label>
                  <Input
                    id="pass"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-10 rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800"
                    placeholder="••••••••"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="conf-pass"
                    className="text-xs font-medium text-slate-700 uppercase tracking-wider"
                  >
                    Confirm Password
                  </Label>
                  <Input
                    id="conf-pass"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-10 rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800"
                    placeholder="••••••••"
                  />
                </div>
              </CardContent>

              <CardFooter className="pb-6 pt-2 px-6 flex flex-col gap-3">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 bg-[#1B293F] text-white hover:bg-[#1B293F]/90 rounded-xl font-semibold text-sm shadow-soft"
                >
                  {loading ? "Saving Password..." : "Update Password"}
                </Button>
                <Link
                  to="/admin/login"
                  className="text-xs text-slate-500 font-semibold hover:underline flex items-center gap-1.5 self-center"
                >
                  <ArrowLeft className="h-3 w-3" />
                  Back to login
                </Link>
              </CardFooter>
            </form>
          ) : linkSent ? (
            <CardContent className="pt-8 pb-8 px-6 text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-slate-900 text-sm">Check your email</h3>
                <p className="text-xs text-slate-500 max-w-[280px] mx-auto leading-relaxed">
                  We've sent a password recovery link to{" "}
                  <span className="font-semibold text-slate-700">{email}</span>. Click the link in
                  the email to set a new password.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  to="/admin/login"
                  className="inline-flex items-center gap-1.5 text-xs text-[#1B293F] font-semibold hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Return to login
                </Link>
              </div>
            </CardContent>
          ) : (
            <form onSubmit={handleRequestReset}>
              <CardContent className="space-y-4 pt-6 px-6">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="email"
                    className="text-xs font-medium text-slate-700 uppercase tracking-wider"
                  >
                    Registered Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="admin@srimedhav.edu"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-9 h-10 rounded-xl border border-slate-200 focus:border-slate-800 focus:ring-slate-800"
                    />
                  </div>
                </div>
              </CardContent>

              <CardFooter className="pb-6 pt-2 px-6 flex flex-col gap-3">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 bg-[#1B293F] text-white hover:bg-[#1B293F]/90 rounded-xl font-semibold text-sm shadow-soft"
                >
                  {loading ? "Sending Link..." : "Send Reset Link"}
                </Button>
                <Link
                  to="/admin/login"
                  className="text-xs text-slate-500 font-semibold hover:underline flex items-center gap-1.5 self-center"
                >
                  <ArrowLeft className="h-3 w-3" />
                  Back to login
                </Link>
              </CardFooter>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}
