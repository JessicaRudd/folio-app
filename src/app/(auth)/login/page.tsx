"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn, signUp, signInWithGoogle } from "@/lib/firebase/auth";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isLogin) {
        await signIn(email, password);
      } else {
        await signUp(email, password, displayName);
      }
      router.push("/");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithGoogle();
      router.push("/");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Google sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-surface">
      <div className="w-full max-w-md space-y-12">
        {/* Editorial Brand Header */}
        <div className="text-center space-y-4">
          <Link href="/" className="font-serif text-5xl font-bold tracking-tighter text-on-surface hover:opacity-80 transition-opacity">
            Folio
          </Link>
          <p className="text-sm font-label uppercase tracking-[0.2em] text-outline">
            {isLogin ? "Welcome back to the archive" : "Begin your curation journey"}
          </p>
        </div>

        {/* Authentication Form */}
        <div className="bg-surface-container-low p-10 rounded-2xl shadow-sm border border-outline-variant/10 space-y-8">
          {error && (
            <div className="p-4 bg-error-container text-on-error-container text-xs rounded-lg border border-error/20 flex items-center gap-3">
              <span className="material-symbols-outlined text-sm">error</span>
              {error}
            </div>
          )}

          {/* Social Sign In */}
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 bg-surface-container-highest border border-outline-variant/20 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-surface-container-high transition-all active:scale-[0.98]"
          >
            <img src="https://www.gstatic.com/firebase/anonymous-scan.png" className="w-4 h-4 hidden" alt="" />
            {/* Using a simple circle as a placeholder for Google logo if needed, or just text */}
            <span className="text-on-surface">Continue with Google</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-outline-variant/20"></div>
            <span className="text-[10px] text-outline font-bold uppercase tracking-widest">or</span>
            <div className="h-px flex-1 bg-outline-variant/20"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              {!isLogin && (
                <div className="space-y-2 border-b border-outline-variant/30 focus-within:border-on-surface transition-colors">
                  <label className="text-[10px] uppercase tracking-widest text-outline font-bold">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Elena Moretti"
                    className="w-full bg-transparent py-2 outline-none text-on-surface font-serif text-lg italic"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                  />
                </div>
              )}

              <div className="space-y-2 border-b border-outline-variant/30 focus-within:border-on-surface transition-colors">
                <label className="text-[10px] uppercase tracking-widest text-outline font-bold">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="curator@folio.art"
                  className="w-full bg-transparent py-2 outline-none text-on-surface font-serif text-lg italic"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-2 border-b border-outline-variant/30 focus-within:border-on-surface transition-colors">
                <label className="text-[10px] uppercase tracking-widest text-outline font-bold">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-transparent py-2 outline-none text-on-surface font-serif text-lg italic"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full bg-on-background text-surface py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:opacity-90 transition-all active:scale-[0.98] shadow-lg ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? "Processing..." : isLogin ? "Sign In" : "Create Account"}
            </button>
          </form>
        </div>

        {/* Toggle Switch */}
        <div className="text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-xs font-label uppercase tracking-widest text-outline hover:text-on-surface transition-colors"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </button>
        </div>
      </div>

      {/* Decorative Stamp (Subtle) */}
      <div className="fixed bottom-12 right-12 opacity-5 pointer-events-none select-none">
        <div className="border-4 border-on-surface rounded-full w-48 h-48 flex items-center justify-center p-4 rotate-12">
            <div className="border-2 border-on-surface rounded-full w-full h-full flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Authentic</span>
              <span className="font-serif italic text-2xl">Folio</span>
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase">Private</span>
            </div>
        </div>
      </div>
    </div>
  );
}
