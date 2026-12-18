import prisma from "../lib/prisma.js";

export const getChats = async (req, res) => {
  const tokenUserId = req.userId;

  try {
    const chats = await prisma.chat.findMany({
      where: {
        userIds: {
          has: tokenUserId,
        },
      },
    });

    const chatsWithReceiver = await Promise.all(
      chats.map(async (chat) => {
        const receiverId = chat.userIds.find((id) => id !== tokenUserId);

        const receiver = receiverId
          ? await prisma.user.findUnique({
              where: { id: receiverId },
              select: {
                id: true,
                username: true,
                avatar: true,
              },
            })
          : null;

        return {
          ...chat,
          receiver,
        };
      }),
    );

    return res.status(200).json(chatsWithReceiver);
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      msg: "Failed to get chats!",
    });
  }
};

export const getChat = async (req, res) => {
  const tokenUserId = req.userId;

  try {
    const chat = await prisma.chat.findFirst({
      where: {
        id: req.params.id,
        userIds: {
          has: tokenUserId,
        },
      },
      include: {
        messages: {
          orderBy: {
            created: "asc",
          },
        },
      },
    });

    if (!chat) {
      return res.status(404).json({
        msg: "Chat not found!",
      });
    }

    const updatedChat = await prisma.chat.update({
      where: {
        id: req.params.id,
      },
      data: {
        seenBy: [...new Set([...chat.seenBy, tokenUserId])],
      },
    });

    return res.status(200).json({
      ...chat,
      seenBy: updatedChat.seenBy,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      msg: "Failed to get chat!",
    });
  }
};

export const addChat = async (req, res) => {
  const tokenUserId = req.userId;
  const receiverId = req.body.receiverId;

  try {
    if (!receiverId || receiverId === tokenUserId) {
      return res.status(400).json({
        msg: "Invalid receiver!",
      });
    }

    const receiver = await prisma.user.findUnique({
      where: { id: receiverId },
      select: { id: true },
    });

    if (!receiver) {
      return res.status(404).json({
        msg: "User not found!",
      });
    }

    // ရှိပြီးသား Chat ကို အရင်ရှာမယ်။
    const existingChat = await prisma.chat.findFirst({
      where: {
        userIds: {
          hasEvery: [tokenUserId, receiverId],
        },
      },
    });

    if (existingChat) {
      return res.status(200).json(existingChat);
    }

    const newChat = await prisma.chat.create({
      data: {
        userIds: [tokenUserId, receiverId],
      },
    });

    return res.status(201).json(newChat);
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      msg: "Failed to add chat!",
    });
  }
};

export const readChat = async (req, res) => {
  const tokenUserId = req.userId;

  try {
    const chat = await prisma.chat.findFirst({
      where: {
        id: req.params.id,
        userIds: {
          has: tokenUserId,
        },
      },
    });

    if (!chat) {
      return res.status(404).json({
        msg: "Chat not found!",
      });
    }

    const updatedChat = await prisma.chat.update({
      where: {
        id: req.params.id,
      },
      data: {
        seenBy: [...new Set([...chat.seenBy, tokenUserId])],
      },
    });

    return res.status(200).json(updatedChat);
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      msg: "Failed to read chats!",
    });
  }
};
