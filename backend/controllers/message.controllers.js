import uploadOnCloudinary from "../config/cloudinary.js";
import Message from "../models/message.model.js";
import Conversation from "../models/conversation.model.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

export const sendMessage = async (req, res) => {
  try {
    let sender = req.userId; // ye auth middleware se aayega userId
    let { receiver } = req.params; // ye obj return karta he and yaha apn obj destructuring kr rhe ,,, ye jo frontend se url me daalenge woh he
    let { message } = req.body; // ye data apn frontend se dalenge

    let image;
    if (req.file) {
      image = await uploadOnCloudinary(req.file.path);
    }

    // Checking conversation is present or not
    let conversation = await Conversation.findOne({
      participants: { $all: [sender, receiver] },
    });

    let newMessage = await Message.create({
      sender,
      receiver,
      message,
      image,
    });

    // If agr phele se conversition he toh ushii me push kr do messages
    // If agr nhi he toh new create kr do
    if (conversation) {
      conversation.messages.push(newMessage._id);
      await conversation.save();
    } else {
      conversation = await Conversation.create({
        participants: [sender, receiver],
        messages: [newMessage._id],
      });
    }
    const receiverSocketId = getReceiverSocketId(receiver);

    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    return res.status(201).json(newMessage);
  } catch (error) {
    return res.status(500).json({ message: `send message error ${error}` });
  }
};

// upper bss ek message send kia he frontend ko yaha poora conversation send kara he
// we dont push msg directly in conversation because if we do it gets duplicate
export const getMessages = async (req, res) => {
  try {
    let sender = req.userId;
    let { receiver } = req.params; // ye obj return karta he and yaha apn obj destructuring kr rhe

    let conversation = await Conversation.findOne({
      participants: { $all: [sender, receiver] },
    }).populate("messages");

    if (!conversation) {
      return res.status(400).json({ message: "Conversation not found" });
    }

    return res.status(201).json(conversation?.messages);
  } catch (error) {
    return res.status(500).json({ message: `get message  error ${error}` });
  }
};
