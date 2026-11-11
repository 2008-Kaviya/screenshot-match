import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, FileQuestion, MessageSquareText, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HandoverShell } from "@/components/handover-shell";

export const Route = createFileRoute("/_authenticated/assistant")({
  head: () => ({ meta: [
    { title: "AI Assistant · HandoverPulse" },
    { name: "description", content: "Explore a project-aware assistant for handover questions and team knowledge." },
    { property: "og:title", content: "AI Assistant · HandoverPulse" },
    { property: "og:description", content: "Explore a project-aware assistant for handover questions and team knowledge." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: AssistantPage,
});

function AssistantPage() {
  return <HandoverShell><div className="assistant-page"><section className="page-intro"><div><div className="breadcrumb-line"><span>Workspace</span><span>/</span><strong>AI Assistant</strong></div><span className="section-kicker">PROJECT-AWARE KNOWLEDGE</span><h1>A clearer way to pick up the thread.</h1><p>Get answers from the history, decisions and handover notes that belong to your project.</p></div></section><section className="assistant-state"><div className="assistant-state-icon"><Sparkles size={25} /></div><span className="section-kicker">ASSISTANT NOT CONNECTED</span><h2>Your project context is ready to grow.</h2><p>AI answers aren’t connected yet. Once a workspace knowledge service is configured, this page can help new teammates find the right decision and next step.</p><div className="assistant-state-points"><span><BookOpenCheck size={16} /> Handover-aware answers</span><span><FileQuestion size={16} /> Sources alongside each response</span><span><ShieldCheck size={16} /> Workspace-only access</span></div><Button asChild variant="outline"><Link to="/export-import">Prepare project knowledge <ArrowRight size={15} /></Link></Button></section><div className="assistant-sample-row"><span className="assistant-sample-icon"><MessageSquareText size={16} /></span><span><strong>How does this assistant work?</strong><small>No AI responses are generated until an assistant service is connected.</small></span></div></div></HandoverShell>;
}