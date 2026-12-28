import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./configs/connectDB.js";

dotenv.config();

const app = express();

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