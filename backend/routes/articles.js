const express = require("express");
const router = express.Router();
const Article = require("../models/Article");


router.post("/save", async (req, res) => {
  try {
    const { title, description, url, urlToImage, userId } = req.body;

    // 🔍 Check if already saved
    const existingArticle = await Article.findOne({
      url: url,
      userId: userId,
    });

    if (existingArticle) {
      return res.json({ message: "Article already saved" });
    }

    const article = new Article({
      title,
      description,
      url,
      urlToImage,
      userId,
    });

    await article.save();

    res.json({ message: "Article saved successfully" });
  } catch (error) {
    console.log("Save error:", error.message);
    res.status(500).json({ message: "Failed to save article" });
  }
});

router.get("/:userId", async (req, res) => {
  try {
    const articles = await Article.find({ userId: req.params.userId });
    res.json(articles);
  } catch (error) {
    console.log("Fetch error:", error.message);
    res.status(500).json({ message: "Failed to fetch articles" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Article.findByIdAndDelete(req.params.id);
    res.json({ message: "Article deleted successfully" });
  } catch (error) {
    console.log("Delete error:", error.message);
    res.status(500).json({ message: "Failed to delete article" });
  }
});

module.exports = router;