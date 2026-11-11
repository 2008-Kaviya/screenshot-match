import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Activity, ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [
    { title: "Set a new password · HandoverPulse" },
    { name: "description", content: "Set a new password for your HandoverPulse account." },
    { property: "og:title", content: "Set a new password · HandoverPulse" },
    { property: "og:description", content: "Set a new password for your HandoverPulse account." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [validLink, setValidLink] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void (async () => {
      const recoveryType = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
      if (recoveryType) {
        const { data } = await supabase.auth.getSession();
        if (active) setValidLink(Boolean(data.session));
      }
      if (active) setChecking(false);
    })();
    return () => { active = false; };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (password.length < 8) { setError("Use at least 8 characters for your new password."); return; }
    if (password !== confirmPassword) { setError("Those passwords don’t match. Please try again."); return; }
    setLoading(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (updateError) { setError("We couldn’t update your password. The reset link may have expired; request a new one to continue."); return; }
    setDone(true);
    window.setTimeout(() => void navigate({ to: "/auth", replace: true }), 2400);
  }

  return <main className="simple-auth-page"><header className="simple-auth-brand"><Link to="/" className="brand-lockup"><span className="brand-mark"><Activity size={20} /></span><span className="brand-name">Handover<span>Pulse</span></span></Link></header><section className="simple-auth-card"><span className="simple-auth-icon"><LockKeyhole size={22} /></span><span className="section-kicker">ACCOUNT RECOVERY</span>{done ? <><h1>Password updated</h1><p>Your new password is ready. Return to sign in to access your workspace.</p><Button asChild className="simple-auth-submit"><Link to="/">Back to sign in <ArrowRight size={16} /></Link></Button></> : checking ? <><h1>Checking your link</h1><p>Please wait while we confirm your password reset link.</p></> : !validLink ? <><h1>This link isn’t available</h1><p>Your reset link may have expired or already been used. Request another link to continue.</p><Button asChild className="simple-auth-submit"><Link to="/forgot-password">Request a new link <ArrowRight size={16} /></Link></Button></> : <><h1>Choose a new password</h1><p>Use a password you haven’t used for this workspace.</p><form className="auth-form" onSubmit={(event) => void submit(event)}><div className="field-group"><Label htmlFor="new-password">New password</Label><Input id="new-password" type="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" required value={password} onChange={(event) => setPassword(event.target.value)} /></div><div className="field-group"><Label htmlFor="confirm-password">Confirm password</Label><Input id="confirm-password" type="password" autoComplete="new-password" minLength={8} placeholder="Enter it again" required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} /></div>{error && <p role="alert" className="auth-error"><span>!</span>{error}</p>}<Button type="submit" className="simple-auth-submit" disabled={loading}>{loading ? "Saving..." : "Save new password"}<ArrowRight size={16} /></Button></form></>}<div className="auth-security-note simple-security-note"><ShieldCheck size={16} /><span>Your password stays private and encrypted.</span></div></section><footer className="simple-auth-footer">© 2026 HandoverPulse <span>·</span> Private team knowledge</footer></main>;
}