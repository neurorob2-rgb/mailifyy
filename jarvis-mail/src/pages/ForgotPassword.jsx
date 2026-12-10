import { Link } from "react-router-dom";
import { ArrowLeft, Lock, Mail } from "lucide-react";

import API from "../config/api";
import "./Login.css";

function ForgotPassword() {
  return (
    <div className="mailify-login-page">
      <div className="golden-background">
        <div className="golden-background-overlay"></div>
      </div>

      <div className="mailify-login-card">
        <div className="mailify-login-brand">
          <img
            src="/mailify-logo.webp.jpg"
            alt="MAILIFYY Logo"
          />
        </div>

        <div className="mailify-login-heading">
          <h1>Password recovery.</h1>

          <p>
            Automated password reset is not available yet.
          </p>
        </div>

        <div className="mailify-login-error" style={{ color: "#f1ece0", background: "rgba(214, 181, 109, 0.1)", borderColor: "rgba(214, 181, 109, 0.35)" }}>
          Self-service password reset emails are not enabled on this server. If
          you normally sign in with Google, use{" "}
          <strong>Continue with Google</strong> below. For password account
          assistance, email{" "}
          <a
            href="mailto:24bt04094@gmail.com?subject=MAILIFYY%20Account%20Recovery"
            style={{ color: "#e8c77b", fontWeight: 600 }}
          >
            24bt04094@gmail.com
          </a>
          .
        </div>

        <a
          href={API.GOOGLE_LOGIN}
          className="mailify-google-login"
          style={{ marginBottom: "14px" }}
        >
          <Mail size={19} />
          Continue with Google
        </a>

        <Link
          to="/login"
          className="mailify-login-submit"
          style={{ textDecoration: "none", marginTop: "10px" }}
        >
          <ArrowLeft size={19} />
          <span>Back to Login</span>
        </Link>

        <div className="mailify-login-footer">
          <span>Need a new account?</span>
          <Link to="/signup">Create an account</Link>
        </div>

        <div className="mailify-login-security">
          <Lock size={14} />
          <span>Secure authentication · Private workspace</span>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
