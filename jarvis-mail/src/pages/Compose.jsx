
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  Send,
  Save,
  Eye,
  Paperclip,
  Sparkles,
  WandSparkles,
  X,
  Users,
  Mail,
  Copy,
  EyeOff,
  FileSpreadsheet,
  User,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import RecipientUploader from "../components/RecipientUploader";
import API from "../config/api";

function Compose() {
  const location = useLocation();
  const navigate = useNavigate();

  const existingDraft = location.state?.draft || null;

  const [composeMode, setComposeMode] = useState("single");

  // SINGLE EMAIL RECIPIENTS
  const [to, setTo] = useState(existingDraft?.to || []);
  const [cc, setCc] = useState(existingDraft?.cc || []);
  const [bcc, setBcc] = useState(existingDraft?.bcc || []);

  const [toInput, setToInput] = useState("");
  const [ccInput, setCcInput] = useState("");
  const [bccInput, setBccInput] = useState("");

  const [importTarget, setImportTarget] = useState("to");

  const [showCC, setShowCC] = useState(
    Boolean(existingDraft?.cc?.length)
  );

  const [showBCC, setShowBCC] = useState(
    Boolean(existingDraft?.bcc?.length)
  );

  // MULTIPLE EMAIL RECIPIENTS
  const [bulkRecipients, setBulkRecipients] = useState([]);
  const [bulkResults, setBulkResults] = useState([]);
  const [bulkSummary, setBulkSummary] = useState(null);

  // EMAIL CONTENT
  const [subject, setSubject] = useState(
    existingDraft?.subject || ""
  );

  const [message, setMessage] = useState(
    existingDraft?.message || ""
  );

  // UI STATES
  const [showPreview, setShowPreview] = useState(false);
  const [notification, setNotification] = useState("");
  const [isSending, setIsSending] = useState(false);

  // NOTIFICATION
  const showMessage = (text) => {
    setNotification(text);

    setTimeout(() => {
      setNotification("");
    }, 4000);
  };

  // EMAIL VALIDATION
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // CHANGE COMPOSE MODE
  const changeComposeMode = (mode) => {
    if (isSending) return;

    setComposeMode(mode);
    setBulkResults([]);
    setBulkSummary(null);

    showMessage(
      mode === "single"
        ? "Single email mode selected."
        : "Multiple email mode selected."
    );
  };

  // IMPORT MULTIPLE RECIPIENTS
  const handleImportedRecipients = (recipients) => {
    const validRecipients = (recipients || []).filter(
      (recipient) => {
        const email = recipient.to || recipient.email;

        return (
          email &&
          isValidEmail(email) &&
          Array.isArray(recipient.cc) &&
          Array.isArray(recipient.bcc)
        );
      }
    );

    setBulkRecipients(validRecipients);
    setBulkResults([]);
    setBulkSummary(null);

    if (validRecipients.length > 0) {
      showMessage(
        `${validRecipients.length} individual email recipients imported.`
      );
    } else {
      showMessage("No valid recipients found in the uploaded file.");
    }
  };

  // ADD SINGLE RECIPIENT
  const addRecipient = (type) => {
    let value;
    let setter;
    let currentList;

    if (type === "to") {
      value = toInput;
      setter = setTo;
      currentList = to;
    } else if (type === "cc") {
      value = ccInput;
      setter = setCc;
      currentList = cc;
    } else {
      value = bccInput;
      setter = setBcc;
      currentList = bcc;
    }

    const email = value.trim().replace(/,$/, "").toLowerCase();

    if (!email) return;

    if (!isValidEmail(email)) {
      showMessage("Please enter a valid email address.");
      return;
    }

    const allRecipients = [...to, ...cc, ...bcc].map(
      (item) => item.toLowerCase()
    );

    if (allRecipients.includes(email)) {
      showMessage("This recipient has already been added.");
      return;
    }

    setter([...currentList, email]);

    if (type === "to") setToInput("");
    if (type === "cc") setCcInput("");
    if (type === "bcc") setBccInput("");
  };

  // RECIPIENT KEYBOARD HANDLING
  const handleRecipientKeyDown = (event, type) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addRecipient(type);
    }
  };

  // REMOVE RECIPIENT
  const removeRecipient = (type, email) => {
    if (type === "to") {
      setTo(to.filter((item) => item !== email));
    } else if (type === "cc") {
      setCc(cc.filter((item) => item !== email));
    } else {
      setBcc(bcc.filter((item) => item !== email));
    }
  };

  // AI GENERATE
  const handleGenerate = () => {
    if (!subject.trim()) {
      showMessage("Please enter a subject first.");
      return;
    }

    setMessage(
      `Dear Recipient,

I hope you are doing well.

I am writing regarding ${subject}.

I would like to share the details with you and discuss the next steps.

Please let me know your thoughts.

Thank you for your time and consideration.

Best regards,
Manthan`
    );

    showMessage("Email generated successfully.");
  };

  // AI IMPROVE
  const handleImprove = () => {
    if (!message.trim()) {
      showMessage("Please write something first.");
      return;
    }

    let improved = message;

    improved = improved.replace(/\bhi\b/gi, "Hello");
    improved = improved.replace(/\bthx\b/gi, "Thank you");
    improved = improved.replace(/\bpls\b/gi, "please");
    improved = improved.replace(/\bu\b/gi, "you");
    improved = improved.replace(/\bur\b/gi, "your");

    setMessage(improved);

    showMessage("Email improved successfully.");
  };

  // SAVE DRAFT
  const saveDraft = () => {
    if (
      !to.length &&
      !cc.length &&
      !bcc.length &&
      !subject.trim() &&
      !message.trim()
    ) {
      showMessage("Write something before saving your draft.");
      return;
    }

    let existingDrafts = [];

    try {
      existingDrafts = JSON.parse(
        localStorage.getItem("jarvis_drafts") || "[]"
      );
    } catch (error) {
      console.error("Error reading drafts:", error);
    }

    const draftId =
      existingDraft?.id || Date.now().toString();

    const draft = {
      id: draftId,
      to,
      cc,
      bcc,
      subject,
      message,
      updatedAt: new Date().toISOString(),
    };

    const draftExists = existingDrafts.some(
      (item) => item.id === draftId
    );

    const updatedDrafts = draftExists
      ? existingDrafts.map((item) =>
          item.id === draftId ? draft : item
        )
      : [draft, ...existingDrafts];

    localStorage.setItem(
      "jarvis_drafts",
      JSON.stringify(updatedDrafts)
    );

    showMessage("Draft saved successfully!");

    setTimeout(() => {
      navigate("/drafts");
    }, 700);
  };

  // PREPARE RECIPIENTS
  const prepareRecipients = (recipients, inputValue) => {
    const pendingEmail = inputValue.trim();

    const allEmails = [
      ...recipients,
      ...(pendingEmail ? [pendingEmail] : []),
    ];

    return [
      ...new Set(
        allEmails
          .map((email) =>
            email.trim().replace(/,$/, "").toLowerCase()
          )
          .filter(Boolean)
      ),
    ];
  };

  // READ BACKEND RESPONSE SAFELY
  const readResponse = async (response) => {
    const responseText = await response.text();

    console.log("MAILIFYY HTTP STATUS:", response.status);
    console.log("MAILIFYY RAW BACKEND RESPONSE:", responseText);

    try {
      return responseText ? JSON.parse(responseText) : {};
    } catch (error) {
      console.error("MAILIFYY RESPONSE JSON ERROR:", error);

      throw new Error(
        `Backend returned an invalid response. HTTP ${response.status}`
      );
    }
  };

  // SEND SINGLE EMAIL
  const handleSingleSend = async () => {
    const finalTo = prepareRecipients(to, toInput);
    const finalCc = prepareRecipients(cc, ccInput);
    const finalBcc = prepareRecipients(bcc, bccInput);

    if (finalTo.length === 0) {
      showMessage("Please add at least one recipient in To.");
      return;
    }

    const allRecipients = [
      ...finalTo,
      ...finalCc,
      ...finalBcc,
    ];

    const invalidEmails = allRecipients.filter(
      (email) => !isValidEmail(email)
    );

    if (invalidEmails.length > 0) {
      showMessage(
        `Invalid email address: ${invalidEmails.join(", ")}`
      );
      return;
    }

    if (!subject.trim()) {
      showMessage("Please enter an email subject.");
      return;
    }

    if (!message.trim()) {
      showMessage("Please write an email message.");
      return;
    }

    const payload = {
      to: finalTo.join(", "),
      cc: finalCc.join(", "),
      bcc: finalBcc.join(", "),
      subject: subject.trim(),
      message: message.trim(),
    };

    // FRONTEND DEBUG LOG
    console.log("====================================");
    console.log("MAILIFYY SINGLE EMAIL SEND REQUEST");
    console.log("====================================");
    console.log("API URL:", API.SEND_EMAIL);
    console.log("REQUEST METHOD: POST");
    console.log("RECIPIENTS:", {
      to: finalTo,
      cc: finalCc,
      bcc: finalBcc,
    });
    console.log("SUBJECT:", payload.subject);
    console.log("MESSAGE LENGTH:", payload.message.length);
    console.log("REQUEST PAYLOAD:", payload);

    let response;

    try {
      response = await fetch(API.SEND_EMAIL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.error("MAILIFYY NETWORK ERROR:", error);

      throw new Error(
        "Cannot connect to MAILIFYY backend. Check whether backend is running on port 5000."
      );
    }

    const data = await readResponse(response);

    console.log("MAILIFYY SINGLE EMAIL RESPONSE:", data);

    if (!response.ok || !data.success) {
      throw new Error(
        data.message ||
        data.error ||
        `Email sending failed. HTTP ${response.status}`
      );
    }

    console.log("MAILIFYY EMAIL SENT SUCCESSFULLY:", data);

    showMessage(
      `Email sent successfully to ${finalTo.join(", ")}!`
    );
  };

  // SEND MULTIPLE INDIVIDUAL EMAILS
  const handleBulkSend = async () => {
    if (bulkRecipients.length === 0) {
      showMessage("Please import a valid recipient file first.");
      return;
    }

    if (!subject.trim()) {
      showMessage("Please enter an email subject.");
      return;
    }

    if (!message.trim()) {
      showMessage("Please write an email message.");
      return;
    }

    const invalidRecipient = bulkRecipients.find((recipient) => {
      const email = recipient.to || recipient.email;

      const ccList = Array.isArray(recipient.cc)
        ? recipient.cc
        : [];

      const bccList = Array.isArray(recipient.bcc)
        ? recipient.bcc
        : [];

      return (
        !isValidEmail(email) ||
        ccList.some((address) => !isValidEmail(address)) ||
        bccList.some((address) => !isValidEmail(address))
      );
    });

    if (invalidRecipient) {
      showMessage(
        `Invalid recipient found: ${
          invalidRecipient.to || invalidRecipient.email
        }`
      );
      return;
    }

    const recipientsPayload = bulkRecipients.map((recipient) => ({
      name: recipient.name || "",
      to: recipient.to || recipient.email,
      cc: recipient.cc || [],
      bcc: recipient.bcc || [],
    }));

    const payload = {
      recipients: recipientsPayload,
      subject: subject.trim(),
      message: message.trim(),
    };

    setBulkResults([]);
    setBulkSummary(null);

    setNotification("MAILIFYY is preparing individual emails...");

    console.log("====================================");
    console.log("MAILIFYY BULK EMAIL SEND REQUEST");
    console.log("====================================");
    console.log("API URL:", API.BULK_SEND_EMAIL);
    console.log("RECIPIENT COUNT:", recipientsPayload.length);
    console.log("REQUEST PAYLOAD:", payload);

    let response;

    try {
      response = await fetch(API.BULK_SEND_EMAIL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.error("MAILIFYY BULK NETWORK ERROR:", error);

      throw new Error(
        "Cannot connect to MAILIFYY backend. Check whether backend is running."
      );
    }

    const data = await readResponse(response);

    console.log("MAILIFYY BULK BACKEND RESPONSE:", data);

    if (!response.ok) {
      throw new Error(
        data.message ||
        `Multiple email sending failed. HTTP ${response.status}`
      );
    }

    const results = data.results || [];

    setBulkResults(results);

    setBulkSummary({
      total: data.total ?? recipientsPayload.length,
      successful:
        data.successful ??
        results.filter((item) => item.status === "sent").length,
      failed:
        data.failed ??
        results.filter((item) => item.status === "failed").length,
      message: data.message || "Bulk sending completed.",
    });

    showMessage(
      data.message || "Individual email sending completed."
    );

    console.log("MAILIFYY BULK EMAIL RESULTS:", data);
  };

  // SEND EMAIL HANDLER
  const handleSend = async () => {
    if (isSending) return;

    setIsSending(true);

    try {
      if (composeMode === "single") {
        setNotification("MAILIFYY is sending your email...");
        await handleSingleSend();
      } else {
        await handleBulkSend();
      }
    } catch (error) {
      console.error("MAILIFYY EMAIL ERROR:", error);

      showMessage(
        error.message || "Unable to send email."
      );
    } finally {
      setIsSending(false);
    }
  };

  // RECIPIENT INPUT COMPONENT
  const renderRecipientInput = (
    label,
    type,
    recipients,
    inputValue,
    setInputValue
  ) => {
    return (
      <div className="recipient-row">
        <label>{label}</label>

        <div className="recipient-content">
          <div className="recipient-chips">
            {recipients.map((email) => (
              <span className="recipient-chip" key={email}>
                {email}

                <button
                  type="button"
                  onClick={() => removeRecipient(type, email)}
                >
                  <X size={13} />
                </button>
              </span>
            ))}

            <input
              type="email"
              placeholder="Enter email address..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) =>
                handleRecipientKeyDown(e, type)
              }
              onBlur={() => {
                if (inputValue.trim()) {
                  addRecipient(type);
                }
              }}
            />
          </div>
        </div>
      </div>
    );
  };

  // RENDER
  return (
    <div className="compose-page">

      {notification && (
        <div className="compose-notification">
          {notification}
        </div>
      )}

      <div className="page-heading">
        <div>
          <span className="page-eyebrow">
            EMAIL WORKSPACE
          </span>

          <h1>
            {existingDraft ? "Edit Draft" : "Compose Email"}
          </h1>

          <p>
            Create professional emails with your AI assistant.
          </p>
        </div>
      </div>

      <div className="compose-layout">

        <div className="compose-main-card">

          <div className="compose-card-header">
            <div>
              <Mail size={19} />
              <span>New Message</span>
            </div>

            <span className="compose-status">
              <span></span>
              Ready to compose
            </span>
          </div>

          <div className="compose-fields">

            {/* COMPOSE MODE */}

            <div className="compose-mode-section">
              <h3>Email Sending Mode</h3>

              <div className="compose-mode-options">

                <button
                  type="button"
                  className={
                    composeMode === "single"
                      ? "compose-mode-btn active"
                      : "compose-mode-btn"
                  }
                  onClick={() => changeComposeMode("single")}
                  disabled={isSending}
                >
                  <Mail size={18} />

                  <span>
                    <strong>Single Email</strong>
                    <small>Send one email</small>
                  </span>
                </button>

                <button
                  type="button"
                  className={
                    composeMode === "multiple"
                      ? "compose-mode-btn active"
                      : "compose-mode-btn"
                  }
                  onClick={() => changeComposeMode("multiple")}
                  disabled={isSending}
                >
                  <Users size={18} />

                  <span>
                    <strong>Multiple Emails</strong>
                    <small>Send individually</small>
                  </span>
                </button>

              </div>
            </div>

            {/* SINGLE EMAIL */}

            {composeMode === "single" && (
              <>

                <div className="recipient-import-section">

                  <div className="recipient-import-select">
                    <label>Import recipients into:</label>

                    <select
                      value={importTarget}
                      onChange={(e) =>
                        setImportTarget(e.target.value)
                      }
                    >
                      <option value="to">To</option>
                      <option value="cc">CC</option>
                      <option value="bcc">BCC</option>
                    </select>
                  </div>

                  <p className="mode-description">
                    Upload a contact file to import recipients into
                    the selected field.
                  </p>

                  <RecipientUploader
                    onRecipientsLoaded={(recipients) => {
                      const emails = recipients
                        .map((recipient) =>
                          recipient.email?.trim().toLowerCase()
                        )
                        .filter(Boolean)
                        .filter(isValidEmail);

                      const existingEmails = [
                        ...to,
                        ...cc,
                        ...bcc,
                      ];

                      const newEmails = [
                        ...new Set(emails),
                      ].filter(
                        (email) =>
                          !existingEmails.includes(email)
                      );

                      if (newEmails.length === 0) {
                        showMessage("No new recipients to import.");
                        return;
                      }

                      if (importTarget === "to") {
                        setTo((previous) => [
                          ...previous,
                          ...newEmails,
                        ]);
                      } else if (importTarget === "cc") {
                        setCc((previous) => [
                          ...previous,
                          ...newEmails,
                        ]);

                        setShowCC(true);
                      } else {
                        setBcc((previous) => [
                          ...previous,
                          ...newEmails,
                        ]);

                        setShowBCC(true);
                      }

                      showMessage(
                        `${newEmails.length} recipients imported into ${importTarget.toUpperCase()}.`
                      );
                    }}
                  />

                </div>

                {renderRecipientInput(
                  "To",
                  "to",
                  to,
                  toInput,
                  setToInput
                )}

                <div className="recipient-options">

                  {!showCC && (
                    <button
                      type="button"
                      onClick={() => setShowCC(true)}
                    >
                      <Copy size={14} />
                      Add CC
                    </button>
                  )}

                  {!showBCC && (
                    <button
                      type="button"
                      onClick={() => setShowBCC(true)}
                    >
                      <EyeOff size={14} />
                      Add BCC
                    </button>
                  )}

                </div>

                {showCC &&
                  renderRecipientInput(
                    "CC",
                    "cc",
                    cc,
                    ccInput,
                    setCcInput
                  )}

                {showBCC &&
                  renderRecipientInput(
                    "BCC",
                    "bcc",
                    bcc,
                    bccInput,
                    setBccInput
                  )}

              </>
            )}

            {/* MULTIPLE EMAILS */}

            {composeMode === "multiple" && (
              <div className="bulk-email-section">

                <div className="bulk-email-heading">
                  <div>
                    <FileSpreadsheet size={21} />

                    <div>
                      <h3>Individual Email Campaign</h3>

                      <p>
                        Each To address receives a separate email.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bulk-email-info">
                  <strong>How individual sending works</strong>

                  <p>
                    Each recipient receives a separate message.
                    Other To recipients are never exposed to them.
                  </p>

                  <p>
                    CC and BCC are taken from the same spreadsheet
                    row as the corresponding To address.
                  </p>
                </div>

                <RecipientUploader
                  onRecipientsLoaded={handleImportedRecipients}
                />

                <div className="bulk-recipient-summary">

                  <div>
                    <Users size={20} />

                    <span>
                      <strong>{bulkRecipients.length}</strong>
                      <small>Individual Emails</small>
                    </span>
                  </div>

                  <div>
                    <User size={20} />

                    <span>
                      <strong>
                        {
                          new Set(
                            bulkRecipients.map(
                              (recipient) => recipient.rowNumber
                            )
                          ).size
                        }
                      </strong>

                      <small>Spreadsheet Rows</small>
                    </span>
                  </div>

                </div>

                {bulkRecipients.length > 0 && (
                  <div className="bulk-recipient-table-wrapper">

                    <h4>Individual Sending Preview</h4>

                    <div className="bulk-recipient-list">

                      {bulkRecipients.map((recipient, index) => (
                        <div
                          className="bulk-recipient-item"
                          key={recipient.id || index}
                        >

                          <div className="bulk-recipient-main">

                            <div className="bulk-recipient-number">
                              {index + 1}
                            </div>

                            <div>
                              <strong>
                                {recipient.name || "Unknown"}
                              </strong>

                              <span>
                                {recipient.to || recipient.email}
                              </span>

                              <small>
                                Spreadsheet Row: {recipient.rowNumber}
                              </small>
                            </div>

                          </div>

                          <div className="bulk-recipient-details">

                            <span>
                              <strong>CC:</strong>{" "}
                              {recipient.cc?.length
                                ? recipient.cc.join(", ")
                                : "None"}
                            </span>

                            <span>
                              <strong>BCC:</strong>{" "}
                              {recipient.bcc?.length
                                ? recipient.bcc.join(", ")
                                : "None"}
                            </span>

                          </div>

                        </div>
                      ))}

                    </div>

                  </div>
                )}

                {bulkSummary && (
                  <div className="bulk-results-section">

                    <h3>Sending Results</h3>

                    <div className="bulk-results-stats">

                      <div>
                        <strong>{bulkSummary.total}</strong>
                        <span>Total</span>
                      </div>

                      <div>
                        <strong>{bulkSummary.successful}</strong>
                        <span>Successful</span>
                      </div>

                      <div>
                        <strong>{bulkSummary.failed}</strong>
                        <span>Failed</span>
                      </div>

                    </div>

                    <p>{bulkSummary.message}</p>

                    {bulkResults.map((result, index) => (
                      <div
                        className="bulk-result-item"
                        key={result.messageId || index}
                      >

                        {result.status === "sent" ? (
                          <CheckCircle size={17} />
                        ) : (
                          <AlertCircle size={17} />
                        )}

                        <span>
                          {result.email || `Recipient ${index + 1}`}
                        </span>

                        <strong>
                          {result.status === "sent" ? "Sent" : "Failed"}
                        </strong>

                        {result.error && (
                          <small>{result.error}</small>
                        )}

                      </div>
                    ))}

                  </div>
                )}

              </div>
            )}

            {/* SUBJECT */}

            <div className="compose-subject-row">
              <label>Subject</label>

              <input
                type="text"
                placeholder="Enter your email subject..."
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            {/* AI TOOLBAR */}

            <div className="compose-ai-toolbar">

              <div className="compose-ai-label">
                <Sparkles size={16} />
                AI WRITING ASSISTANT
              </div>

              <div className="compose-ai-buttons">

                <button
                  type="button"
                  onClick={handleGenerate}
                >
                  <Sparkles size={15} />
                  Generate
                </button>

                <button
                  type="button"
                  onClick={handleImprove}
                >
                  <WandSparkles size={15} />
                  Improve
                </button>

              </div>

            </div>

            {/* MESSAGE */}

            <div className="compose-message-area">
              <textarea
                placeholder="Write your email message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

          </div>

          {/* FOOTER */}

          <div className="compose-footer">

            <div className="compose-footer-left">

              <button
                type="button"
                className="compose-attachment-btn"
                onClick={() =>
                  showMessage("Attachment feature coming soon.")
                }
              >
                <Paperclip size={17} />
                Attachment
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={saveDraft}
              >
                <Save size={17} />
                Save Draft
              </button>

            </div>

            <div className="compose-footer-right">

              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowPreview(true)}
              >
                <Eye size={17} />
                Preview
              </button>

              <button
                type="button"
                className="primary-button"
                onClick={handleSend}
                disabled={isSending}
              >
                <Send size={17} />

                {isSending
                  ? "Sending..."
                  : composeMode === "single"
                    ? "Send Email"
                    : `Send ${bulkRecipients.length} Emails`}
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* PREVIEW MODAL */}

      {showPreview && (
        <div
          className="preview-overlay"
          onClick={() => setShowPreview(false)}
        >

          <div
            className="preview-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="preview-header">

              <h2>Email Preview</h2>

              <button
                type="button"
                onClick={() => setShowPreview(false)}
              >
                <X size={20} />
              </button>

            </div>

            <div className="preview-content">

              {composeMode === "single" ? (
                <>

                  <div className="preview-row">
                    <strong>To:</strong>
                    <span>
                      {prepareRecipients(to, toInput).join(", ") || "Not specified"}
                    </span>
                  </div>

                  {prepareRecipients(cc, ccInput).length > 0 && (
                    <div className="preview-row">
                      <strong>CC:</strong>
                      <span>
                        {prepareRecipients(cc, ccInput).join(", ")}
                      </span>
                    </div>
                  )}

                  {prepareRecipients(bcc, bccInput).length > 0 && (
                    <div className="preview-row">
                      <strong>BCC:</strong>
                      <span>
                        {prepareRecipients(bcc, bccInput).join(", ")}
                      </span>
                    </div>
                  )}

                </>
              ) : (
                <div className="preview-row">
                  <strong>Individual Emails:</strong>
                  <span>{bulkRecipients.length} recipients</span>
                </div>
              )}

              <div className="preview-row">
                <strong>Subject:</strong>
                <span>{subject || "No subject"}</span>
              </div>

              <hr />

              <div className="preview-message">
                {message || "No message content."}
              </div>

            </div>

            <div className="preview-footer">

              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowPreview(false)}
              >
                Close Preview
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Compose;