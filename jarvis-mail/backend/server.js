// ==========================================
// ENVIRONMENT CONFIGURATION
// ==========================================

const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

const isVercelCloud =
  process.env.VERCEL === "1" &&
  process.env.VERCEL_ENV !== "development";

const isProduction =
  process.env.NODE_ENV === "production" ||
  process.env.VERCEL_ENV === "production";

// Only load local development overrides outside production and Vercel cloud runtimes.
if (!isProduction && !isVercelCloud) {
  const devLocalEnvPath = path.join(__dirname, ".env.development.local");
  if (fs.existsSync(devLocalEnvPath)) {
    dotenv.config({ path: devLocalEnvPath });
  }
}

// Load .env only outside Vercel cloud runtimes to fill any missing variables without overwriting.
if (!isVercelCloud) {
  const defaultEnvPath = path.join(__dirname, ".env");
  if (fs.existsSync(defaultEnvPath)) {
    dotenv.config({ path: defaultEnvPath });
  }
}

const express = require("express");
const cors = require("cors");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const mongoose = require("mongoose");

const connectDB = require("./config/db");

// ==========================================
// ROUTE IMPORTS
// ==========================================

const authRoutes = require("./routes/auth");
const recipientRoutes = require("./routes/recipients");
const emailRoutes = require("./routes/email");

// ==========================================
// EXPRESS APP
// ==========================================

const app = express();

const PORT = process.env.PORT || 5000;

const CLIENT_ORIGIN = (
  process.env.CLIENT_ORIGIN || "http://localhost:5173"
).replace(/\/$/, "");

// Trust Vercel proxy for secure cookies
app.set("trust proxy", 1);

// ==========================================
// VALIDATE ROUTERS
// ==========================================

function validateRouter(route, name) {
  if (typeof route !== "function") {
    throw new Error(`${name} must export an Express router.`);
  }

  console.log(`${name}: Router loaded successfully`);
}

validateRouter(authRoutes, "AUTH ROUTES");
validateRouter(recipientRoutes, "RECIPIENT ROUTES");
validateRouter(emailRoutes, "EMAIL ROUTES");

// ==========================================
// CORS CONFIGURATION
// ==========================================

app.use(
  cors({
    origin: [
      CLIENT_ORIGIN,
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ],

    credentials: true,

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
  })
);

// ==========================================
// BODY PARSING
// ==========================================

app.use(express.json({ limit: "10mb" }));

app.use(
  express.urlencoded({
    extended: true,
  })
);

// ==========================================
// REQUEST LOGGER
// ==========================================

app.use((req, res, next) => {
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`
  );

  next();
});

// ==========================================
// ENVIRONMENT VALIDATION
// ==========================================

if (!process.env.MONGODB_URI) {
  throw new Error("MONGODB_URI is missing.");
}

if (!process.env.SESSION_SECRET) {
  throw new Error("SESSION_SECRET is missing.");
}

// ==========================================
// DATABASE CONNECTION MIDDLEWARE
// ==========================================

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("DATABASE CONNECTION ERROR:", error.message);

    next(error);
  }
});

// ==========================================
// SESSION CONFIGURATION
// ==========================================

app.use(
  session({
    name: "jarvis.sid",

    secret: process.env.SESSION_SECRET,

    resave: false,

    saveUninitialized: false,

    rolling: true,

    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI,
      collectionName: "sessions",
      ttl: 24 * 60 * 60,
    }),

    cookie: {
      httpOnly: true,

      secure: process.env.NODE_ENV === "production",

      sameSite: "lax",

      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

// ==========================================
// SESSION DEBUGGING
// ==========================================

app.use((req, res, next) => {
  console.log("\n========== SESSION DEBUG ==========");

  console.log("Session ID:", req.sessionID);

  console.log(
    "User ID:",
    req.session.userId || "NOT LOGGED IN"
  );

  console.log(
    "Google Account:",
    req.session.googleAccount?.email || "NOT CONNECTED"
  );

  console.log(
    "Google Tokens:",
    Boolean(req.session.googleTokens)
  );

  console.log(
    "Session Cookie:",
    Boolean(req.headers.cookie)
  );

  console.log("===================================\n");

  next();
});

// ==========================================
// BASIC ROUTE
// ==========================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "MAILIFYY AI Mail Assistant Backend is running.",
  });
});

// ==========================================
// HEALTH CHECK
// ==========================================

app.get("/api/health", (req, res) => {
  res.json({
    success: true,

    message: "Backend is running.",

    database:
      mongoose.connection.readyState === 1
        ? "Connected"
        : "Disconnected",

    accountLoggedIn: Boolean(req.session.userId),

    googleConnected: Boolean(
      req.session.googleAccount &&
      req.session.googleTokens
    ),
  });
});

// ==========================================
// SESSION CHECK
// ==========================================

app.get("/api/session-check", (req, res) => {
  res.json({
    success: true,

    accountLoggedIn: Boolean(req.session.userId),

    googleAuthenticated: Boolean(
      req.session.googleAccount &&
      req.session.googleTokens
    ),

    account: req.session.googleAccount || null,
  });
});

// ==========================================
// API ROUTES
// ==========================================

app.use("/api/auth", authRoutes);

app.use("/api/recipients", recipientRoutes);

app.use("/api/email", emailRoutes);

// ==========================================
// 404 HANDLER
// ==========================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// ==========================================
// ERROR HANDLER
// ==========================================

app.use((error, req, res, next) => {
  console.error("BACKEND ERROR:", error);

  res.status(error.status || 500).json({
    success: false,
    message: error.message || "Internal server error.",
  });
});

// ==========================================
// LOCAL DEVELOPMENT SERVER
// ==========================================

async function startServer() {
  try {
    console.log("Connecting to MongoDB Atlas...");

    await connectDB();

    app.listen(PORT, () => {
      console.log("\n==========================================");
      console.log("          MAILIFYY AI ASSISTANT");
      console.log("==========================================");

      console.log(`Backend:       http://localhost:${PORT}`);

      console.log(`Health:        http://localhost:${PORT}/api/health`);

      console.log(`Google Auth:   http://localhost:${PORT}/api/auth/google`);

      console.log("==========================================");

      console.log("MAILIFYY Backend Started Successfully!\n");
    });

  } catch (error) {
    console.error("SERVER START ERROR:", error.message);
    process.exit(1);
  }
}

// Only start a local server when running directly.
// Vercel will import and execute the exported app.

if (require.main === module) {
  startServer();
}

// ==========================================
// EXPORT EXPRESS APP FOR VERCEL
// ==========================================

module.exports = app;