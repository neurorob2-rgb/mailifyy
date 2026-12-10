import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Sparkles,
  Users,
  FileSpreadsheet,
  ShieldCheck,
  ArrowRight,
  Send,
  Menu,
  X,
  Lock,
  KeyRound,
  Database,
  Building2,
  Copy,
  Check,
  ExternalLink,
  FileText,
} from "lucide-react";

import "./Home.css";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI-Assisted Email Writing",
    description:
      "Generate structured email drafts from your subject line and polish wording directly inside the Compose editor.",
  },
  {
    icon: Send,
    title: "Single Email Sending",
    description:
      "Add To, CC, and BCC recipients with interactive email chips, preview before sending, and dispatch through Gmail.",
  },
  {
    icon: Users,
    title: "Bulk Individual Campaigns",
    description:
      "Send up to 200 separate individual emails per request so each To recipient receives their own message privately.",
  },
  {
    icon: FileSpreadsheet,
    title: "CSV & Excel Recipient Import",
    description:
      "Upload CSV, XLSX, or XLS spreadsheets (up to 5 MB) to validate To, CC, and BCC columns and inspect valid or invalid rows.",
  },
  {
    icon: Mail,
    title: "Sent Email History",
    description:
      "View and search recent outgoing messages retrieved from your Gmail Sent folder, complete with recipient details.",
  },
  {
    icon: FileText,
    title: "Drafts & Workspace Controls",
    description:
      "Save unfinished drafts locally in your browser, preview formatted messages, and manage workspace preferences in Settings.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Create Your Account",
    description:
      "Sign up with your name, email, and password or continue straight into MAILIFYY using Google authentication.",
  },
  {
    step: "02",
    title: "Authorize Gmail via Google",
    description:
      "Approve email sending and Sent folder read-only permissions on Google's official OAuth screen—no Google password shared.",
  },
  {
    step: "03",
    title: "Compose or Import Recipients",
    description:
      "Draft with AI assistance in Single mode or upload a CSV/Excel list to validate up to 200 individual recipients with CC/BCC.",
  },
  {
    step: "04",
    title: "Preview, Send & Track",
    description:
      "Inspect your email in the preview modal, send through Gmail, check per-recipient bulk status, and review Sent history.",
  },
];

const SECURITY_PILLARS = [
  {
    icon: Lock,
    title: "Bcrypt Password Hashing",
    description:
      "Account passwords for email-and-password logins are hashed with bcrypt before being stored.",
  },
  {
    icon: KeyRound,
    title: "HTTP-Only Server Sessions",
    description:
      "Login sessions and Google OAuth tokens are maintained in server-side MongoDB session storage with a 24-hour lifetime.",
  },
  {
    icon: ShieldCheck,
    title: "No Selling of Personal Data",
    description:
      "MAILIFYY does not sell your personal information, email messages, or imported recipient lists.",
  },
  {
    icon: Database,
    title: "Revocable Google Access",
    description:
      "Built on Google OAuth, MongoDB, and Vercel—and you can revoke MAILIFYY's Google access anytime from your Google Account.",
  },
];

const SUPPORT_EMAIL = "24bt04094@gmail.com";

