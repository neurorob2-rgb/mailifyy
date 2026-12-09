import React from "react";
import { Link } from "react-router-dom";
import "./LegalPages.css";

export default function Privacy() {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <Link to="/" className="legal-logo">
          MAILIFYY<span>.</span>
        </Link>

        <Link to="/" className="legal-back">
          Back to Home
        </Link>
      </header>

      <main className="legal-container">
        <div className="legal-label">LEGAL INFORMATION</div>

        <h1>Privacy Policy</h1>

        <p className="legal-updated">
          Last updated: December 9, 2026
        </p>

        <p>
          Welcome to MAILIFYY. Your privacy is important to us.
          This Privacy Policy explains how MAILIFYY collects,
          uses, stores and protects information when you use
          our website and services.
        </p>

        <p>
          MAILIFYY is operated by NEUROSIL AI TECHNO LLP.
          By using MAILIFYY, you acknowledge this Privacy Policy.
        </p>

        <section>
          <h2>1. Information We Collect</h2>

          <p>We may collect the following information:</p>

          <ul>
            <li>
              Account information, including your name and email
              address.
            </li>
            <li>
              Password information. Account passwords are hashed
              using bcrypt before being stored.
            </li>
            <li>
              Google account information, such as your Google
              email address, profile name and profile picture.
            </li>
            <li>
              Email information you provide, including recipients,
              CC, BCC, subject lines and message content.
            </li>
            <li>
              Information about emails sent through MAILIFYY,
              including message identifiers and sending results.
            </li>
            <li>
              Technical information necessary for authentication,
              sessions, security and troubleshooting.
            </li>
          </ul>
        </section>

        <section>
          <h2>2. Google Account and Gmail Access</h2>

          <p>
            MAILIFYY uses Google OAuth to allow users to connect
            their Google accounts.
          </p>

          <p>
            When you authorize Google access, MAILIFYY requests
            permissions to:
          </p>

          <ul>
            <li>Identify your Google account.</li>
            <li>View your Google email address and profile information.</li>
            <li>Send emails through your Gmail account.</li>
            <li>Read Gmail messages using read-only access.</li>
          </ul>

          <p>
            MAILIFYY currently uses Gmail access to send emails
            and retrieve messages from your Sent folder for the
            Sent Emails feature.
          </p>

          <p>
            Please note that Google's Gmail read-only permission
            is broader than access to the Sent folder alone.
            Although the current Sent Emails feature retrieves
            sent messages, the permission granted by Google
            technically allows read-only access to Gmail messages.
          </p>

          <p>
            MAILIFYY does not ask for your Google account password.
            Google handles the authentication and authorization
            process.
          </p>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>

          <p>We use collected information to:</p>

          <ul>
            <li>Create and manage user accounts.</li>
            <li>Authenticate users and maintain login sessions.</li>
            <li>Connect authorized Google accounts.</li>
            <li>Send individual and bulk emails at your request.</li>
            <li>Display recently sent emails.</li>
            <li>Maintain application functionality and security.</li>
            <li>Diagnose technical errors and improve the service.</li>
            <li>Respond to support requests.</li>
          </ul>
        </section>

        <section>
          <h2>4. Email Content and Recipients</h2>

          <p>
            When you use MAILIFYY to send an email, the recipient
            addresses, subject and message content are processed
            to perform the sending operation through your
            authorized Gmail account.
          </p>

          <p>
            In bulk email mode, MAILIFYY sends separate individual
            emails to the recipients you provide.
          </p>

          <p>
            MAILIFYY retrieves recent sent messages to provide
            its Sent Emails feature. The application does not
            currently provide a general inbox-reading feature.
          </p>
        </section>

        <section>
          <h2>5. Data Storage and Security</h2>

          <p>
            MAILIFYY uses MongoDB to store account information
            and server-side login sessions.
          </p>

          <p>
            Passwords for email-and-password accounts are hashed
            using bcrypt. Login sessions are maintained using
            HTTP-only cookies and server-side session storage.
          </p>

          <p>
            Google authentication tokens are maintained in
            server-side sessions to support authorized Gmail
            operations.
          </p>

          <p>
            We take reasonable measures to protect information.
            However, no internet-based service or electronic
            storage system can be guaranteed to be completely
            secure.
          </p>
        </section>

        <section>
          <h2>6. Third-Party Services</h2>

          <p>
            MAILIFYY uses third-party services to provide its
            functionality. These may include:
          </p>

          <ul>
            <li>Google services for authentication and Gmail API access.</li>
            <li>MongoDB for database and session storage.</li>
            <li>Vercel for website and application hosting.</li>
          </ul>

          <p>
            These services may process information as necessary
            to provide their respective services and are subject
            to their own privacy policies and terms.
          </p>
        </section>

        <section>
          <h2>7. Data Sharing</h2>

          <p>
            We do not sell your personal information.
          </p>

          <p>
            Information may be processed by service providers
            where necessary to operate MAILIFYY, provide its
            features, maintain security or comply with applicable
            legal requirements.
          </p>
        </section>

        <section>
          <h2>8. Data Retention</h2>

          <p>
            Account information and session information may be
            retained for as long as necessary to provide the
            service, maintain security and meet applicable
            legal requirements.
          </p>

          <p>
            Server-side login sessions are configured with a
            24-hour lifetime.
          </p>

          <p>
            Sent emails remain in your Gmail account according
            to your Google account settings and Gmail retention
            policies.
          </p>
        </section>

        <section>
          <h2>9. Your Choices and Google Access</h2>

          <p>You can:</p>

          <ul>
            <li>Stop using MAILIFYY at any time.</li>
            <li>Log out of your MAILIFYY account.</li>
            <li>Manage or revoke MAILIFYY's Google account access through your Google Account security settings.</li>
            <li>Contact us with questions about your information.</li>
          </ul>

          <p>
            Revoking Google access may prevent Gmail-related
            features from working until you authorize access again.
          </p>
        </section>

        <section>
          <h2>10. Children's Privacy</h2>

          <p>
            MAILIFYY is not intended for children under the age
            of 13. We do not knowingly collect personal
            information from children under 13.
          </p>
        </section>

        <section>
          <h2>11. Changes to This Privacy Policy</h2>

          <p>
            We may update this Privacy Policy when our services,
            practices or legal requirements change. Updated
            versions will be published on this page with a
            revised update date.
          </p>
        </section>

        <section>
          <h2>12. Contact Us</h2>

          <p>
            If you have questions about this Privacy Policy or
            your personal information, contact us:
          </p>

          <p>
            <strong>MAILIFYY Support</strong>
            <br />
            NEUROSIL AI TECHNO LLP
            <br />
            Email:{" "}
            <a href="mailto:24bt04094@gmail.com">
              24bt04094@gmail.com
            </a>
          </p>
        </section>

        <div className="legal-footer">
          <Link to="/">Home</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
      </main>
    </div>
  );
}