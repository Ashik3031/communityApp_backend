import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";

/** get conversations for user (list) */
export const getConversations = async (req, res) => {
  try {
    const userId = req.user.id;
    const convs = await Conversation.find({ participants: userId })
      .sort({ updatedAt: -1 })
      .populate("lastMessage")
      .populate("participants", "name email");

    res.json({ success: true, conversations: convs });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/** get messages of a conversation (paginated) */
export const getMessages = async (req, res) => {
  try {
    const convId = req.params.conversationId;
    const page = Math.max(1, parseInt(req.query.page || "1"));
    const limit = Math.max(20, parseInt(req.query.limit || "50"));
    const skip = (page - 1) * limit;

    const msgs = await Message.find({ conversation: convId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("from", "name email")
      .populate("to", "name email");

    res.json({ success: true, messages: msgs.reverse() }); // return chronological order
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
