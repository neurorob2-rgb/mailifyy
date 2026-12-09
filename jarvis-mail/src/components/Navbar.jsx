import { useLocation } from "react-router-dom";
import { Search, Bell, Sparkles } from "lucide-react";

// Page names shown in the top bar. Add more routes here if you create new pages.
const PAGE_TITLES = {
  "/dashboard": "Dashboard",
  "/compose": "Compose Email",
  "/sent": "Sent Emails",
  "/drafts": "Drafts",
  "/inbox": "Inbox",
  "/contacts": "Contacts",
  "/settings": "Settings",
};

function Navbar() {
  const { pathname } = useLocation();

  const pageTitle =
    PAGE_TITLES[pathname] ||
    (pathname.split("/").filter(Boolean)[0] || "Dashboard")
      .replace(/^\w/, (c) => c.toUpperCase());

  return (
    <header className="navbar">

      <div className="navbar-title">
        <span>WORKSPACE /</span>
        <h3>{pageTitle}</h3>
      </div>

      <div className="navbar-actions">

        <div className="search-box">
          <Search size={17} />
          <input placeholder="Search anything..." />
          <kbd>⌘ K</kbd>
        </div>

        <button className="icon-button">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <button className="ai-status">
          <Sparkles size={16} />
          AI ONLINE
        </button>

      </div>

    </header>
  );
}

export default Navbar;