import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Activity, Bell, BookOpenCheck, BriefcaseBusiness, ChevronDown, CircleHelp, Command,
  FileUp, FolderKanban, LayoutDashboard, LogOut, Search, Settings2, ShieldCheck,
  Sparkles, X,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { handoverProjects } from "@/lib/handover-data";

const navigation = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", to: "/projects", icon: FolderKanban },
  { label: "Export / Import", to: "/export-import", icon: FileUp },
  { label: "AI Assistant", to: "/assistant", icon: Sparkles },
  { label: "Settings", to: "/settings", icon: Settings2 },
] as const;

export function HandoverShell({ children }: { children: React.ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return normalized
      ? handoverProjects.filter((project) => `${project.name} ${project.description} ${project.lead}`.toLowerCase().includes(normalized))
      : [];
  }, [query]);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
        document.getElementById("workspace-search")?.focus();
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setNotificationsOpen(false);
        setAccountOpen(false);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="workspace-frame">
      <aside className="workspace-sidebar">
        <Link to="/dashboard" className="brand-lockup" aria-label="HandoverPulse dashboard">
          <span className="brand-mark"><Activity size={20} strokeWidth={2.4} /></span>
          <span className="brand-name">Handover<span>Pulse</span></span>
        </Link>
        <div className="workspace-selector">
          <div className="workspace-icon"><BriefcaseBusiness size={16} /></div>
          <div className="workspace-selector-copy"><span>Workspace</span><strong>Acme Studio</strong></div>
          <ChevronDown size={15} className="workspace-chevron" />
        </div>
        <p className="sidebar-label">WORKSPACE</p>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map(({ label, to, icon: Icon }) => {
            const active = path === to || (to === "/projects" && path.startsWith("/projects/"));
            return (
              <Link key={to} to={to} className={`sidebar-link${active ? " is-active" : ""}`} aria-current={active ? "page" : undefined}>
                <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
                {label === "Export / Import" && <span className="sidebar-new-dot" aria-label="New" />}
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-help">
          <span className="help-illustration"><BookOpenCheck size={19} /></span>
          <strong>New to a project?</strong>
          <span>Get the context you need to keep work moving.</span>
          <Link to="/projects" className="text-link">Browse projects <span aria-hidden="true">→</span></Link>
        </div>
        <div className="sidebar-trust"><ShieldCheck size={15} /><span>Private to your workspace</span></div>
      </aside>

      <div className="workspace-main">
        <header className="workspace-topbar">
          <div className="mobile-brand"><span className="brand-mark"><Activity size={18} /></span><span className="brand-name">Handover<span>Pulse</span></span></div>
          <div className={`top-search${searchOpen ? " is-open" : ""}`}>
            <Search size={17} aria-hidden="true" />
            <Input id="workspace-search" aria-label="Search workspace" placeholder="Search projects, files, and notes..." value={query} onFocus={() => setSearchOpen(true)} onChange={(event) => { setQuery(event.target.value); setSearchOpen(true); }} onKeyDown={(event) => { if (event.key === "Enter" && filteredProjects[0]) void navigate({ to: "/projects/$projectId", params: { projectId: filteredProjects[0].id } }); }} />
            <span className="search-shortcut"><Command size={12} /> K</span>
            {searchOpen && query && <div className="search-results" role="listbox" aria-label="Project search results">
              {filteredProjects.length ? filteredProjects.map((project) => <Link key={project.id} to="/projects/$projectId" params={{ projectId: project.id }} className="search-result" onClick={() => { setSearchOpen(false); setQuery(""); }}><FolderKanban size={17} /><span><strong>{project.name}</strong><small>{project.lead} · {project.status}</small></span></Link>) : <p className="search-empty">No matching projects</p>}
            </div>}
            {searchOpen && <button className="search-dismiss" aria-label="Close search" onClick={() => { setSearchOpen(false); setQuery(""); }}><X size={14} /></button>}
          </div>
          <div className="topbar-actions">
            <div className="top-action-wrap">
              <Button variant="ghost" size="icon" aria-label="Notifications" className="top-icon-button" onClick={() => { setNotificationsOpen(!notificationsOpen); setAccountOpen(false); }}><Bell size={19} strokeWidth={1.8} /><span className="notification-indicator" /></Button>
              {notificationsOpen && <div className="top-popover notification-popover"><div className="popover-heading"><strong>Notifications</strong><span className="tiny-count">2</span></div><div className="notice-item"><span className="notice-icon notice-lavender"><CircleHelp size={16} /></span><span><strong>Onboarding waiting</strong><small>Atlas design system · due today</small></span></div><div className="notice-item"><span className="notice-icon notice-blue"><Sparkles size={16} /></span><span><strong>Handover updated</strong><small>Northstar analytics · yesterday</small></span></div></div>}
            </div>
            <div className="top-action-wrap">
              <Button variant="ghost" className="account-button" aria-expanded={accountOpen} onClick={() => { setAccountOpen(!accountOpen); setNotificationsOpen(false); }}><span className="user-avatar">MC</span><span className="account-name">Morgan Chen</span><ChevronDown size={14} /></Button>
              {accountOpen && <div className="top-popover account-popover"><div className="account-popover-info"><strong>Morgan Chen</strong><span>morgan@acme.studio</span></div><Button variant="ghost" className="sign-out-button" onClick={() => void signOut()}><LogOut size={15} /> Sign out</Button></div>}
            </div>
          </div>
        </header>
        <main className="workspace-content">{children}</main>
        <footer className="workspace-footer"><span>HandoverPulse</span><span className="footer-separator" /><span>Keep good work moving.</span></footer>
      </div>
      {(notificationsOpen || accountOpen) && <button aria-label="Close menu" className="popover-dismiss" onClick={() => { setNotificationsOpen(false); setAccountOpen(false); }} />}
      {searchOpen && <button aria-label="Close search results" className="search-scrim" onClick={() => { setSearchOpen(false); setQuery(""); }} />}
    </div>
  );
}