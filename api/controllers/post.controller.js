import prisma from "../lib/prisma.js";
import jwt from "jsonwebtoken";

export const getPosts = async (req, res) => {
  const query = req.query;

  try {
    const posts = await prisma.post.findMany({
      where: {
        city: query.city || undefined,
        type: query.type || undefined,
        property: query.property || undefined,
        bedroom: parseInt(query.bedroom) || undefined,
        price: {
          gte: parseInt(query.minPrice) || 0,
          lte: parseInt(query.maxPrice) || 10000000,
        },
      },
    });

    let savedPostIds = [];

    // Login ဝင်ထားသူရဲ့ Saved Posts တွေကို စစ်မယ်။
    const token = req.cookies?.token;

    if (token) {
      try {
        const payload = jwt.verify(token, process.env.JWT_SECRET_KEY);

        const savedPosts = await prisma.savedPost.findMany({
          where: {
            userId: payload.id,
          },
          select: {
            postId: true,
          },
        });

        savedPostIds = savedPosts.map((item) => item.postId);
      } catch (err) {
        console.log("Token verification failed:", err.message);
      }
    }

    const postsWithSavedStatus = posts.map((post) => ({
      ...post,
      isSaved: savedPostIds.includes(post.id),
    }));

    res.status(200).json(postsWithSavedStatus);
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Failed to get posts" });
  }
};

export const getPost = async (req, res) => {
  const id = req.params.id;

  try {
    const post = await prisma.post.findUnique({
      where: { id },
      include: {
        postDetail: true,
        user: {
          select: {
            username: true,
            avatar: true,
          },
        },
      },
    });

    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    const token = req.cookies?.token;
    let isSaved = false;

    if (token) {
      try {
        const payload = jwt.verify(token, process.env.JWT_SECRET_KEY);

        const saved = await prisma.savedPost.findUnique({
          where: {
            userId_postId: {
              userId: payload.id,
              postId: id,
            },
          },
        });

        isSaved = !!saved;
      } catch (err) {
        console.log("Token verification failed:", err.message);
      }
    }

    return res.status(200).json({
      ...post,
      isSaved,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ msg: "Failed to get post" });
  }
};

export const addPost = async (req, res) => {
  const body = req.body;
  const tokenUserId = req.userId;

  try {
    const newPost = await prisma.post.create({
      data: {
        ...body.postData,
        user: {
          connect: {
            id: tokenUserId,
          },
        },
        postDetail: {
          create: body.postDetail,
        },
      },
    });

    console.log("Prisma Created Latitude:", newPost.latitude);
    console.log("Prisma Created Longitude:", newPost.longitude);
    res.status(200).json(newPost);
  } catch (err) {
    console.error("ADD POST ERROR:", err);

    res.status(500).json({
      msg: err.message,
    });
  }
};

export const updatePost = async (req, res) => {
  try {
    res.status(200).json();
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Failed to update post" });
  }
};

export const deletePost = async (req, res) => {
  const id = req.params.id;
  const tokenUserId = req.userId;

  try {
    const post = await prisma.post.findUnique({
      where: { id },
    });

    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    // Check post ownership
    if (post.userId !== tokenUserId) {
      return res.status(403).json({ msg: "Not Authorized" });
    }

    // Delete related data first
    await prisma.postDetail.deleteMany({
      where: { postId: id },
    });

    await prisma.savedPost.deleteMany({
      where: { postId: id },
    });

    // Delete the post
    await prisma.post.delete({
      where: { id },
    });

    return res.status(200).json({ msg: "Post Deleted" });
  } catch (err) {
    console.error("DELETE POST ERROR:", err);

    return res.status(500).json({
      msg: "Failed to delete post",
      error: err.message,
    });
  }
};
