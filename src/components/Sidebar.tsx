"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const groups = [
  { title: "WORKSPACE", links: [
    { href: "/", label: "Overview", icon: "◫" },
    { href: "/copilot", label: "AI Copilot", icon: "✳" },
    { href: "/operations", label: "Reconciliation", icon: "⇄" },
    { href: "/agents", label: "Agent Network", icon: "⬡", badge: "5" },
  ]},
  { title: "INTELLIGENCE", links: [
    { href: "/goals", label: "Objectives", icon: "◎" },
    { href: "/audit", label: "Evidence Ledger", icon: "⌁" },
    { href: "/quantum-lab", label: "Quantum Lab", icon: "◌" },
  ]},
  { title: "RESOURCES", links: [
    { href: "/pitch", label: "Business case", icon: "↗" },
  ]},
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sidebar">
      <Link href="/" className="brand-lockup">
        <span className="brand-mark"><span /></span>
        <span className="brand-name">BELO<span>TRUSTOPS</span></span>
      </Link>
      <div className="workspace-select"><span className="workspace-icon">B</span><span><small>WORKSPACE</small><strong>Trust Operations</strong></span><span className="workspace-chevron">⌄</span></div>
      <nav className="side-nav">
        {groups.map((group) => (
          <div className="nav-group" key={group.title}>
            <p>{group.title}</p>
            {group.links.map((link) => {
              const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return <Link key={link.href} href={link.href} className={"nav-link " + (active ? "active" : "")}>
                <span className="nav-icon">{link.icon}</span><span>{link.label}</span>{link.badge && <small>{link.badge}</small>}
              </Link>;
            })}
          </div>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="network-card"><span className="network-glow" /><div><strong>TrustOps Network</strong><small>5 specialist agents ready</small></div><span className="network-live" /></div>
        <div className="sidebar-disclaimer">Independent prototype. Belo APIs are not connected. No real financial operations.</div>
        <div className="sidebar-user"><span className="sidebar-avatar">EC</span><span><strong>ElCryptoBoy</strong><small>Builder workspace</small></span><span className="sidebar-menu">•••</span></div>
      </div>
    </aside>
  );
}
