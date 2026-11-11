import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BookOpenCheck, Check, CircleHelp, Clock3, FileText, FolderKanban, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HandoverShell } from "@/components/handover-shell";
import { handoverProjects, handoverTasks } from "@/lib/handover-data";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [
    { title: "Workspace overview · HandoverPulse" },
    { name: "description", content: "See active handovers, project context and next steps in your HandoverPulse workspace." },
    { property: "og:title", content: "Workspace overview · HandoverPulse" },
    { property: "og:description", content: "See active handovers, project context and next steps in your HandoverPulse workspace." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: DashboardPage,
});

const statusVariant = (status: string) => status === "Needs attention" ? "attention" : status === "Recently handed over" ? "new" : "good";

function DashboardPage() {
  return <HandoverShell><div className="dashboard-page"><section className="welcome-band"><div className="welcome-copy"><span className="section-kicker">TUESDAY, NOVEMBER 11</span><h1>Good morning, Morgan<span>.</span></h1><p>Here’s what’s moving across your workspace.</p></div><div className="welcome-mark"><span className="welcome-mark-ring"><BookOpenCheck size={22} /></span><span className="welcome-mark-sparkle sparkle-a">✳</span><span className="welcome-mark-sparkle sparkle-b">✧</span></div></section>
    <section className="dashboard-stats" aria-label="Workspace summary"><article className="stat-block"><span className="stat-icon stat-icon-blue"><FolderKanban size={17} /></span><span className="stat-label">ACTIVE PROJECTS</span><strong>03</strong><span className="stat-footnote">Across 2 project teams</span></article><article className="stat-block"><span className="stat-icon stat-icon-lavender"><Clock3 size={17} /></span><span className="stat-label">NEEDS YOUR ATTENTION</span><strong>02</strong><span className="stat-footnote"><span className="stat-trend">+1</span> since yesterday</span></article><article className="stat-block"><span className="stat-icon stat-icon-mint"><Check size={17} /></span><span className="stat-label">READY TO CONTINUE</span><strong>01</strong><span className="stat-footnote">Recently handed over</span></article></section>
    <section className="dashboard-main-grid"><div className="recent-projects"><div className="section-heading dashboard-section-heading"><div><span className="section-kicker">YOUR WORKSPACE</span><h2>Recent projects</h2></div><Button asChild variant="ghost" className="view-all-button"><Link to="/projects">All projects <ArrowRight size={15} /></Link></Button></div><div className="project-list">{handoverProjects.map((project) => <Link className="project-row" to="/projects/$projectId" params={{ projectId: project.id }} key={project.id}><span className={`project-icon project-icon-${project.color}`}>{project.initials}</span><span className="project-row-main"><span className="project-name-line"><strong>{project.name}</strong><Badge variant="outline" className={`project-status status-${statusVariant(project.status)}`}><i />{project.status}</Badge></span><span className="project-description">{project.description}</span><span className="project-update"><Clock3 size={13} />Updated {project.updated}</span></span><span className="project-progress-mini"><span className="mini-progress-copy">{project.progress}% <small>ready</small></span><span className="mini-progress-track"><i style={{ width: `${project.progress}%` }} /></span></span><ArrowUpRight size={17} className="project-open-arrow" /></Link>)}</div><Link to="/projects" className="all-projects-row"><span>Explore all handovers</span><ArrowRight size={16} /></Link></div>
    <aside className="dashboard-rail"><section className="attention-section"><div className="section-heading rail-heading"><div><span className="section-kicker">UP NEXT</span><h2>Your next steps</h2></div><span className="task-indicator">02</span></div><div className="task-list">{handoverTasks.map((task, index) => <article className="task-row" key={task.id}><span className={`task-marker ${index === 0 ? "task-marker-urgent" : ""}`}>{index === 0 ? <CircleHelp size={16} /> : <FileText size={15} />}</span><span className="task-copy"><strong>{task.title}</strong><small>{task.project}</small><span className="task-due">{task.when}</span></span></article>)}</div><Link to="/projects/$projectId" params={{ projectId: "atlas" }} className="task-link">Open first handover <ArrowRight size={14} /></Link></section><section className="assistant-card"><span className="assistant-card-icon"><Sparkles size={17} /></span><span className="section-kicker">YOUR CONTEXT COMPANION</span><h3>Start with a clear picture.</h3><p>Explore the project notes and handover highlights to get up to speed.</p><Button asChild variant="outline" className="assistant-link-button"><Link to="/assistant">Explore the assistant <ArrowRight size={14} /></Link></Button></section></aside></section>
    <section className="dashboard-recent-files"><div className="section-heading"><div><span className="section-kicker">PROJECT KNOWLEDGE</span><h2>Recently accessed</h2></div><Link to="/export-import" className="text-link">View files <ArrowRight size={14} /></Link></div><div className="recent-file-grid">{[
      { file: "Component release checklist", project: "Atlas design system", ext: "DOC", tint: "blue" },
      { file: "Event taxonomy v2", project: "Northstar analytics", ext: "CSV", tint: "lavender" },
      { file: "Partner readiness", project: "Meridian launch", ext: "PDF", tint: "mint" },
    ].map((item) => <article className="recent-file-card" key={item.file}><span className={`recent-file-icon recent-file-${item.tint}`}><FileText size={18} /><i>{item.ext}</i></span><span><strong>{item.file}</strong><small>{item.project}</small></span><ArrowUpRight size={15} className="recent-file-arrow" /></article>)}</div></section>
    <div className="workspace-sample-note"><span className="sample-note-dot" /><span>Illustrative workspace data</span><span>·</span><span>Workspace members only</span></div>
    </div></HandoverShell>;
}