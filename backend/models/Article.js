const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
  title: String,
  description: String,
  url: String,
  urlToImage: String,
  userId: String
});
articleSchema.index({ url: 1, userId: 1 }, { unique: true });
module.exports = mongoose.model("Article", articleSchema);