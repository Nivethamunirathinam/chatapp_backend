import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    sender: { type: String, required: true },
    message: { type: String, required: true },
    image: { type: String }, // optional, for images
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);

export default Message;
