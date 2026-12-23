"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Lock, Mail, ArrowRight, KeyRound, AlertTriangle } from "lucide-react";
import { GlassContainer } from "@/components/UIComponents";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function AdminLoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"credentials" | "mfa">("credentials");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [factorId, setFactorId] = useState("");
  const [mfaCode, setMfaCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign-in failed.");
        return;
      }

      if (data.requiresMfa && data.factorId) {
        setFactorId(data.factorId);
        setStep("mfa");
        return;
      }

      router.replace("/admin/analytics");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  const handleMfaVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/mfa-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ factorId, code: mfaCode }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid verification code.");
        return;
      }

      router.replace("/admin/analytics");
      router.refresh();
    } catch {
      setError("Network error during MFA verification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="absolute top-5 right-5">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#00f0ff] dark:from-[#b52bff] dark:to-[#00f0ff] flex items-center justify-center text-white shadow-lg">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Admin Sign In
          </h1>
          <p className="text-xs sm:text-sm text-foreground/70">
            Private CankalSoftware analytics portal — authorised personnel only.
          </p>
        </div>

        <GlassContainer className="border border-black/10 dark:border-white/10 shadow-2xl space-y-5">
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 dark:text-rose-400 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {step === "credentials" ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="admin-email" className="block text-xs font-semibold uppercase tracking-wider text-foreground/75">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-foreground/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="owner@cankalsoftware.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]/50 dark:focus:ring-[#00f0ff]/50"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="admin-password" className="block text-xs font-semibold uppercase tracking-wider text-foreground/75">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-foreground/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-password"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]/50 dark:focus:ring-[#00f0ff]/50"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] dark:hover:opacity-90 text-white font-semibold text-sm transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  "Verifying..."
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleMfaVerify} className="space-y-4">
              <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-foreground/85 flex items-start gap-2.5">
                <KeyRound className="w-4 h-4 text-[#2563eb] dark:text-[#00f0ff] shrink-0 mt-0.5" />
                <span>
                  Enter the 6-digit verification code from your authenticator app for <strong>{email}</strong>.
                </span>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mfa-code" className="block text-xs font-semibold uppercase tracking-wider text-foreground/75">
                  Authenticator Code
                </label>
                <input
                  id="mfa-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  required
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="000000"
                  className="w-full px-4 py-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-center font-mono text-lg tracking-[0.4em] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/50 dark:focus:ring-[#00f0ff]/50"
                />
              </div>

              <button
                type="submit"
                disabled={loading || mfaCode.length !== 6}
                className="w-full py-3.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] dark:bg-gradient-to-r dark:from-[#b52bff] dark:to-[#00f0ff] text-white font-semibold text-sm transition-all shadow-lg disabled:opacity-50 cursor-pointer"
              >
                {loading ? "Verifying Code..." : "Verify & Continue"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setStep("credentials");
                  setMfaCode("");
                  setError(null);
                }}
                className="w-full text-xs text-foreground/70 hover:text-foreground underline cursor-pointer"
              >
                Back to sign in
              </button>
            </form>
          )}

          <p className="text-[11px] text-center text-foreground/55 pt-2 border-t border-black/10 dark:border-white/10">
            Not indexed • Not tracked by GA4 or Meta Pixel • Supabase Auth protected
          </p>
        </GlassContainer>
      </div>
    </div>
  );
}
