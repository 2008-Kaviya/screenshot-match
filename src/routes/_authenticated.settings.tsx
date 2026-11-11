import { createFileRoute } from "@tanstack/react-router";
import { Bell, Building2, LockKeyhole, ShieldCheck, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HandoverShell } from "@/components/handover-shell";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({ meta: [
    { title: "Settings · HandoverPulse" },
    { name: "description", content: "View workspace access, profile and notification settings for HandoverPulse." },
    { property: "og:title", content: "Settings · HandoverPulse" },
    { property: "og:description", content: "View workspace access, profile and notification settings for HandoverPulse." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: SettingsPage,
});

function SettingsPage() {
  return <HandoverShell><div className="settings-page"><section className="page-intro"><div><div className="breadcrumb-line"><span>Workspace</span><span>/</span><strong>Settings</strong></div><span className="section-kicker">YOUR WORKSPACE</span><h1>Settings</h1><p>Workspace preferences and account access.</p></div></section><section className="settings-list"><div className="settings-row"><span className="settings-icon"><UserRound size={18} /></span><span><strong>Account</strong><small>Morgan Chen · morgan@acme.studio</small></span><Badge variant="outline" className="settings-readonly">Managed by your company</Badge></div><div className="settings-row"><span className="settings-icon settings-icon-blue"><Building2 size={18} /></span><span><strong>Workspace</strong><small>Acme Studio · Team handovers</small></span><Badge variant="outline" className="settings-readonly">Company workspace</Badge></div><div className="settings-row"><span className="settings-icon settings-icon-mint"><ShieldCheck size={18} /></span><span><strong>Privacy &amp; security</strong><small>Your company manages who can sign in to this workspace.</small></span><span className="settings-secure-state"><i />Protected</span></div><div className="settings-row"><span className="settings-icon settings-icon-lavender"><Bell size={18} /></span><span><strong>Notifications</strong><small>Notification preferences are managed by the workspace.</small></span><Badge variant="outline" className="settings-readonly">Defaults</Badge></div><div className="settings-row"><span className="settings-icon settings-icon-rose"><LockKeyhole size={18} /></span><span><strong>Password</strong><small>Reset your password to keep account access secure.</small></span><Button variant="outline" size="sm" onClick={() => { window.location.href = "/forgot-password"; }}>Reset password</Button></div></section><p className="settings-footnote">Workspace account details shown are illustrative. Your sign-in uses your company’s authorized account.</p></div></HandoverShell>;
}