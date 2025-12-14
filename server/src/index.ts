import dotenv from "dotenv";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import { authRouter } from "./routers/auth-router";
import express, { Application } from "express";

dotenv.config();

const PORT = process.env.SERVERPORT || 5000;
const DB_PORT = process.env.DB_URL || "";

const app: Application = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors());
app.use("/api", authRouter);

const startServer = async () => {
  try {
    await mongoose.connect(DB_PORT);
    app.listen(PORT, () => console.log(`server started on port ${PORT}`));
  } catch (error) {
    console.log("Ошибка при запуске", error);
  }
};

startServer();
