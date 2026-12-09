const express = require("express");
const { google } = require("googleapis");
const bcrypt = require("bcryptjs");

const User = require("../models/User");
const createOAuthClient = require("../services/googleOAuth");

const router = express.Router();

// ========================================
// CONFIGURATION
// ========================================

const CLIENT_ORIGIN = (
  process.env.CLIENT_ORIGIN || "http://localhost:5173"
).replace(/\/$/, "");

const SCOPES = [
  "openid",
  "email",
  "profile",
  "https://www.googleapis.com/auth/gmail.send",
  "https://www.googleapis.com/auth/gmail.readonly",
];

// ========================================
// SESSION HELPER
// ========================================

const regenerateUserSession = (req, userId, googleAccount = null, googleTokens = null) => {
  return new Promise((resolve, reject) => {
    req.session.regenerate((error) => {
      if (error) {
        return reject(error);
      }

      req.session.userId = userId;

      if (googleAccount) {
        req.session.googleAccount = googleAccount;
      }

      if (googleTokens) {
        req.session.googleTokens = googleTokens;
      }

      req.session.save((saveError) => {
        if (saveError) {
          return reject(saveError);
        }

        resolve();
      });
    });
  });
};

// ========================================
// EMAIL / PASSWORD SIGNUP
// ========================================

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, email and password.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      isGmailConnected: false,
    });

    await regenerateUserSession(req, user._id);

    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        picture: user.picture,
        isGmailConnected: user.isGmailConnected,
      },
    });
  } catch (error) {
    console.error("SIGNUP ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create account.",
    });
  }
});

// ========================================
// EMAIL / PASSWORD LOGIN
// ========================================

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+password");

    if (!user || !user.password) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    await regenerateUserSession(req, user._id);

    return res.json({
      success: true,
      message: "Login successful.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        picture: user.picture,
        isGmailConnected: user.isGmailConnected,
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to login.",
    });
  }
});

// ========================================
// GOOGLE LOGIN
// ========================================

router.get("/google", (req, res) => {
  try {
    const oauth2Client = createOAuthClient();

    const authorizationUrl = oauth2Client.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      scope: SCOPES,
    });

    return res.redirect(authorizationUrl);
  } catch (error) {
    console.error("GOOGLE LOGIN ERROR:", error);

    return res.status(500).send(
      "Unable to start Google authentication."
    );
  }
});

// ========================================
// GOOGLE CALLBACK
// ========================================

router.get("/google/callback", async (req, res) => {
  try {
    const { code, error } = req.query;

    if (error) {
      console.error("GOOGLE OAUTH ERROR:", error);

      return res.redirect(
        `${CLIENT_ORIGIN}/login?error=google_auth_failed`
      );
    }

    if (!code) {
      return res.redirect(
        `${CLIENT_ORIGIN}/login?error=missing_code`
      );
    }

    const oauth2Client = createOAuthClient();

    // Exchange authorization code for tokens

    const { tokens } = await oauth2Client.getToken(code);

    oauth2Client.setCredentials(tokens);

    // Get Google account information

    const oauth2 = google.oauth2({
      auth: oauth2Client,
      version: "v2",
    });

    const { data: googleUser } = await oauth2.userinfo.get();

    if (!googleUser.email) {
      throw new Error("Google account email not available.");
    }

    const normalizedEmail = googleUser.email.toLowerCase();

    // Find existing user

    let user = await User.findOne({
      $or: [
        { googleId: googleUser.id },
        { email: normalizedEmail },
      ],
    });

    // Create new user if necessary

    if (!user) {
      user = await User.create({
        googleId: googleUser.id,
        name: googleUser.name || "MAILIFYY User",
        email: normalizedEmail,
        picture: googleUser.picture || "",
        isGmailConnected: true,
      });
    } else {
      user.googleId = googleUser.id;
      user.name = googleUser.name || user.name;
      user.picture = googleUser.picture || user.picture;
      user.isGmailConnected = true;

      await user.save();
    }

    // Store Google account information

    const googleAccount = {
      id: googleUser.id,
      email: normalizedEmail,
      name: googleUser.name,
      picture: googleUser.picture,
    };

    // Regenerate session and preserve Google tokens

    await regenerateUserSession(
      req,
      user._id,
      googleAccount,
      tokens
    );

    console.log("GOOGLE LOGIN SUCCESS:", normalizedEmail);

    // IMPORTANT:
    // Redirect to deployed Vercel website

    return res.redirect(
      `${CLIENT_ORIGIN}/compose`
    );

  } catch (error) {
    console.error("GOOGLE CALLBACK ERROR:", error);

    return res.redirect(
      `${CLIENT_ORIGIN}/login?error=google_callback_failed`
    );
  }
});

// ========================================
// CURRENT USER
// ========================================

router.get("/me", async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated.",
      });
    }

    const user = await User.findById(
      req.session.userId
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        picture: user.picture,
        isGmailConnected: user.isGmailConnected,
      },
    });
  } catch (error) {
    console.error("CURRENT USER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch user.",
    });
  }
});

// ========================================
// GOOGLE CONNECTION STATUS
// ========================================

router.get("/status", (req, res) => {
  try {
    const connected = Boolean(
      req.session.googleTokens &&
      req.session.googleAccount
    );

    return res.json({
      success: true,
      connected,
      account: connected
        ? req.session.googleAccount
        : null,
    });
  } catch (error) {
    console.error("GOOGLE STATUS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to check Google connection.",
    });
  }
});

// ========================================
// ACCOUNT LOGOUT
// ========================================

router.post("/account/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      console.error("LOGOUT ERROR:", error);

      return res.status(500).json({
        success: false,
        message: "Unable to logout.",
      });
    }

    res.clearCookie("connect.sid");

    return res.json({
      success: true,
      message: "Logged out successfully.",
    });
  });
});

// ========================================
// GOOGLE LOGOUT
// ========================================

router.get("/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        success: false,
        message: "Logout failed.",
      });
    }

    res.clearCookie("connect.sid");

    return res.redirect(
      `${CLIENT_ORIGIN}/login`
    );
  });
});

module.exports = router;