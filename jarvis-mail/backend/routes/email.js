const express = require("express");
const { google } = require("googleapis");

const createOAuthClient = require("../services/googleOAuth");

const router = express.Router();

// ========================================
// SENT EMAIL CACHE
// ========================================

const sentEmailCache = new Map();

const CACHE_DURATION = 30 * 1000;
const SENT_EMAIL_LIMIT = 10;

// ========================================
// GET AUTHENTICATED GMAIL CLIENT
// ========================================

function getGmailClient(req) {
  if (!req.session.googleTokens) {
    throw new Error("Google account not connected");
  }

  const oauth2Client = createOAuthClient();

  oauth2Client.setCredentials(req.session.googleTokens);

  oauth2Client.on("tokens", (tokens) => {
    req.session.googleTokens = {
      ...req.session.googleTokens,
      ...tokens,
    };

    req.session.save((error) => {
      if (error) {
        console.error("TOKEN SESSION SAVE ERROR:", error);
      }
    });
  });

  return google.gmail({
    version: "v1",
    auth: oauth2Client,
  });
}

// ========================================
// CACHE HELPERS
// ========================================

function getCacheKey(req) {
  return (
    req.session.googleAccount?.email ||
    req.session.userId ||
    "default"
  );
}

function clearSentCache(req) {
  sentEmailCache.delete(getCacheKey(req));
}

// ========================================
// ERROR HELPERS
// ========================================

function getGoogleErrorDetails(error) {
  const googleError = error.response?.data?.error;

  const reasons = (
    googleError?.errors || error.errors || []
  ).map((item) => item.reason);

  return {
    status:
      error.response?.status ||
      error.code ||
      500,

    message:
      googleError?.message ||
      error.message ||
      "Google API request failed",

    reasons,
  };
}

function isQuotaError(error) {
  const details = getGoogleErrorDetails(error);

  const text = [
    details.message,
    ...details.reasons,
  ]
    .join(" ")
    .toLowerCase();

  return (
    details.status === 429 ||
    text.includes("ratelimitexceeded") ||
    text.includes("userratelimitexceeded") ||
    text.includes("quotaexceeded") ||
    text.includes("quota exceeded")
  );
}

function sendGoogleError(res, error, defaultMessage) {
  const details = getGoogleErrorDetails(error);

  console.error("GOOGLE API ERROR:", {
    status: details.status,
    message: details.message,
    reasons: details.reasons,
  });

  if (isQuotaError(error)) {
    return res.status(429).json({
      success: false,
      code: "GMAIL_QUOTA_EXCEEDED",
      message:
        "Gmail API quota exceeded. Please wait a short time before trying again.",
    });
  }

  const status =
    details.status === 401 || details.status === 403
      ? details.status
      : 500;

  return res.status(status).json({
    success: false,
    message: details.message || defaultMessage,
  });
}

// ========================================
// EMAIL ADDRESS FORMATTER
// ========================================

function formatRecipients(value) {
  if (!value) return [];

  const values = Array.isArray(value) ? value : [value];

  return values
    .flatMap((item) => String(item).split(/[;,\n]+/))
    .map((item) => item.trim())
    .filter(Boolean);
}

// ========================================
// EMAIL VALIDATION
// ========================================

function isValidEmail(email) {
  return /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email);
}

function validateEmailList(emails) {
  return emails.every(isValidEmail);
}

// ========================================
// ENCODE EMAIL
// ========================================

