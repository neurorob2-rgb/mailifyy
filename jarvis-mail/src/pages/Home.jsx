import { Link } from "react-router-dom";
import {
  Mail,
  Sparkles,
  Users,
  FileText,
  ShieldCheck,
  ArrowRight,
  Send,
  Zap,
  Menu,
} from "lucide-react";

import "./Home.css";

function Home() {
  return (
    <div className="public-home">

      {/* NAVBAR */}
      <header className="public-navbar">
        <Link to="/" className="public-brand">
          <span className="brand-icon">
            <Mail size={23} />
          </span>
          <span>MAILIFYY</span>
        </Link>

        <nav className="public-nav-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <Link to="/privacy">Privacy</Link>
        </nav>

        <div className="public-nav-actions">
          <Link to="/login" className="nav-login">
            Log in
          </Link>

          <Link to="/signup" className="nav-get-started">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      {/* HERO */}
      <main>
        <section className="public-hero">

          <div className="hero-content">

            <div className="hero-label">
              <Sparkles size={15} />
              INTELLIGENT EMAIL MANAGEMENT
            </div>

            <h1>
              Email communication,
              <br />
              <span>made smarter.</span>
            </h1>

            <p>
              MAILIFYY helps you create, personalize and send
              emails with the power of AI. Manage individual
              messages and bulk email campaigns from one
              simple workspace.
            </p>

            <div className="hero-buttons">
              <Link to="/signup" className="hero-primary">
                Get Started <ArrowRight size={18} />
              </Link>

              <Link to="/login" className="hero-secondary">
                Sign In
              </Link>
            </div>

            <div className="hero-trust">
              <ShieldCheck size={17} />
              Connect using your own Google account.
            </div>

          </div>

          <div className="hero-visual">

            <div className="visual-glow"></div>

            <div className="mail-preview">

              <div className="preview-top">
                <div className="preview-logo">
                  <Mail size={18} />
                  MAILIFYY
                </div>

                <span className="preview-status">
                  EMAIL WORKSPACE
                </span>
              </div>

              <div className="preview-heading">
                <span>COMPOSE MESSAGE</span>
                <h3>Create your next email.</h3>
              </div>

              <div className="preview-field">
                <span>TO</span>
                <div>recipient@example.com</div>
              </div>

              <div className="preview-field">
                <span>SUBJECT</span>
                <div>Let's work together</div>
              </div>

              <div className="preview-message">
                <Sparkles size={17} />
                <span>AI-assisted email writing</span>
              </div>

              <div className="preview-send">
                <Send size={16} />
                Send Email
              </div>

            </div>

          </div>

        </section>

        {/* FEATURES */}
        <section className="public-features" id="features">

          <div className="section-heading">
            <span>WHAT MAILIFYY OFFERS</span>
            <h2>Everything you need to communicate.</h2>
            <p>
              Simple tools designed to make everyday email
              communication easier.
            </p>
          </div>

          <div className="feature-grid">

            <article className="feature-card">
              <div className="feature-icon">
                <Sparkles />
              </div>
              <h3>AI Email Writing</h3>
              <p>
                Generate and improve email content with
                AI-assisted writing tools.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">
                <Send />
              </div>
              <h3>Single Email Sending</h3>
              <p>
                Compose and send individual emails through
                your connected Gmail account.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">
                <Users />
              </div>
              <h3>Bulk Email Campaigns</h3>
              <p>
                Prepare recipient lists and send separate
                personalized emails to multiple recipients.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">
                <FileText />
              </div>
              <h3>File Attachments</h3>
              <p>
                Include supporting documents and files
                with your email messages.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">
                <Mail />
              </div>
              <h3>Sent Email History</h3>
              <p>
                View and search your outgoing email
                history from your workspace.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon">
                <ShieldCheck />
              </div>
              <h3>Google Account Connection</h3>
              <p>
                Connect your Google account to authorize
                supported email functionality.
              </p>
            </article>

          </div>
        </section>

        {/* ABOUT */}
        <section className="public-about" id="about">

          <div className="about-icon">
            <Zap size={28} />
          </div>

          <span>ABOUT MAILIFYY</span>

          <h2>
            A simpler way to manage
            <br />
            your email communication.
          </h2>

          <p>
            MAILIFYY is an AI-powered email assistant
            designed to simplify email creation and sending.
            It brings email composition, AI writing assistance
            and recipient management into one workspace.
          </p>

          <Link to="/signup">
            Explore MAILIFYY <ArrowRight size={17} />
          </Link>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="public-footer">

        <div className="footer-main">

          <Link to="/" className="public-brand">
            <span className="brand-icon">
              <Mail size={21} />
            </span>
            <span>MAILIFYY</span>
          </Link>

          <p>
            Intelligent email communication,
            made simpler.
          </p>

        </div>

        <div className="footer-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 MAILIFYY. All rights reserved.
          </span>

          <span>
            A unit of NEUROSIL AI TECHNO LLP.
          </span>
        </div>

      </footer>

    </div>
  );
}

export default Home;