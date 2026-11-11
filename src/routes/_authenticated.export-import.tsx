import { createFileRoute } from "@tanstack/react-router";
import { HandoverShell } from "@/components/handover-shell";
import { ImportCenter } from "@/components/import-center";

export const Route = createFileRoute("/_authenticated/export-import")({
  head: () => ({ meta: [
    { title: "Export / Import · HandoverPulse" },
    { name: "description", content: "Select project chat exports, documents or archives to prepare a private handover." },
    { property: "og:title", content: "Export / Import · HandoverPulse" },
    { property: "og:description", content: "Select project chat exports, documents or archives to prepare a private handover." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <HandoverShell><ImportCenter /></HandoverShell>,
});