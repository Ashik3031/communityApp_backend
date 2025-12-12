import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import Message from "./models/Message.js";
import Conversation from "./models/Conversation.js";

export function initSocket(server) {
  const io = new Server(server, {
    cors: { origin: "*" },
  });

  const onlineUsers = new Map(); // userId -> socketId

  // AUTH MIDDLEWARE
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) return next(new Error("No token"));

      const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");
      socket.userId = decoded.id;

      next();
    } catch (err) {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const uid = socket.userId.toString();
    onlineUsers.set(uid, socket.id);

    console.log("User connected:", uid);

    socket.broadcast.emit("user:online", { userId: uid });

    // SEND MESSAGE
    socket.on("message:send", async (data, ack) => {
      try {
        const { to, text, conversationId } = data;
        const from = uid;

        let convId = conversationId;

        // Create or find conversation
        if (!convId) {
          let conv = await Conversation.findOne({
            participants: { $all: [from, to], $size: 2 },
          });

          if (!conv) {
            conv = await Conversation.create({ participants: [from, to] });
          }

          convId = conv._id;
        }

        const msg = await Message.create({
          conversation: convId,
          from,
          to,
          text,
          status: "sent",
        });

        await Conversation.findByIdAndUpdate(convId, { lastMessage: msg._id });

        await msg.populate("from", "name email");

        // Send to receiver
        const receiverSocket = onlineUsers.get(to.toString());
        if (receiverSocket) {
          io.to(receiverSocket).emit("message:receive", { message: msg });

          msg.status = "delivered";
          await msg.save();

          socket.emit("message:status", { messageId: msg._id, status: "delivered" });
        }

        if (ack) ack({ success: true, message: msg });
      } catch (err) {
        console.error(err);
        if (ack) ack({ success: false });
      }
    });

    // SEEN
    socket.on("message:seen", async ({ messageId }) => {
      const msg = await Message.findById(messageId);
      if (!msg) return;

      msg.status = "seen";
      await msg.save();

      const senderSocket = onlineUsers.get(msg.from.toString());
      if (senderSocket) {
        io.to(senderSocket).emit("message:status", {
          messageId,
          status: "seen",
        });
      }
    });

    // TYPING
    socket.on("typing", ({ to, conversationId }) => {
      const receiverSocket = onlineUsers.get(to.toString());
      if (receiverSocket) {
        io.to(receiverSocket).emit("typing", {
          from: uid,
          conversationId,
        });
      }
    });

    // DISCONNECT
    socket.on("disconnect", () => {
      console.log("Disconnected:", uid);
      onlineUsers.delete(uid);
      socket.broadcast.emit("user:offline", { userId: uid });
    });
  });
}
