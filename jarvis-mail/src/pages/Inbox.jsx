import { useState } from "react";

import {
  Search,
  Star,
  Trash2,
  Mail,
  MailOpen,
  Archive,
  RefreshCw,
  MoreVertical,
  ArrowLeft,
  Paperclip
} from "lucide-react";

const initialEmails = [
  {
    id: 1,
    sender: "Google Developers",
    email: "developers@google.com",
    subject: "Welcome to Google Developer Program",
    message: "Thank you for joining the Google Developer Program. Explore learning resources, developer tools and opportunities to grow your skills.",
    time: "10:45 AM",
    unread: true,
    starred: true
  },
  {
    id: 2,
    sender: "Project Guide",
    email: "guide@example.com",
    subject: "Project Review Meeting",
    message: "Hello Manthan, we will conduct the project review meeting this Friday. Please prepare your project demonstration and documentation.",
    time: "09:30 AM",
    unread: true,
    starred: false
  },
  {
    id: 3,
    sender: "GitHub",
    email: "noreply@github.com",
    subject: "Your weekly developer summary",
    message: "Here is your weekly GitHub activity summary. Check your contributions, repositories and development progress.",
    time: "Yesterday",
    unread: false,
    starred: false
  },
  {
    id: 4,
    sender: "College Administration",
    email: "admin@example.com",
    subject: "Important Academic Announcement",
    message: "Dear Student, please check the latest academic announcements and upcoming examination schedule.",
    time: "Yesterday",
    unread: false,
    starred: true
  },
  {
    id: 5,
    sender: "LinkedIn",
    email: "notifications@linkedin.com",
    subject: "New job opportunities for you",
    message: "Discover new career opportunities, connect with professionals and explore recommended jobs.",
    time: "Monday",
    unread: false,
    starred: false
  },
  {
    id: 6,
    sender: "Team Leader",
    email: "team@example.com",
    subject: "Project Development Updates",
    message: "Please share your latest development updates and let us know if you need any assistance.",
    time: "Monday",
    unread: true,
    starred: false
  }
];

function Inbox() {
  const [emails, setEmails] = useState(initialEmails);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedEmail, setSelectedEmail] = useState(null);

  const filteredEmails = emails.filter((email) => {
    const matchesSearch =
      email.sender.toLowerCase().includes(search.toLowerCase()) ||
      email.subject.toLowerCase().includes(search.toLowerCase()) ||
      email.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Unread" && email.unread) ||
      (filter === "Starred" && email.starred);

    return matchesSearch && matchesFilter;
  });

  const unreadCount = emails.filter((email) => email.unread).length;

  const openEmail = (email) => {
    setSelectedEmail(email);

    setEmails((prev) =>
      prev.map((item) =>
        item.id === email.id
          ? { ...item, unread: false }
          : item
      )
    );
  };

  const toggleStar = (id) => {
    setEmails((prev) =>
      prev.map((email) =>
        email.id === id
          ? { ...email, starred: !email.starred }
          : email
      )
    );

    if (selectedEmail?.id === id) {
      setSelectedEmail((prev) => ({
        ...prev,
        starred: !prev.starred
      }));
    }
  };

  const deleteEmail = (id) => {
    setEmails((prev) => prev.filter((email) => email.id !== id));
    setSelectedEmail(null);
  };

  const markUnread = (id) => {
    setEmails((prev) =>
      prev.map((email) =>
        email.id === id
          ? { ...email, unread: true }
          : email
      )
    );

    setSelectedEmail(null);
  };

  const filters = ["All", "Unread", "Starred"];

  return (
    <div className="inbox-page">

      <div className="inbox-header">

        <div>
          <p className="eyebrow">COMMUNICATION CENTER</p>
          <h1>Inbox</h1>
          <p>Manage and organize your incoming emails.</p>
        </div>

        <div className="inbox-count">
          <Mail size={18} />
          <div>
            <h3>{emails.length}</h3>
            <span>Total Emails</span>
          </div>
        </div>

      </div>

      {!selectedEmail ? (

        <section className="inbox-container">

          <div className="inbox-toolbar">

            <div className="inbox-toolbar-left">
              <button title="Refresh">
                <RefreshCw size={17} />
              </button>

              <button
                title="Mark all as read"
                onClick={() =>
                  setEmails((prev) =>
                    prev.map((email) => ({
                      ...email,
                      unread: false
                    }))
                  )
                }
              >
                <MailOpen size={17} />
              </button>

              <button title="More options">
                <MoreVertical size={17} />
              </button>
            </div>

            <div className="inbox-search">
              <Search size={17} />

              <input
                placeholder="Search emails..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

          </div>

          <div className="inbox-filters">

            {filters.map((item) => (
              <button
                key={item}
                className={filter === item ? "selected" : ""}
                onClick={() => setFilter(item)}
              >
                {item}

                {item === "Unread" && unreadCount > 0 && (
                  <span>{unreadCount}</span>
                )}
              </button>
            ))}

          </div>

          <div className="email-list">

            {filteredEmails.map((email) => (

              <div
                key={email.id}
                className={`email-row ${email.unread ? "unread" : ""}`}
                onClick={() => openEmail(email)}
              >

                <button
                  className={`star-button ${email.starred ? "starred" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleStar(email.id);
                  }}
                >
                  <Star size={17} />
                </button>

                <div className="email-sender">
                  {email.sender}
                </div>

                <div className="email-subject">
                  <strong>{email.subject}</strong>
                  <span> — {email.message}</span>
                </div>

                <span className="email-time">
                  {email.time}
                </span>

                <button
                  className="email-delete"
                  title="Delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteEmail(email.id);
                  }}
                >
                  <Trash2 size={16} />
                </button>

              </div>

            ))}

            {filteredEmails.length === 0 && (
              <div className="inbox-empty">
                <Mail size={35} />
                <h3>No emails found</h3>
                <p>Try changing your search or filter.</p>
              </div>
            )}

          </div>

          <div className="inbox-footer">
            Showing {filteredEmails.length} of {emails.length} emails
          </div>

        </section>

      ) : (

        <section className="email-detail">

          <div className="detail-toolbar">

            <button onClick={() => setSelectedEmail(null)}>
              <ArrowLeft size={18} />
              Back to Inbox
            </button>

            <div>
              <button
                title="Mark unread"
                onClick={() => markUnread(selectedEmail.id)}
              >
                <Mail size={17} />
              </button>

              <button
                title="Delete"
                onClick={() => deleteEmail(selectedEmail.id)}
              >
                <Trash2 size={17} />
              </button>
            </div>

          </div>

          <div className="detail-content">

            <h2>{selectedEmail.subject}</h2>

            <div className="detail-sender">

              <div className="sender-avatar">
                {selectedEmail.sender.charAt(0)}
              </div>

              <div>
                <h4>{selectedEmail.sender}</h4>
                <span>{selectedEmail.email}</span>
              </div>

              <button
                className={`star-button ${selectedEmail.starred ? "starred" : ""}`}
                onClick={() => toggleStar(selectedEmail.id)}
              >
                <Star size={18} />
              </button>

              <span className="detail-time">
                {selectedEmail.time}
              </span>

            </div>

            <div className="detail-message">
              {selectedEmail.message}
            </div>

            <div className="detail-attachment">
              <Paperclip size={16} />
              No attachments
            </div>

            <div className="detail-actions">
              <button onClick={() => setSelectedEmail(null)}>
                <Archive size={16} />
                Back
              </button>
            </div>

          </div>

        </section>

      )}

    </div>
  );
}

export default Inbox;