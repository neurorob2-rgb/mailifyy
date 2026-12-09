import React from "react";
import { Link } from "react-router-dom";
import "./LegalPages.css";

export default function Terms() {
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

        <h1>Terms & Conditions</h1>

        <p className="legal-updated">
          Last updated: December 9, 2026
        </p>

        <p>
          Welcome to MAILIFYY. These Terms & Conditions govern
          your access to and use of the MAILIFYY website and
          services.
        </p>

        <p>
          MAILIFYY is operated by NEUROSIL AI TECHNO LLP.
          By accessing or using MAILIFYY, you agree to these
          Terms & Conditions.
        </p>

        <section>
          <h2>1. About MAILIFYY</h2>

          <p>
            MAILIFYY is an email productivity platform designed
            to help users compose, send and manage email-sending
            activities through authorized Gmail accounts.
          </p>

          <p>
            Features may include individual email sending,
            bulk individual email sending, recipient management,
            AI-assisted email composition and sent email viewing.
          </p>
        </section>

        <section>
          <h2>2. Eligibility and Accounts</h2>

          <p>
            You must provide accurate information when creating
            an account and using MAILIFYY.
          </p>

          <p>You are responsible for:</p>

          <ul>
            <li>Maintaining the confidentiality of your login credentials.</li>
            <li>All activities performed through your account.</li>
            <li>Keeping your account information accurate.</li>
            <li>Informing us if you suspect unauthorized account access.</li>
          </ul>
        </section>

        <section>
          <h2>3. Google Account Authorization</h2>

          <p>
            Gmail-related features require you to authorize
            MAILIFYY through Google's authentication system.
          </p>

          <p>
            You authorize MAILIFYY to use the Google permissions
            you approve for the features described in our
            Privacy Policy.
          </p>

          <p>
            You must not provide your Google password directly
            to MAILIFYY. Google authentication should be
            completed through Google's official authorization
            process.
          </p>
        </section>

        <section>
          <h2>4. Acceptable Use</h2>

          <p>
            You agree to use MAILIFYY lawfully and responsibly.
            You must not:
          </p>

          <ul>
            <li>Send unsolicited, deceptive, fraudulent or abusive emails.</li>
            <li>Use MAILIFYY for phishing, scams or impersonation.</li>
            <li>Send content that violates applicable laws or regulations.</li>
            <li>Use the service to distribute malware or harmful content.</li>
            <li>Attempt to gain unauthorized access to systems or accounts.</li>
            <li>Interfere with the security or operation of MAILIFYY.</li>
            <li>Abuse the service or attempt to bypass usage limits.</li>
          </ul>
        </section>

        <section>
          <h2>5. Email Sending Responsibilities</h2>

          <p>
            You are responsible for the emails you create and
            send through MAILIFYY.
          </p>

          <p>You agree that:</p>

          <ul>
            <li>You have the necessary permission or lawful basis to contact your recipients.</li>
            <li>Your recipient lists are accurate and lawfully obtained.</li>
            <li>Your messages comply with applicable anti-spam and privacy laws.</li>
            <li>You are responsible for checking recipients, CC, BCC, subject lines and message content before sending.</li>
            <li>You will respect unsubscribe requests and applicable communication preferences.</li>
          </ul>

          <p>
            MAILIFYY is a tool for sending emails and does not
            guarantee that an email will reach its recipient,
            avoid spam filters or be read.
          </p>
        </section>

        <section>
          <h2>6. Bulk Email Sending</h2>

          <p>
            MAILIFYY may allow users to send separate individual
            emails to multiple recipients.
          </p>

          <p>
            Bulk sending is subject to application limits,
            Google's Gmail policies, API quotas and applicable
            laws.
          </p>

          <p>
            MAILIFYY currently limits an individual bulk-send
            request to 200 recipients. This limit may change.
          </p>
        </section>

        <section>
          <h2>7. AI-Assisted Features</h2>

          <p>
            MAILIFYY may provide AI-assisted tools to generate
            or improve email content.
          </p>

          <p>
            AI-generated content may contain errors or
            inaccuracies. You are responsible for reviewing
            and approving all generated content before sending it.
          </p>
        </section>

        <section>
          <h2>8. Third-Party Services</h2>

          <p>
            MAILIFYY may rely on third-party services, including
            Google, Gmail API, MongoDB and Vercel.
          </p>

          <p>
            Your use of those services may also be subject to
            their respective terms, conditions and policies.
          </p>

          <p>
            MAILIFYY is not responsible for interruptions,
            restrictions or changes made by third-party services.
          </p>
        </section>

        <section>
          <h2>9. Service Availability</h2>

          <p>
            We aim to keep MAILIFYY available and functional.
            However, we do not guarantee uninterrupted,
            error-free or continuous availability.
          </p>

          <p>
            Features may be changed, suspended or discontinued
            when necessary for maintenance, security, technical
            reasons or business requirements.
          </p>
        </section>

        <section>
          <h2>10. Intellectual Property</h2>

          <p>
            MAILIFYY's branding, design, software and original
            content are owned by or licensed to the service
            operator, unless otherwise stated.
          </p>

          <p>
            You may not copy, reproduce, distribute or
            commercially exploit protected parts of the service
            without appropriate authorization.
          </p>
        </section>

        <section>
          <h2>11. Suspension and Termination</h2>

          <p>
            We may restrict, suspend or terminate access to
            MAILIFYY if we reasonably believe that a user has
            violated these Terms, misused the service or created
            security or legal risks.
          </p>

          <p>
            You may stop using MAILIFYY at any time.
          </p>
        </section>

        <section>
          <h2>12. Disclaimer</h2>

          <p>
            MAILIFYY is provided on an "as available" basis,
            subject to applicable law.
          </p>

          <p>
            We do not guarantee that the service will always
            be available, that email delivery will succeed or
            that third-party services will operate without
            interruption.
          </p>
        </section>

        <section>
          <h2>13. Limitation of Liability</h2>

          <p>
            To the extent permitted by applicable law, MAILIFYY
            and its operator will not be responsible for indirect,
            incidental or consequential losses arising from
            the use of the service.
          </p>

          <p>
            Nothing in these Terms excludes liability that
            cannot legally be excluded under applicable law.
          </p>
        </section>

        <section>
          <h2>14. Changes to These Terms</h2>

          <p>
            We may revise these Terms & Conditions from time
            to time. Updated terms will be published on this
            page with a revised update date.
          </p>
        </section>

        <section>
          <h2>15. Contact Information</h2>

          <p>
            For questions about these Terms & Conditions,
            contact:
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
          <Link to="/privacy">Privacy Policy</Link>
        </div>
      </main>
    </div>
  );
}