function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback if clipboard permission is unavailable
      setCopiedEmail(false);
    }
  };

  return (
    <div className="public-home" id="top">
      {/* NAVBAR */}
      <header className="public-navbar">
        <Link to="/" className="public-brand" onClick={closeMobileMenu}>
          <img
            src="/mailify-logo.webp.jpg"
            alt="MAILIFYY"
            className="public-brand-logo"
          />
        </Link>

        <nav className="public-nav-links" aria-label="Primary Navigation">
          <a href="#about-mailifyy">About</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#privacy-security">Security</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="public-nav-actions">
          <Link to="/login" className="nav-login">
            Log in
          </Link>

          <Link to="/signup" className="nav-get-started">
            Get Started <ArrowRight size={16} />
          </Link>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <nav className="mobile-nav-drawer" aria-label="Mobile Navigation">
          <a href="#about-mailifyy" onClick={closeMobileMenu}>
            About Mailifyy
          </a>
          <a href="#features" onClick={closeMobileMenu}>
            Features
          </a>
          <a href="#how-it-works" onClick={closeMobileMenu}>
            How It Works
          </a>
          <a href="#privacy-security" onClick={closeMobileMenu}>
            Privacy &amp; Security
          </a>
          <a href="#about-us" onClick={closeMobileMenu}>
            About Us
          </a>
          <a href="#contact" onClick={closeMobileMenu}>
            Contact Us
          </a>
          <div className="mobile-nav-divider" />
          <div className="mobile-nav-cta">
            <Link to="/login" className="hero-secondary" onClick={closeMobileMenu}>
              Log in
            </Link>
            <Link to="/signup" className="hero-primary" onClick={closeMobileMenu}>
              Get Started <ArrowRight size={16} />
            </Link>
          </div>
        </nav>
      )}

      <main>
        {/* ABOUT MAILIFYY */}
        <section className="public-about-mailifyy" id="about-mailifyy">
          <div className="section-inner about-mailifyy-grid">
            <div className="about-mailifyy-copy">
              <span className="section-eyebrow">ABOUT MAILIFYY</span>
              <h2>A cleaner workspace for everyday and campaign sending.</h2>
              <p>
                MAILIFYY is an AI-assisted email productivity platform built to
                simplify how you write and send messages through Gmail. Instead of
                juggling spreadsheets, manual copy-pasting, or exposed recipient lists,
                MAILIFYY unifies email composition, AI drafting tools, spreadsheet
                validation, and Sent folder visibility in one obsidian-and-gold
                interface.
              </p>
              <div className="about-inline-actions">
                <Link to="/signup" className="hero-primary">
                  Create Free Account <ArrowRight size={16} />
                </Link>
                <a href="#how-it-works" className="hero-secondary">
                  See How It Works
                </a>
              </div>
            </div>

            <div className="about-pillars">
              <div className="pillar-item">
                <div className="pillar-icon">
                  <Send size={19} />
                </div>
                <div>
                  <h3>Single &amp; Bulk Individual Sending</h3>
                  <p>
                    Switch seamlessly between standard To/CC/BCC messages and private
                    1-to-1 bulk sends where recipients never see other To addresses.
                  </p>
                </div>
              </div>

              <div className="pillar-item">
                <div className="pillar-icon">
                  <FileSpreadsheet size={19} />
                </div>
                <div>
                  <h3>Spreadsheet Column Detection</h3>
                  <p>
                    Automatically parses Name, To, CC, and BCC columns from CSV and
                    Excel files and flags invalid rows before anything is sent.
                  </p>
                </div>
              </div>

              <div className="pillar-item">
                <div className="pillar-icon">
                  <Mail size={19} />
                </div>
                <div>
                  <h3>Gmail-Backed Sent History</h3>
                  <p>
                    Inspect recent emails sent through your connected Google account
                    with recipient details and search filtering.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. FEATURES */}
        <section className="public-features" id="features">
          <div className="section-heading">
            <span className="section-eyebrow">WHAT MAILIFYY OFFERS</span>
            <h2>Everything you need to communicate.</h2>
            <p>
              Focused tools built around your actual email workflow—from drafting to
              verified delivery.
            </p>
          </div>

          <div className="feature-grid">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <article className="feature-card" key={feature.title}>
                  <div className="feature-icon">
                    <Icon size={21} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. HOW IT WORKS */}
        <section className="public-workflow" id="how-it-works">
          <div className="section-heading">
            <span className="section-eyebrow">HOW IT WORKS</span>
            <h2>From sign-in to sent in four clear steps.</h2>
            <p>
              Get started in minutes with standard account sign-up or Google OAuth.
            </p>
          </div>

          <div className="workflow-grid">
            {WORKFLOW_STEPS.map((item) => (
              <article className="workflow-card" key={item.step}>
                <span className="workflow-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PRIVACY & SECURITY */}
        <section className="public-security" id="privacy-security">
          <div className="section-heading">
            <span className="section-eyebrow">PRIVACY &amp; SECURITY</span>
            <h2>Transparent practices, clearly documented.</h2>
            <p>
              We describe only the security controls and infrastructure actually
              running in MAILIFYY—nothing inflated or unverified.
            </p>
          </div>

          <div className="security-grid">
            {SECURITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article className="security-card" key={item.title}>
                  <div className="feature-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>

          <div className="security-legal-bar">
            <Link to="/privacy" className="hero-secondary">
              Read Privacy Policy <ExternalLink size={15} />
            </Link>
            <Link to="/terms" className="hero-secondary">
              Read Terms &amp; Conditions <ExternalLink size={15} />
            </Link>
          </div>
        </section>

        {/* 7. ABOUT US */}
        <section className="public-about" id="about-us">
          <div className="about-icon">
            <Building2 size={26} />
          </div>

          <span className="section-eyebrow">ABOUT US</span>

          <h2>Built by NEUROSIL AI TECHNO LLP.</h2>

          <p>
            MAILIFYY is developed and operated as a unit of{" "}
            <strong>NEUROSIL AI TECHNO LLP</strong>. Our goal is to build practical,
            dependable communication software that keeps drafting, recipient
            management, and Gmail sending straightforward and transparent—without
            unnecessary complexity.
          </p>

          <Link to="/signup" className="about-explore-link">
            Explore MAILIFYY Workspace <ArrowRight size={17} />
          </Link>
        </section>

        {/* 8. CONTACT US */}
        <section className="public-contact" id="contact">
          <div className="contact-panel">
            <div className="contact-info">
              <span className="section-eyebrow">CONTACT US</span>
              <h2>Need support or have a privacy question?</h2>
              <p>
                Reach out directly to MAILIFYY Support for account assistance,
                Google authorization questions, or legal inquiries.
              </p>
            </div>

            <div className="contact-details-card">
              <div className="contact-meta-row">
                <span>SUPPORT TEAM</span>
                <strong>MAILIFYY Support · NEUROSIL AI TECHNO LLP</strong>
              </div>

              <div className="contact-meta-row">
                <span>DIRECT EMAIL</span>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="contact-email-link">
                  {SUPPORT_EMAIL}
                </a>
              </div>

              <div className="contact-actions">
                <a
                  href={`mailto:${SUPPORT_EMAIL}?subject=MAILIFYY%20Support%20Inquiry`}
                  className="hero-primary"
                >
                  <Mail size={16} />
                  Email Support
                </a>

                <button
                  type="button"
                  className="hero-secondary contact-copy-btn"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                  {copiedEmail ? "Email Copied" : "Copy Address"}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 9. FOOTER WITH LEGAL LINKS */}
      <footer className="public-footer">
        <div className="footer-top">
          <div className="footer-main">
            <Link to="/" className="public-brand">
              <img
                src="/mailify-logo.webp.jpg"
                alt="MAILIFYY"
                className="public-brand-logo footer-brand-logo"
              />
            </Link>

            <p>
              Intelligent email communication, made simpler. Compose single emails,
              validate spreadsheet lists, and send through your connected Gmail
              account.
            </p>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <h4>PRODUCT</h4>
              <a href="#about-mailifyy">About Mailifyy</a>
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
            </div>

            <div className="footer-col">
              <h4>COMPANY</h4>
              <a href="#privacy-security">Privacy &amp; Security</a>
              <a href="#about-us">About Us</a>
              <a href="#contact">Contact Us</a>
              <Link to="/login">Log In</Link>
              <Link to="/signup">Sign Up</Link>
            </div>

            <div className="footer-col">
              <h4>LEGAL</h4>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 MAILIFYY. All rights reserved.</span>
          <span>A unit of NEUROSIL AI TECHNO LLP.</span>
        </div>
      </footer>
    </div>
  );
}

export default Home;
