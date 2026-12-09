const mongoose = require("mongoose");

const recipientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
  },
  { _id: false }
);

const emailSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    to: [recipientSchema],

    cc: [recipientSchema],

    bcc: [recipientSchema],

    subject: {
      type: String,
      default: "",
    },

    body: {
      type: String,
      default: "",
    },

    gmailMessageId: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["sent", "failed", "pending"],
      default: "pending",
    },

    sentAt: {
      type: Date,
    },

    errorMessage: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Email", emailSchema);