import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Mail,
  Send,
  FileText,
  Settings,
  ChevronLeft,
  LogOut,
} from "lucide-react";

import API from "../config/api";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "Compose Email",
    icon: Mail,
    path: "/compose",
  },
  {
    name: "Sent Emails",
    icon: Send,
    path: "/sent",
  },
  {
    name: "Drafts",
    icon: FileText,
    path: "/drafts",
  },
];

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    try {
      const response = await fetch(API.LOGOUT, {
        method: "POST",
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Logout failed. Please try again.");
      }

      navigate("/login", { replace: true });

    } catch (error) {
      console.error("Logout Error:", error);
      alert(error.message || "Unable to logout.");
    }
  };

  return (
    <aside className="sidebar">

      {/* LOGO */}
      <div className="sidebar-brand">
        <img
          src="/mailify-logo.webp.jpg"
          alt="MAILIFYY Logo"
          className="sidebar-brand-logo"
        />
      </div>

      {/* MAIN NAVIGATION */}
      <div className="sidebar-section">

        <p className="sidebar-label">
          WORKSPACE
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}

      </div>

      {/* BOTTOM SECTION */}
      <div className="sidebar-bottom">

        {/* SETTINGS */}
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `sidebar-item ${isActive ? "active" : ""}`
          }
        >
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        {/* ACCOUNT */}
        <div className="user-profile">

          <div className="user-avatar">
            M
          </div>

          <div>
            <h4>My Account</h4>
            <span>Personal Workspace</span>
          </div>

          <ChevronLeft size={16} />

        </div>

        {/* LOGOUT */}
        <button
          type="button"
          className="sidebar-item sidebar-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;