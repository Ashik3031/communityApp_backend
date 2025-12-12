import Event from "../models/Event.js";
import Notice from "../models/Notice.js";
import Post from "../models/Post.js";

export const autoSeed = async () => {
  try {
    // Check if already seeded
    const eventCount = await Event.countDocuments();
    const noticeCount = await Notice.countDocuments();
    const postCount = await Post.countDocuments();

    if (eventCount > 0 || noticeCount > 0 || postCount > 0) {
      console.log("✔ Seed skipped (data already exists)");
      return;
    }

    // Insert sample events
    await Event.insertMany([
      { title: "Hackathon Meetup", date: "2025-01-12" },
      { title: "Carnival Night", date: "2025-01-15" },
      { title: "Sports Day", date: "2025-02-10" }
    ]);

    // Insert sample notices
    await Notice.insertMany([
      { title: "Holiday Notice", description: "College will remain closed tomorrow." },
      { title: "Exam Update", description: "Internal exams start next week." },
      { title: "Maintenance Alert", description: "Server downtime at 11 PM." }
    ]);

    // Insert sample posts
    await Post.insertMany([
      {
        title: "How to Improve React Performance?",
        content: "Share best practices like memo, virtualization, splitting components.",
        author: "676fcbea32b6d9219f8a1a11",
        likesCount: 12,
        commentsCount: 4,
        tags: ["react", "frontend", "performance"],
        createdAt: new Date("2025-01-12")
      },
      {
        title: "Node.js vs Go for Scalable Backends",
        content: "Which one handles high concurrency better? Share experience.",
        author: "676fcbf732b6d9219f8a1a22",
        likesCount: 8,
        commentsCount: 3,
        tags: ["backend", "nodejs", "golang"],
        createdAt: new Date("2025-01-13")
      },
      {
        title: "Best MongoDB Aggregation Examples",
        content: "Drop your best aggregation pipeline examples.",
        author: "676fcc2a32b6d9219f8a1a33",
        likesCount: 20,
        commentsCount: 6,
        tags: ["mongodb", "database", "aggregation"],
        createdAt: new Date("2025-01-14")
      },
      {
        title: "Using WebRTC for Full Live Streaming App",
        content: "Can WebRTC alone handle scalable live streaming without OBS?",
        author: "676fcc5c32b6d9219f8a1a44",
        likesCount: 15,
        commentsCount: 5,
        tags: ["webrtc", "live-streaming", "mern"],
        createdAt: new Date("2025-01-14")
      },
      {
        title: "System Design Roadmap for MERN Developers",
        content: "What should be learned first? Caching? Load balancers? Queues?",
        author: "676fcc8c32b6d9219f8a1a55",
        likesCount: 30,
        commentsCount: 10,
        tags: ["system-design", "career", "architecture"],
        createdAt: new Date("2025-01-15")
      }
    ]);

    console.log("🌱 Auto-seed completed successfully");
  } catch (err) {
    console.error("❌ Auto-seed error:", err);
  }
};
