import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FolderKanban, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HandoverShell } from "@/components/handover-shell";
import { handoverProjects } from "@/lib/handover-data";

export const Route = createFileRoute("/_authenticated/projects")({
  head: () => ({ meta: [
    { title: "Projects · HandoverPulse" },
    { name: "description", content: "Browse active project handovers, ownership, status and next steps in your workspace." },
    { property: "og:title", content: "Projects · HandoverPulse" },
    { property: "og:description", content: "Browse active project handovers, ownership, status and next steps in your workspace." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All projects");
  const projects = useMemo(() => handoverProjects.filter((project) => `${project.name} ${project.description} ${project.lead}`.toLowerCase().includes(query.trim().toLowerCase()) && (status === "All projects" || project.status === status)), [query, status]);
  return <HandoverShell><div className="projects-page"><section className="page-intro"><div><div className="breadcrumb-line"><span>Workspace</span><span>/</span><strong>Projects</strong></div><span className="section-kicker">ALL HANDOVERS</span><h1>Projects</h1><p>Step into the work with the knowledge to move it forward.</p></div><div className="project-list-count"><span className="project-count-dot" />{handoverProjects.length} active projects</div></section><div className="projects-toolbar"><div className="projects-search"><Search size={16} /><Input aria-label="Filter projects" placeholder="Filter by project or lead..." value={query} onChange={(event) => setQuery(event.target.value)} />{query && <Button variant="ghost" size="icon" aria-label="Clear filter" onClick={() => setQuery("")}><span aria-hidden="true">×</span></Button>}</div><div className="project-filter-wrap"><SlidersHorizontal size={15} /><label htmlFor="project-status-filter">Status</label><select id="project-status-filter" value={status} onChange={(event) => setStatus(event.target.value)}><option>All projects</option><option>On track</option><option>Needs attention</option><option>Recently handed over</option></select></div></div><div className="projects-cards">{projects.length === 0 ? <div className="no-project-results"><FolderKanban size={24} /><strong>No matching projects</strong><span>Try another name, project lead, or status.</span></div> : projects.map((project) => <article className="project-card" key={project.id}><div className="project-card-top"><span className={`project-icon project-icon-${project.color}`}>{project.initials}</span><Badge variant="outline" className={`project-status status-${project.status === "Needs attention" ? "attention" : project.status === "Recently handed over" ? "new" : "good"}`}><i />{project.status}</Badge></div><span className="section-kicker">PROJECT HANDOVER</span><h2>{project.name}</h2><p>{project.description}</p><div className="project-card-meta"><div className="project-lead-avatar">{project.lead.split(" ").map((part) => part[0]).join("")}</div><span><small>Project lead</small><strong>{project.lead}</strong></span><span className="project-card-updated">Updated<br />{project.updated.split(",")[0]}</span></div><div className="card-progress-row"><span>Context ready</span><strong>{project.progress}%</strong></div><div className="progress-track card-progress"><span style={{ width: `${project.progress}%` }} /></div><Button asChild variant="outline" className="open-project-button"><Link to="/projects/$projectId" params={{ projectId: project.id }}>Open project <ArrowRight size={16} /></Link></Button></article>)}</div><p className="projects-sample-note">Project details shown are illustrative workspace examples.</p></div></HandoverShell>;
}