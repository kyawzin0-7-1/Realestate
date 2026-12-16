import prisma from "../lib/prisma.js";

export const addMessage = async (req, res) => {
  const tokenUserId = req.userId;
  const chatId = req.params.chatId;
  const text = req.body.text;

  try {
    const chat = await prisma.chat.findFirst({
      where: {
        id: chatId,
        userIds: {
          has: tokenUserId,
        },
      },
    });

    if (!chat) {
      return res.status(404).json({ msg: "Chat not found!" });
    }

    const message = await prisma.message.create({
      data: {
        text,
        chatId,
        userId: tokenUserId,
      },
    });

    await prisma.chat.update({
      where: {
        id: chatId,
      },
      data: {
        seenBy: [tokenUserId],
        lastMessage: text,
      },
    });

    return res.status(200).json(message);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ msg: "Failed to add message!" });
  }
};
