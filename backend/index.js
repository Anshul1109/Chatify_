import dns from "node:dns/promises";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
// compulsory to add these 2 lines for DB connection

import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js"; //.js jarur lga lene ka warna error aa jayega
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./routes/user.route.js";
import messageRouter from "./routes/message.routes.js";
import { app, server } from "./socket/socket.js";

dotenv.config();

const port = process.env.PORT || 5000;

// const app = express();  // ham ab

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/message", messageRouter); // send msg

server.listen(port, () => {
  // is line ke karan hame , import nahi karna padha http ko server create karne ke liye

  // const http = require("http");
  // const server = http.createServer(app); // 👈 HTTP creates server
  // server.listen(5000);

  // yaha .listen bhale hii express ka method he lekin internally se http protocol ka use kr ke hii server create karega
  connectDb();
  console.log("Server is started");
});
