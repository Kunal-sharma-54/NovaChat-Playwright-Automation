const express = require("express");
require("dotenv").config();
const cors = require("cors");
const app = express();
const data = require("./data/data");
const connectDb = require("./config/db");
const userRoutes = require("./Routes/userRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddelware");
const chatRoutes = require("./Routes/chatRoutes");
const messageRoutes = require("./Routes/messageRoutes");
const { Socket } = require("socket.io");
const path = require("path");

app.use(cors());
connectDb();
app.use(express.json());

const PORT = process.env.PORT || 5000;

//api for show all data


app.use("/api/user", userRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/message", messageRoutes);

//-------------------------------------------------------
const __dirname1 = path.resolve();


if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname1, "../frontend/dist")));

  app.use((req, res) => {
    res.sendFile(path.join(__dirname1, "../frontend/dist", "index.html"));
  });
}



//middelware
app.use(notFound);
app.use(errorHandler);

const server = app.listen(PORT, () => {
  console.log(`App is listening on ${PORT}`);
});

const io = require("socket.io")(server, {
  pingTimeout: 60000,
  cors: {
    origin: "https://novachat-rcdn.onrender.com",
  },
});

io.on("connection", (socket) => {
  console.log("connected to socket.io");
  socket.on("setup", (userData) => {
    socket.join(userData._id);
    socket.emit("connected");
  });

  socket.on("join chat", (room) => {
    socket.join(room);
    console.log("user joined room", room);
  });

  socket.on("typing", (room) => {
    socket.in(room).emit("typing");
  });
  socket.on("stop typing", (room) => {
    socket.in(room).emit("stop typing");
  });

  socket.on("new message", (newMessageRecived) => {
    var chat = newMessageRecived.chat;

    if (!chat.users) {
      return console.log("chat users not defined");
    }
    chat.users.forEach((user) => {
      if (user._id == newMessageRecived.sender._id) return;

      socket.in(user._id).emit("message recived", newMessageRecived);
    });
  });
});
