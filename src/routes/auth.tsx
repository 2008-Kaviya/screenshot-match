import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowLeft, ArrowRight, MailCheck, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [
    { title: "Sign in · HandoverPulse" },
    { name: "description", content: "Sign in securely to your HandoverPulse workspace." },
    { property: "og:title", content: "Sign in · HandoverPulse" },
    { property: "og:description", content: "Sign in securely to your HandoverPulse workspace." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` });
    setLoading(false);
    if (resetError) setError("We couldn’t send a reset link just now. Please try again or contact your workspace admin.");
    else setSent(true);
  }

  return <main className="simple-auth-page"><header className="simple-auth-brand"><Link to="/" className="brand-lockup"><span className="brand-mark"><Activity size={20} /></span><span className="brand-name">Handover<span>Pulse</span></span></Link></header><section className="simple-auth-card">{sent ? <><span className="simple-auth-icon success-icon"><MailCheck size={23} /></span><span className="section-kicker">CHECK YOUR INBOX</span><h1>Reset link requested</h1><p>If an account exists for <strong>{email}</strong>, a password reset link is on its way. Check your inbox and spam folder.</p><Button asChild variant="outline" className="simple-auth-submit"><Link to="/">Back to sign in <ArrowRight size={16} /></Link></Button></> : <><Link to="/" className="back-to-sign-in"><ArrowLeft size={15} /> Back to sign in</Link><span className="simple-auth-icon"><MailCheck size={22} /></span><span className="section-kicker">ACCOUNT RECOVERY</span><h1>Forgot your password?</h1><p>Enter your company email and we’ll send a link to reset your password.</p><form className="auth-form" onSubmit={(event) => void submit(event)}><div className="field-group"><Label htmlFor="recovery-email">Company email</Label><Input id="recovery-email" type="email" autoComplete="email" placeholder="you@company.com" required value={email} onChange={(event) => setEmail(event.target.value)} /></div>{error && <p role="alert" className="auth-error"><span>!</span>{error}</p>}<Button type="submit" className="simple-auth-submit" disabled={loading}>{loading ? "Sending..." : "Send reset link"}<ArrowRight size={16} /></Button></form><div className="auth-security-note simple-security-note"><ShieldCheck size={16} /><span>Reset links expire for your protection.</span></div></>}</section><footer className="simple-auth-footer">© 2026 HandoverPulse <span>·</span> Private team knowledge</footer></main>;
}