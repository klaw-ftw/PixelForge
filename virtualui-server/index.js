import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./configs/connectDB.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.route.js";
import cors from "cors"
dotenv.config();

const app = express();
app.use(cors({
    origin : "http://localhost:5173",
    credentials : true
}
))

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
    res.json("Hello from Server");
});

app.use("/api/auth", authRouter);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server Started on port ${PORT}`);
    connectDB();
});