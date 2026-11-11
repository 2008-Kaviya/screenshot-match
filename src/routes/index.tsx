import { useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Activity, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Sign in · HandoverPulse" },
    { name: "description", content: "Secure sign-in to your HandoverPulse project workspace." },
    { property: "og:title", content: "Sign in · HandoverPulse" },
    { property: "og:description", content: "Secure sign-in to your HandoverPulse project workspace." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: SignInPage,
});

function SignInPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);
    if (authError) {
      setError("We couldn’t sign you in with those details. Check your email and password or contact your workspace admin.");
      return;
    }
    await navigate({ to: "/dashboard", replace: true });
  }

  return <div className="auth-page"><div className="auth-presentation"><header className="auth-brand"><span className="brand-mark"><Activity size={21} strokeWidth={2.4} /></span><span className="brand-name">Handover<span>Pulse</span></span></header><div className="presentation-body"><span className="auth-eyebrow"><span /> PROJECT KNOWLEDGE, CARRIED FORWARD</span><h1>Keep good work<br />moving forward.</h1><p>Everything your next teammate needs to continue with clarity, confidence and momentum.</p><div className="handover-visual" aria-hidden="true"><div className="visual-topline"><span><i /> LIVE HANDOVER</span><span>PROJECT 01 / 03</span></div><div className="visual-title"><div className="visual-avatar">AD</div><span><strong>Atlas design system</strong><small>Project knowledge, in context</small></span><span className="visual-live"><i /> Ready</span></div><div className="visual-trail"><div className="trail-line"><i /><i /><i /><i /></div><div className="trail-item"><span className="trail-mark trail-done">✓</span><span><strong>Project foundations</strong><small>Captured by Maya Chen</small></span><span className="trail-time">Complete</span></div><div className="trail-item"><span className="trail-mark trail-current">02</span><span><strong>Team conventions</strong><small>Next in your handover</small></span><span className="trail-time current-time">Up next</span></div><div className="trail-item trail-muted"><span className="trail-mark">03</span><span><strong>What’s still in motion</strong><small>Open questions &amp; next steps</small></span></div></div></div><div className="presentation-footnote"><span><ShieldCheck size={15} /> Workspace-only access</span><span>Context that stays with the work</span></div></div><div className="auth-decoration decoration-one" /><div className="auth-decoration decoration-two" /></div>
    <main className="auth-panel"><div className="auth-mobile-brand"><span className="brand-mark"><Activity size={19} /></span><span className="brand-name">Handover<span>Pulse</span></span></div><div className="auth-card"><div className="auth-mobile-lock"><LockKeyhole size={19} /></div><span className="section-kicker">YOUR WORKSPACE AWAITS</span><h2>Welcome back</h2><p className="auth-card-subtitle">Sign in with your company email to continue.</p><form className="auth-form" onSubmit={(event) => void handleSubmit(event)}><div className="field-group"><Label htmlFor="company-email">Company email</Label><div className="input-with-icon"><Mail size={17} /><Input id="company-email" type="email" autoComplete="username" placeholder="you@company.com" required value={email} onChange={(event) => setEmail(event.target.value)} /></div></div><div className="field-group"><div className="label-row"><Label htmlFor="company-password">Password</Label><Link to="/forgot-password" className="forgot-link">Forgot password?</Link></div><div className="input-with-icon"><LockKeyhole size={17} /><Input id="company-password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" required value={password} onChange={(event) => setPassword(event.target.value)} /><Button type="button" variant="ghost" size="icon" className="password-toggle" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</Button></div></div>{error && <p role="alert" className="auth-error"><span>!</span>{error}</p>}<Button type="submit" className="sign-in-button" disabled={loading}>{loading ? "Signing in..." : "Sign in to workspace"}<ArrowRight size={17} /></Button></form><div className="auth-rule"><span /> <small>SECURE WORKSPACE ACCESS</small> <span /></div><div className="auth-security-note"><ShieldCheck size={16} /><span>Your workspace is private. Access is managed by your company.</span></div><div className="auth-contact"><span>Need an account?</span><span>Ask your workspace admin</span></div></div><footer className="auth-legal"><span>© 2026 HandoverPulse</span><span><ShieldCheck size={13} /> Private team knowledge</span></footer></main></div>;
}