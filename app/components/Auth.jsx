"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/data";

const field = "w-full bg-transparent border-b-2 border-[var(--kc-ink)] py-3 outline-none text-[var(--kc-ink)] placeholder:text-[#8A7B60] focus:border-[#C2571B] transition-colors";

export default function AuthComponent() {
  const router = useRouter();
  const [view, setView] = useState("login");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => { if (data?.session) router.push("/Home"); }).catch(() => {});
  }, [router]);

  const toggleView = (v) => { setView(v); setMessage({ type: "", text: "" }); setPassword(""); setConfirmPassword(""); setShowPassword(false); };
  const noBackend = () => setMessage({ type: "error", text: "Accounts are offline in this demo. Continue as a guest to browse and check out." });
  const offline = (m) => /offline/i.test(m || "");

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!supabase) return noBackend();
    setLoading(true); setMessage({ type: "", text: "" });
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) { offline(error.message) ? noBackend() : setMessage({ type: "error", text: error.message }); }
      else router.push("/Home");
    } catch { setMessage({ type: "error", text: "Could not reach the server. Try again." }); }
    setLoading(false);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!supabase) return noBackend();
    if (password !== confirmPassword) return setMessage({ type: "error", text: "Passwords do not match." });
    if (password.length < 6) return setMessage({ type: "error", text: "Password must be at least 6 characters." });
    setLoading(true); setMessage({ type: "", text: "" });
    try {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
      if (error) { offline(error.message) ? noBackend() : setMessage({ type: "error", text: error.message }); }
      else if (data?.user?.identities?.length === 0) setMessage({ type: "error", text: "This email is already registered. Please log in." });
      else { setMessage({ type: "success", text: "Account created. You are signed in." }); router.push("/Home"); }
    } catch { setMessage({ type: "error", text: "Could not reach the server. Try again." }); }
    setLoading(false);
  };

  const login = view === "login";
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#F5EFE3] dark:bg-[#14100A] text-[var(--kc-ink)]">
      <div className="hidden lg:flex flex-col justify-between bg-[#1B1710] text-[#F5EFE3] p-12 relative overflow-hidden">
        <Link href="/Home" className="font-['Space_Grotesk'] text-4xl font-bold tracking-[-0.06em] no-underline text-[#F5EFE3]">kairo<span className="text-[#C2571B]">.</span></Link>
        <div>
          <p className="k-eyebrow !text-[#D9A441] mb-4">Members</p>
          <p className="font-['Space_Grotesk'] font-bold leading-[0.95] tracking-[-0.045em]" style={{ fontSize: "clamp(3rem,5vw,5rem)" }}>Your gear.<br />Your orders.<br /><span className="text-[#C2571B] italic font-medium">One place.</span></p>
        </div>
        <p className="text-xs text-[#8A7B60] tracking-widest uppercase">Free shipping over $99</p>
        <div className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full border-[40px] border-[#C2571B]/30" />
      </div>
      <div className="flex flex-col justify-center px-6 sm:px-14 py-14 max-w-xl w-full mx-auto">
        <Link href="/Home" className="lg:hidden font-['Space_Grotesk'] text-3xl font-bold tracking-[-0.06em] no-underline text-[var(--kc-ink)] mb-10">kairo<span className="text-[#C2571B]">.</span></Link>
        <p className="k-eyebrow mb-3">{login ? "Sign in" : "Create account"}</p>
        <h1 className="font-['Space_Grotesk'] text-5xl font-bold tracking-[-0.045em] leading-none mb-8">{login ? "Welcome back." : "Join kairo."}</h1>
        {message.text && <div className={`mb-6 p-3 text-sm border-2 ${message.type === "error" ? "border-[#C2571B] text-[#A84813] dark:text-[#DF9C6C]" : "border-[var(--kc-ink)]"}`}>{message.text}</div>}
        <form onSubmit={login ? handleLogin : handleRegister} className="space-y-6">
          {!login && <input className={field} type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full name" />}
          <input className={field} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
          <div className="relative">
            <input className={field} type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ borderRadius: 0 }} className="absolute right-0 top-1/2 -translate-y-1/2 text-[#8A7B60]">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>
          {!login && <input className={field} type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm password" />}
          <button type="submit" disabled={loading} className="k-btn w-full justify-center">{loading ? "One moment..." : login ? "Sign in" : "Create account"} <ArrowRight size={16} /></button>
        </form>
        <p className="mt-8 text-sm text-[#665A45] dark:text-[#B3A488]">{login ? "New here? " : "Already a member? "}<button type="button" onClick={() => toggleView(login ? "register" : "login")} style={{ borderRadius: 0 }} className="font-semibold text-[#C2571B] underline">{login ? "Create an account" : "Sign in"}</button></p>
        <Link href="/Home" className="mt-4 text-xs uppercase tracking-widest text-[var(--kc-ink)] no-underline hover:text-[#C2571B]">Or continue as guest →</Link>
      </div>
    </div>
  );
}