function encodeEmail({ to, cc = [], bcc = [], subject, message }) {
  const safeSubject = String(subject)
    .replace(/[\r\n]+/g, " ")
    .trim();

  const headers = [
    `To: ${to.join(", ")}`,
    cc.length ? `Cc: ${cc.join(", ")}` : null,
    bcc.length ? `Bcc: ${bcc.join(", ")}` : null,
    `Subject: ${safeSubject}`,
    "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
  ].filter(Boolean);

  const body = Buffer.from(String(message), "utf8").toString("base64");

  const email = [...headers, "", body].join("\r\n");

  return Buffer.from(email)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

// ========================================
// CHECK GOOGLE CONNECTION
// ========================================

function checkGoogleConnection(req, res) {
  if (!req.session.googleAccount || !req.session.googleTokens) {
    res.status(401).json({
      success: false,
      message: "Please connect your Google account",
    });

    return false;
  }

  return true;
}

// ========================================
// EXTRACT EMAIL BODY
// ========================================

function getBody(payload) {
  if (!payload) return "";

  if (payload.body?.data) {
    return Buffer.from(
      payload.body.data,
      "base64url"
    ).toString("utf8");
  }

  if (payload.parts) {
    for (const part of payload.parts) {
      if (part.mimeType === "text/plain") {
        const result = getBody(part);

        if (result) return result;
      }
    }

    for (const part of payload.parts) {
      const result = getBody(part);

      if (result) return result;
    }
  }

  return "";
}

// ========================================
// EXTRACT EMAIL HEADERS
// ========================================

function getHeader(headers, name) {
  const header = (headers || []).find(
    (item) =>
      item.name?.toLowerCase() === name.toLowerCase()
  );

  return header?.value || "";
}

// ========================================
// FORMAT EMAIL RESPONSE
// ========================================

function formatEmail(data) {
  const headers = data.payload?.headers || [];

  return {
    id: data.id,
    threadId: data.threadId,
    from: getHeader(headers, "From"),
    to: getHeader(headers, "To"),
    cc: getHeader(headers, "Cc"),
    bcc: getHeader(headers, "Bcc"),
    subject: getHeader(headers, "Subject"),
    message: getBody(data.payload),
    date: getHeader(headers, "Date"),
    timestamp: data.internalDate
      ? Number(data.internalDate)
      : null,
    snippet: data.snippet || "",
    labels: data.labelIds || [],
  };
}

// ========================================
// MODE 1: SEND SINGLE EMAIL
// POST /api/email/test-send
// ========================================

router.post("/test-send", async (req, res) => {
  console.log("\n================================");
  console.log("MAILIFYY SINGLE EMAIL REQUEST");
  console.log("================================");

  try {
    if (!checkGoogleConnection(req, res)) return;

    const { to, cc, bcc, subject, message } = req.body;

    const toList = formatRecipients(to);
    const ccList = formatRecipients(cc);
    const bccList = formatRecipients(bcc);

    if (!toList.length || !subject?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "To, subject and message are required",
      });
    }

    if (
      !validateEmailList(toList) ||
      !validateEmailList(ccList) ||
      !validateEmailList(bccList)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid email addresses",
      });
    }

    const gmail = getGmailClient(req);

    const raw = encodeEmail({
      to: toList,
      cc: ccList,
      bcc: bccList,
      subject,
      message,
    });

    const response = await gmail.users.messages.send({
      userId: "me",
      requestBody: { raw },
    });

    clearSentCache(req);

    console.log("SINGLE EMAIL SENT:", response.data.id);

    return res.json({
      success: true,
      message: "Email sent successfully",
      messageId: response.data.id,
    });
  } catch (error) {
    console.error("SINGLE SEND ERROR:", error);

    return sendGoogleError(
      res,
      error,
      "Unable to send email"
    );
  }
});

// ========================================
// MODE 2: SEND INDIVIDUAL EMAILS
// POST /api/email/bulk-send
// ========================================

