const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ["user", "assistant"], required: true },
    content: { type: String, required: true },
    // passages the answer was based on (assistant messages only)
    citations: {
      type: [
        new mongoose.Schema(
          { filename: String, chunkIndex: Number, text: String },
          { _id: false }
        ),
      ],
      default: undefined,
    },
  },
  { _id: false }
);

const SessionSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true, index: true },
  userId: { type: String, index: true }, // owner of this chat
  title: { type: String, default: "New chat" },
  messages: { type: [MessageSchema], default: [] },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Session", SessionSchema);
