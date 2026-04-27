import React, { useEffect, useState } from "react";
import axios from "axios";
import SavedNews from "./SavedNews";

function NewsPage() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");
  const [showSaved, setShowSaved] = useState(false);

  const userId = localStorage.getItem("userId");

  const fetchNews = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/news");
      setNews(res.data);

      const now = new Date();
      setLastUpdated(now.toLocaleDateString() + " " + now.toLocaleTimeString());
    } catch (err) {
      console.error("Error fetching news:", err);
    } finally {
      setLoading(false);
    }
  };

  const saveArticle = async (article) => {
  try {
    const res = await axios.post("http://localhost:5000/api/articles/save", {
      title: article.title,
      description: article.description,
      url: article.url,
      urlToImage: article.urlToImage,
      userId: userId,
    });

    alert(res.data.message); 
  } catch (err) {
    console.error(err);
    alert("Could not save article");
  }
};

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    window.location.reload();
  };

  useEffect(() => {
    fetchNews();
  }, []);

  if (showSaved) {
    return <SavedNews goBack={() => setShowSaved(false)} />;
  }

  return (
    <div className="container">
      <h1>The News Deck</h1>

      <div style={{ textAlign: "center", marginBottom: "15px" }}>
        <button className="button" onClick={fetchNews}>
          Refresh News
        </button>

        <button className="button" onClick={() => setShowSaved(true)}>
          View Saved News
        </button>

        <button className="button" onClick={logout}>
          Logout
        </button>
      </div>

      {loading && <p className="timestamp">Refreshing news...</p>}

      <p className="timestamp">
        Last updated: {lastUpdated || "Not updated yet"}
      </p>

      {news.map((article, index) => (
        <div className="article-card" key={index}>
          {article.urlToImage && (
            <img src={article.urlToImage} alt="news" />
          )}

          <h3>{article.title}</h3>

          <p>{article.description || "No description available."}</p>

          <button className="button" onClick={() => saveArticle(article)}>
            Save
          </button>

          <a
            href={article.url}
            target="_blank"
            rel="noreferrer"
            style={{ marginLeft: "10px" }}
          >
            Read More
          </a>
        </div>
      ))}
    </div>
  );
}

export default NewsPage;