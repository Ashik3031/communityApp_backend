import mongoose from "mongoose";
import Event from "./src/models/Event.js";
import Notice from "./src/models/Notice.js";

mongoose.connect("mongodb://127.0.0.1:27017/community");

await Event.create([
  { title: "Hackathon Meetup", date: "2025-01-12" },
  { title: "Carnival Night", date: "2025-01-15" }
]);

await Notice.create([
  { title: "Holiday Notice", description: "College will remain closed tomorrow." },
  { title: "Exam Update", description: "Internal exams start from next week." }
]);

console.log("Seeded!");
process.exit();
 