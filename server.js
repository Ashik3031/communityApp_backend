import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./src/config/db.js";

import authRoutes from "./src/routes/authRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import dashboardRoutes from "./src/routes/dashboardRoutes.js";
import postRoutes from "./src/routes/postRoutes.js";
import homeRoutes from "./src/routes/homeRoutes.js";
import communityRoutes from "./src/routes/communityRoutes.js";
import chatRoutes from "./src/routes/chatRoutes.js";


import { autoSeed } from "./src/utils/autoSeed.js";

dotenv.config();
connectDB().then(() => {
  console.log("DB Connected");

  // Run AUTO SEED
  autoSeed();
});

const app = express();

app.use(cors());
app.use(express.json());



app.use("/api/home", homeRoutes);


app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/dashboard", dashboardRoutes); 
app.use("/api/posts", postRoutes);

app.use("/api/community", communityRoutes);

app.use("/api/chat", chatRoutes);



app.listen(5000, () => console.log("Server running on 5000"));
