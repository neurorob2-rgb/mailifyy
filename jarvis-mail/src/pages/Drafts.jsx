import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FileText,
  Search,
  Trash2,
  Edit3,
  Clock,
  Inbox,
} from "lucide-react";

function Drafts() {
  const navigate = useNavigate();

  // Load drafts directly from LocalStorage
  const [drafts, setDrafts] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("jarvis_drafts") || "[]"
      );
    } catch (error) {
      console.error("Error loading drafts:", error);
      return [];
    }
  });

  const [search, setSearch] = useState("");

  // Delete draft
  const deleteDraft = (id) => {
    const updatedDrafts = drafts.filter(
      (draft) => draft.id !== id
    );

    setDrafts(updatedDrafts);

    localStorage.setItem(
      "jarvis_drafts",
      JSON.stringify(updatedDrafts)
    );
  };

  // Continue editing draft
  const editDraft = (draft) => {
    navigate("/compose", {
      state: { draft },
    });
  };

  // Search drafts
  const filteredDrafts = drafts.filter((draft) => {
    const searchText = search.toLowerCase();

    const recipients = Array.isArray(draft.to)
      ? draft.to.join(", ")
      : draft.to || "";

    return (
      (draft.subject || "")
        .toLowerCase()
        .includes(searchText) ||
      (draft.message || "")
        .toLowerCase()
        .includes(searchText) ||
      recipients.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="drafts-page">

      {/* PAGE HEADER */}
      <div className="page-heading">
        <div>
          <span className="page-eyebrow">
            YOUR WORKSPACE
          </span>

          <h1>Drafts</h1>

          <p>
            Continue writing your unfinished emails.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/compose")}
        >
          <Edit3 size={17} />
          New Email
        </button>
      </div>

      {/* SEARCH AND COUNT */}
      <div className="drafts-toolbar">

        <div className="drafts-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search drafts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="draft-count">
          <FileText size={17} />

          {drafts.length} Saved Drafts
        </div>

      </div>

      {/* DRAFT LIST */}
      <div className="drafts-list">

        {filteredDrafts.length > 0 ? (

          filteredDrafts.map((draft) => (

            <div
              className="draft-card"
              key={draft.id}
            >

              {/* ICON */}
              <div className="draft-icon">
                <FileText size={21} />
              </div>

              {/* DETAILS */}
              <div className="draft-details">

                <h3>
                  {draft.subject || "Untitled Email"}
                </h3>

                <p>
                  To:{" "}
                  {Array.isArray(draft.to) && draft.to.length > 0
                    ? draft.to.join(", ")
                    : draft.to || "No recipient added"}
                </p>

                <span className="draft-message">
                  {draft.message || "No message content"}
                </span>

                <div className="draft-date">
                  <Clock size={13} />

                  Last saved:{" "}
                  {draft.updatedAt
                    ? new Date(
                        draft.updatedAt
                      ).toLocaleString()
                    : "Unknown"}
                </div>

              </div>

              {/* ACTION BUTTONS */}
              <div className="draft-actions">

                <button
                  className="draft-edit-btn"
                  onClick={() => editDraft(draft)}
                  title="Continue editing"
                >
                  <Edit3 size={17} />
                  Edit
                </button>

                <button
                  className="draft-delete-btn"
                  onClick={() => deleteDraft(draft.id)}
                  title="Delete draft"
                >
                  <Trash2 size={17} />
                </button>

              </div>

            </div>

          ))

        ) : (

          /* EMPTY STATE */
          <div className="drafts-empty">

            <div className="empty-icon">
              <Inbox size={35} />
            </div>

            <h3>
              {search
                ? "No drafts found"
                : "No drafts yet"}
            </h3>

            <p>
              {search
                ? "Try searching with another keyword."
                : "Your saved emails will appear here."}
            </p>

            {!search && (
              <button
                className="primary-button"
                onClick={() => navigate("/compose")}
              >
                Start Writing
              </button>
            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default Drafts;