router.post("/bulk-send", async (req, res) => {
  console.log("\n================================");
  console.log("MAILIFYY INDIVIDUAL BULK SEND");
  console.log("================================");

  try {
    if (!checkGoogleConnection(req, res)) return;

    const { recipients, subject, message } = req.body;

    if (!Array.isArray(recipients) || recipients.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No recipients provided",
      });
    }

    if (recipients.length > 200) {
      return res.status(400).json({
        success: false,
        message: "Maximum 200 individual emails are allowed per request",
      });
    }

    if (!subject?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Subject and message are required",
      });
    }

    const preparedRecipients = recipients.map((recipient, index) => {
      return {
        index,
        name: recipient.name || "",
        to: formatRecipients(recipient.to || recipient.email),
        cc: formatRecipients(recipient.cc),
        bcc: formatRecipients(recipient.bcc),
      };
    });

    const invalidIndex = preparedRecipients.findIndex((recipient) => {
      return (
        recipient.to.length !== 1 ||
        !validateEmailList(recipient.to) ||
        !validateEmailList(recipient.cc) ||
        !validateEmailList(recipient.bcc)
      );
    });

    if (invalidIndex !== -1) {
      return res.status(400).json({
        success: false,
        message: `Invalid recipient information at item ${invalidIndex + 1}. Each item must contain exactly one To address.`,
      });
    }

    const gmail = getGmailClient(req);

    const results = [];

    let successful = 0;
    let failed = 0;

    for (let i = 0; i < preparedRecipients.length; i++) {
      const recipient = preparedRecipients[i];

      try {
        const raw = encodeEmail({
          to: recipient.to,
          cc: recipient.cc,
          bcc: recipient.bcc,
          subject,
          message,
        });

        const response = await gmail.users.messages.send({
          userId: "me",
          requestBody: { raw },
        });

        successful++;

        results.push({
          name: recipient.name,
          email: recipient.to[0],
          status: "sent",
          messageId: response.data.id,
        });

        console.log("EMAIL SENT:", recipient.to[0]);

      } catch (error) {
        failed++;

        results.push({
          name: recipient.name,
          email: recipient.to[0],
          status: "failed",
          error: error.message,
        });

        console.error(
          "EMAIL FAILED:",
          recipient.to[0],
          error.message
        );

        // Stop sending if Gmail quota has been exceeded.
        if (isQuotaError(error)) {
          for (let j = i + 1; j < preparedRecipients.length; j++) {
            failed++;

            results.push({
              name: preparedRecipients[j].name,
              email: preparedRecipients[j].to[0],
              status: "failed",
              error: "Sending stopped because Gmail API quota was exceeded.",
            });
          }

          break;
        }
      }
    }

    if (successful > 0) {
      clearSentCache(req);
    }

    console.log("================================");
    console.log("BULK SEND COMPLETED");
    console.log("SUCCESS:", successful);
    console.log("FAILED:", failed);
    console.log("================================");

    return res.json({
      success: failed === 0,
      message:
        failed === 0
          ? "All individual emails sent successfully"
          : "Bulk sending completed with some failures",
      total: recipients.length,
      successful,
      failed,
      results,
    });

  } catch (error) {
    console.error("BULK SEND ERROR:", error);

    return sendGoogleError(
      res,
      error,
      "Unable to send bulk emails"
    );
  }
});

// ========================================
// GET SENT EMAILS
// GET /api/email/sent
// ========================================

router.get("/sent", async (req, res) => {
  try {
    if (!checkGoogleConnection(req, res)) return;

    const cacheKey = getCacheKey(req);
    const cached = sentEmailCache.get(cacheKey);

    // Return recently fetched emails without calling Gmail again.
    if (cached && Date.now() - cached.time < CACHE_DURATION) {
      console.log("MAILIFYY SENT EMAILS: CACHE HIT");

      return res.json(cached.data);
    }

    const gmail = getGmailClient(req);

    console.log("MAILIFYY SENT EMAILS: FETCHING FROM GMAIL");

    const listResponse = await gmail.users.messages.list({
      userId: "me",
      q: "in:sent",
      maxResults: SENT_EMAIL_LIMIT,
    });

    const messages = listResponse.data.messages || [];

    if (!messages.length) {
      const result = {
        success: true,
        total: 0,
        emails: [],
      };

      sentEmailCache.set(cacheKey, {
        time: Date.now(),
        data: result,
      });

      return res.json(result);
    }

    const emails = [];

    // Fetch messages sequentially instead of creating 10
    // simultaneous Gmail API requests.
    for (const item of messages) {
      const response = await gmail.users.messages.get({
        userId: "me",
        id: item.id,
        format: "full",
      });

      emails.push(formatEmail(response.data));
    }

    const result = {
      success: true,
      total: emails.length,
      emails,
    };

    sentEmailCache.set(cacheKey, {
      time: Date.now(),
      data: result,
    });

    return res.json(result);

  } catch (error) {
    console.error("GET SENT EMAILS ERROR:", error);

    return sendGoogleError(
      res,
      error,
      "Unable to load sent emails"
    );
  }
});

// ========================================
// GET SINGLE SENT EMAIL
// GET /api/email/sent/:id
// ========================================

router.get("/sent/:id", async (req, res) => {
  try {
    if (!checkGoogleConnection(req, res)) return;

    const gmail = getGmailClient(req);

    const response = await gmail.users.messages.get({
      userId: "me",
      id: req.params.id,
      format: "full",
    });

    return res.json({
      success: true,
      email: formatEmail(response.data),
    });

  } catch (error) {
    console.error("GET SINGLE EMAIL ERROR:", error);

    return sendGoogleError(
      res,
      error,
      "Unable to load email"
    );
  }
});

// ========================================
// EXPORT ROUTER
// ========================================

module.exports = router;