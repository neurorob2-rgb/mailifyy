import { useNavigate } from "react-router-dom";
import {
  Mail,
  Send,
  FileText,
  Users,
  ArrowUpRight,
  Sparkles,
  PenSquare
} from "lucide-react";

const stats = [
  {
    title: "Total Emails",
    value: "1,284",
    change: "+12.5%",
    icon: Mail
  },
  {
    title: "Emails Sent",
    value: "856",
    change: "+8.2%",
    icon: Send
  },
  {
    title: "Draft Emails",
    value: "24",
    change: "Saved",
    icon: FileText
  },
  {
    title: "Contacts",
    value: "342",
    change: "+5.4%",
    icon: Users
  }
];

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">

      <div className="welcome-section">
        <div>
          <p className="eyebrow">PERSONAL AI WORKSPACE</p>
          <h1>Good afternoon, <span>Manthan.</span></h1>
          <p className="welcome-description">
            Your communication command center is ready.
          </p>
        </div>

        <button
          type="button"
          className="compose-button"
          onClick={() => navigate("/compose")}
        >
          <PenSquare size={17} />
          Compose Email
        </button>
      </div>

      <div className="stats-grid">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>

              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={20} />
                </div>

                <ArrowUpRight size={17} className="stat-arrow" />
              </div>

              <p>{stat.title}</p>

              <div className="stat-bottom">
                <h2>{stat.value}</h2>
                <span>{stat.change}</span>
              </div>

            </div>
          );
        })}

      </div>

      <div className="dashboard-grid">

        <section className="ai-card">

          <div className="ai-card-icon">
            <Sparkles size={23} />
          </div>

          <p className="eyebrow">JARVIS INTELLIGENCE</p>

          <h2>Your AI assistant is ready.</h2>

          <p>
            Let JARVIS compose professional emails, suggest
            recipients, organize CC and BCC, and improve
            your communication.
          </p>

          <button
            type="button"
            className="ai-button"
            onClick={() => navigate("/compose")}
          >
            Explore AI Assistant
            <ArrowUpRight size={17} />
          </button>

        </section>

        <section className="activity-card">
          <div className="section-heading">
            <h3>Recent Activity</h3>
            <span>VIEW ALL</span>
          </div>

          <div className="empty-activity">
            <Mail size={30} />
            <h4>No recent activity</h4>
            <p>Your email activity will appear here.</p>
          </div>

        </section>

      </div>

    </div>
  );
}

export default Dashboard;