import fs from "fs";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import userroutes from "./routes/auth.js";
import videoroutes from "./routes/video.js";
import likeroutes from "./routes/like.js";
import watchlaterroutes from "./routes/watchlater.js";
import historyrroutes from "./routes/history.js";
import commentroutes from "./routes/comment.js";

dotenv.config({ path: new URL("./.env", import.meta.url) });
console.log("DB_URL loaded:", !!process.env.DB_URL);
console.log("DB_URL length:", process.env.DB_URL?.length || 0);
const app = express();

app.use(cors());
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadsPath = path.join(__dirname, "uploads");
app.use(
  "/uploads",
  express.static(uploadsPath, {
    setHeaders: (res, filePath) => {
      if (filePath.toLowerCase().endsWith(".mp4")) {
        res.setHeader("Content-Type", "video/mp4");
        res.setHeader("Content-Disposition", "inline");
      }
    },
  })
);


app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));



app.get("/", (req, res) => {
    res.send("YouTube backend is working");
});

app.use(bodyParser.json());

app.use("/user", userroutes);
app.use("/video", videoroutes);
app.use("/like", likeroutes);
app.use("/watch", watchlaterroutes);
app.use("/history", historyrroutes);
app.use("/comment", commentroutes);

const PORT = process.env.PORT || 5000;
const DBURL = process.env.DB_URL;

// Connect MongoDB first, then start Express
const startServer = async () => {
    try {
        if (!DBURL) {
            throw new Error("DB_URL is missing in .env file");
        }

        await mongoose.connect(DBURL);

        console.log("MongoDB Atlas connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

startServer();
