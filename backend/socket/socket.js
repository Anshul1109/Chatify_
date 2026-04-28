import http from "http";

import express from "express";

import { Server } from "socket.io"; // ye socket io ka server he
import { setUncaughtExceptionCaptureCallback } from "process";
// , ye ek class constructor he
// , ye obj return karega , jisme multiple methods hongi ,
// its main work is to handle real time communication , like it is used to connect frontend with socket io , data/receive data

let app = express();

const server = http.createServer(app); // yaha server create ho rha he and server pe koii req aaye toh usko app ko bhje do
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
}); // ek obj create ho rha he

const userSocketMap = {}; // ye obj he jisme key value pair me apn userid and socket id ko rakhte he

export const getReceiverSocketId = (receiverId) => {
  // ye ek function he jo receier ki id lega and uski socket id return kar dega , ye socket id use hogi msg send karne ke liye
  return userSocketMap[receiverId]; // userSocketMap me jao and receiverId wali ki ki value do (socket Id )
};

io.on("connection", (socket) => {
  // jese hii frontend se user login hoga , ye event listner method trigger ho jayega ,
  // and ek obj return karega (socket) jisme user ki info hogi , like user ki id
  // console.log(`socket id is ${socket.id}`);
  // io.emit("hello", "hello Anshul"); // jese hii user connect hua saare users ko ye msg send ho jayega

  const userId = socket.handshake.query.userId;
  if (userId) {
    // console.log(userId, socket.id);
    userSocketMap[userId] = socket.id; // userSocketMap obj me userid aa rhi usko daal do and socket id bhii daal do uske saame hii
  }

  io.emit("getOnlineUsers", Object.keys(userSocketMap)); // jin jin users ki userid abhii obj me he woh online honge isliye apn unko send kr rhe he , isko apn state bna ke uske ander rakh denge

  socket.on("disconnect", () => {
    delete userSocketMap[userId];
    io.emit("getOfflineUsers", Object.keys(userSocketMap)); // yaha apn me offline likha he video me online hii  likha he
  });
});

// io.emit("hello", "hello Anshul");  // msg kabhii show hi nahi hoga because ye user connect hone se phele hii chl jayega

export { app, server, io };

// imp point
// io jo he woh saaare users ko msg bhej deta he whereas socket specific users ko msg send karta he
