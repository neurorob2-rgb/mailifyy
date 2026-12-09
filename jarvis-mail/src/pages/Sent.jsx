import { useEffect, useState, useCallback } from "react";
import API from "../config/api";

import {
  Search,
  Send,
  Trash2,
  ArrowLeft,
  RotateCcw,
  Mail,
  Clock,
  Users,
  Eye,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

const API_URL = API.BASE_URL;

// ==========================================
// FORMAT RECIPIENTS
// ==========================================

const formatRecipients = (value) => {
  if (!value) return [];

  if (Array.isArray(value)) {
    return value;
  }

  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

// ==========================================
// SENT COMPONENT
// ==========================================

function Sent() {
  const [emails, setEmails] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [notification, setNotification] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ========================================
  // LOAD SENT EMAILS
  // ========================================

  const loadSentEmails = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      // STEP 1: CHECK GOOGLE CONNECTION

      const sessionResponse = await fetch(
        `${API_URL}/auth/status`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!sessionResponse.ok) {
        throw new Error("Unable to verify Google connection.");
      }

      const sessionData = await sessionResponse.json();

      console.log("GOOGLE SESSION:", sessionData);

      // IMPORTANT:
      // Backend returns success:true and connected:true.

      if (
        sessionData.connected !== true ||
        sessionData.success !== true
      ) {
        throw new Error("Please connect your Google account.");
      }

      // STEP 2: FETCH SENT EMAILS

      const response = await fetch(
        `${API_URL}/email/sent`,
        {
          method: "GET",
          credentials: "include",
          headers: {
            Accept: "application/json",
          },
        }
      );

      const data = await response.json();

      console.log("SENT EMAIL RESPONSE:", data);

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to load sent emails."
        );
      }

      // STEP 3: FORMAT EMAIL DATA

      const formattedEmails = (data.emails || []).map(
        (email) => ({
          ...email,
          to: formatRecipients(email.to),
          cc: formatRecipients(email.cc),
          bcc: formatRecipients(email.bcc),
          subject: email.subject || "(No Subject)",
          message: email.message || "",
          date: email.date || "",
        })
      );

      setEmails(formattedEmails);
      setError("");

    } catch (err) {
      console.error("SENT EMAIL ERROR:", err);

      setError(
        err.message || "Failed to load sent emails."
      );

    } finally {
      setLoading(false);
    }
  }, []);

  // ========================================
  // INITIAL LOAD
  // ========================================

  useEffect(() => {
    loadSentEmails();
  }, [loadSentEmails]);

  // ========================================
  // SEARCH EMAILS
  // ========================================

  const filteredEmails = emails.filter((email) => {
    const searchText = search.toLowerCase();

    return (
      email.subject.toLowerCase().includes(searchText) ||
      email.to.join(" ").toLowerCase().includes(searchText) ||
      email.cc.join(" ").toLowerCase().includes(searchText) ||
      email.bcc.join(" ").toLowerCase().includes(searchText) ||
      email.message.toLowerCase().includes(searchText)
    );
  });

  // ========================================
  // HIDE EMAIL
  // ========================================

  const hideEmail = (id) => {
    setEmails((previous) =>
      previous.filter((email) => email.id !== id)
    );

    setSelectedEmail(null);

    setNotification("Email hidden from the current view.");
  };

  // ========================================
  // RESEND EMAIL
  // ========================================

  const resendEmail = () => {
    setNotification(
      "Resend is not connected yet. Please compose a new email."
    );
  };

  // ========================================
  // FORMAT DATE
  // ========================================

  const formatDate = (email) => {
    if (email.timestamp) {
      return new Date(
        Number(email.timestamp)
      ).toLocaleString();
    }

    return email.date || "Date unavailable";
  };

  // ========================================
  // EMAIL LIST
  // ========================================

  return (
    <div className="sent-page">

      {/* HEADER */}

      <div className="sent-header">

        <div>
          <p className="eyebrow">
            COMMUNICATION CENTER
          </p>

          <h1>Sent Emails</h1>

          <p>
            Track and manage your outgoing communications.
          </p>
        </div>

        <div className="sent-count">

          <Send size={19} />

          <div>
            <h3>{emails.length}</h3>
            <span>Sent History</span>
          </div>

        </div>

      </div>

      {/* NOTIFICATION */}

      {notification && (
        <div className="sent-notification">

          {notification}

          <button
            onClick={() => setNotification("")}
          >
            ×
          </button>

        </div>
      )}

      {/* EMAIL LIST */}

      {!selectedEmail ? (

        <section className="sent-container">

          {/* TOOLBAR */}

          <div className="sent-toolbar">

            <div>
              <h3>Outgoing Messages</h3>

              <span>
                Your Gmail sent history
              </span>
            </div>

            <div className="sent-toolbar-actions">

              <div className="sent-search">

                <Search size={17} />

                <input
                  type="text"
                  placeholder="Search sent emails..."
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                />

              </div>

              <button
                className="sent-refresh"
                title="Refresh sent emails"
                onClick={loadSentEmails}
                disabled={loading}
              >

                <RefreshCw
                  size={17}
                  className={
                    loading ? "refresh-spinning" : ""
                  }
                />

              </button>

            </div>

          </div>

          {/* LOADING */}

          {loading ? (

            <div className="sent-empty">

              <RefreshCw
                size={30}
                className="refresh-spinning"
              />

              <h3>Loading sent emails...</h3>

              <p>
                Connecting to your Gmail account.
              </p>

            </div>

          ) : error ? (

            /* ERROR */

            <div className="sent-empty">

              <AlertCircle size={35} />

              <h3>Unable to load sent emails</h3>

              <p>{error}</p>

              <button onClick={loadSentEmails}>
                <RefreshCw size={16} />
                Try Again
              </button>

              {error.toLowerCase().includes(
                "connect your google account"
              ) && (

                <a
                  href={`${API_URL}/auth/google`}
                  className="connect-google-button"
                >
                  Connect Google Account
                </a>

              )}

            </div>

          ) : (

            /* SUCCESS */

            <>

              <div className="sent-list">

                {filteredEmails.map((email) => (

                  <div
                    className="sent-row"
                    key={email.id}
                  >

                    <div className="sent-icon">
                      <Send size={18} />
                    </div>

                    <div
                      className="sent-info"
                      onClick={() =>
                        setSelectedEmail(email)
                      }
                    >

                      <h4>
                        {email.subject}
                      </h4>

                      <p>
                        To:{" "}
                        {email.to.join(", ") ||
                          "No recipient"}
                      </p>

                      <span>
                        {formatDate(email)}
                      </span>

                    </div>

                    <div className="sent-actions">

                      <button
                        title="View email"
                        onClick={() =>
                          setSelectedEmail(email)
                        }
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        title="Resend"
                        onClick={resendEmail}
                      >
                        <RotateCcw size={17} />
                      </button>

                      <button
                        title="Hide from view"
                        className="delete-action"
                        onClick={() =>
                          hideEmail(email.id)
                        }
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>

                  </div>

                ))}

                {filteredEmails.length === 0 && (

                  <div className="sent-empty">

                    <Send size={35} />

                    <h3>No sent emails found</h3>

                    <p>
                      Send an email from Compose Mail
                      or try another search.
                    </p>

                  </div>

                )}

              </div>

              <div className="sent-footer">

                Showing {filteredEmails.length} of{" "}
                {emails.length} emails

              </div>

            </>

          )}

        </section>

      ) : (

        /* EMAIL DETAILS */

        <section className="sent-detail">

          <div className="sent-detail-toolbar">

            <button
              onClick={() => setSelectedEmail(null)}
            >
              <ArrowLeft size={18} />
              Back to Sent
            </button>

            <button
              className="delete-action"
              onClick={() =>
                hideEmail(selectedEmail.id)
              }
            >
              <Trash2 size={17} />
              Hide
            </button>

          </div>

          <div className="sent-detail-content">

            <div className="sent-detail-title">

              <h2>
                {selectedEmail.subject}
              </h2>

              <span>Sent</span>

            </div>

            {/* EMAIL INFORMATION */}

            <div className="sent-meta">

              <p>
                <Mail size={16} />
                <strong>To:</strong>
                {selectedEmail.to.join(", ") || "None"}
              </p>

              <p>
                <Users size={16} />
                <strong>CC:</strong>
                {selectedEmail.cc.join(", ") || "None"}
              </p>

              <p>
                <Users size={16} />
                <strong>BCC:</strong>
                {selectedEmail.bcc.join(", ") || "None"}
              </p>

              <p>
                <Clock size={16} />
                <strong>Date:</strong>
                {formatDate(selectedEmail)}
              </p>

            </div>

            {/* EMAIL BODY */}

            <div className="sent-message">

              {selectedEmail.message ||
                selectedEmail.snippet ||
                "No message content available."}

            </div>

            {/* RESEND */}

            <button
              className="resend-button"
              onClick={resendEmail}
            >
              <RotateCcw size={16} />
              Resend Email
            </button>

          </div>

        </section>

      )}

    </div>
  );
}

export default Sent;