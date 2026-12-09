const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // Google OAuth ID
    googleId: {
      type: String,
      unique: true,
      sparse: true,
    },

    // User Full Name
    name: {
      type: String,
      trim: true,
      required: true,
    },

    // User Email
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Password for MAILIFYY Login
    // Google-only accounts can leave this empty.
    password: {
      type: String,
      default: undefined,
      select: false,
    },

    // Profile Picture
    picture: {
      type: String,
      default: "",
    },

    // Gmail Connection Status
    isGmailConnected: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);