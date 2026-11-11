import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HandoverShell } from "@/components/handover-shell";
import { ProjectOnboarding } from "@/components/project-onboarding";
import { projectById } from "@/lib/handover-data";

export const Route = createFileRoute("/_authenticated/projects/$projectId")({
  head: ({ params }) => {
    const project = projectById(params.projectId);
    const title = project ? `${project.name} · HandoverPulse` : "Project unavailable · HandoverPulse";
    const description = project ? `${project.description} Review the project context, files and next steps.` : "This project handover is not available.";
    return { meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ] };
  },
  beforeLoad: ({ params }) => {
    if (!projectById(params.projectId)) throw notFound();
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { projectId } = Route.useParams();
  const project = projectById(projectId);
  if (!project) return null;
  return <HandoverShell><div className="project-detail-page"><div className="breadcrumb-line project-breadcrumb"><Link to="/projects"><ArrowLeft size={14} /> Projects</Link><span>/</span><strong>{project.name}</strong></div><section className="project-overview"><div className="project-overview-icon-wrap"><span className={`project-icon project-icon-${project.color}`}>{project.initials}</span></div><div className="project-overview-copy"><span className="section-kicker">PROJECT HANDOVER</span><div className="project-overview-heading"><h1>{project.name}</h1><Badge variant="outline" className={`project-status status-${project.status === "Needs attention" ? "attention" : project.status === "Recently handed over" ? "new" : "good"}`}><i />{project.status}</Badge></div><p>{project.description}</p><div className="project-overview-meta"><span>Led by <strong>{project.lead}</strong></span><i /><span><Clock3 size={13} /> Updated {project.updated}</span><i /><span>{project.files.length} shared files</span></div></div></section><ProjectOnboarding project={project} /><section className="project-bottom-strip"><span><strong>Good context, continuous work.</strong> This handover keeps decisions and next steps close to the project.</span><Button asChild variant="ghost"><Link to="/projects"><ArrowLeft size={15} /> Back to all projects</Link></Button></section></div></HandoverShell>;
}