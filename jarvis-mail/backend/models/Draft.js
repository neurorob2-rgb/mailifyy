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

const draftSchema = new mongoose.Schema(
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

    status: {
      type: String,
      enum: ["draft"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Draft", draftSchema);