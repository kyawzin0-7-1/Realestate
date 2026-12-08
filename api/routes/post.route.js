import express from "express";

const router = express.Router();

router.get("/test", (req, res) => {
  console.log("router work!");
});

export default router;
