import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  Download,
  Menu,
} from "lucide-react";

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside
      style={{
        ...styles.sidebar,
        width: collapsed ? "72px" : "220px",
      }}
    >
      <div style={styles.top}>
        <button onClick={onToggle} style={styles.toggle} aria-label="Toggle menu">
          <Menu size={20} />
        </button>
        {!collapsed && <div style={styles.brand}>Clearview</div>}
      </div>

      <nav style={styles.nav}>
        <NavItem
          to="/"
          label="Dashboard"
          icon={<LayoutDashboard size={18} />}
          collapsed={collapsed}
        />
        <NavItem
          to="/quotes"
          label="Quotes"
          icon={<FileText size={18} />}
          collapsed={collapsed}
        />
        <NavItem
          to="/new-quote"
          label="New Quote"
          icon={<PlusCircle size={18} />}
          collapsed={collapsed}
        />
        <NavItem
          to="/exports"
          label="Exports"
          icon={<Download size={18} />}
          collapsed={collapsed}
        />
      </nav>
    </aside>
  );
}

function NavItem({ to, label, icon, collapsed }) {
  return (
    <NavLink
      to={to}
      end
      style={({ isActive }) => ({
        ...styles.link,
        justifyContent: collapsed ? "center" : "flex-start",
        background: isActive
          ? "linear-gradient(135deg, var(--accent), var(--accent-soft))"
          : "transparent",
        color: isActive ? "white" : "var(--text)",
      })}
      title={collapsed ? label : undefined}
    >
      <span style={styles.icon}>{icon}</span>
      {!collapsed && <span>{label}</span>}
    </NavLink>
  );
}

const styles = {
  sidebar: {
    minHeight: "100vh",
    background: "var(--card)",
    borderRight: "1px solid var(--border)",
    padding: "12px",
    boxShadow: "var(--shadow)",
    transition: "width 0.2s ease",
    overflow: "hidden",
  },
  top: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "20px",
  },
  toggle: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    color: "var(--text)",
  },
  brand: {
    fontSize: "18px",
    fontWeight: "800",
    color: "var(--accent)",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  link: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 12px",
    borderRadius: "12px",
    textDecoration: "none",
    fontWeight: "600",
    transition: "all 0.15s ease",
  },
  icon: {
    display: "flex",
    alignItems: "center",
  },
};
