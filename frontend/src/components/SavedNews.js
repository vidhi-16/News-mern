import React, { useEffect, useState } from "react";
import axios from "axios";

function SavedNews({ goBack }) {
  const [savedArticles, setSavedArticles] = useState([]);
  const userId = localStorage.getItem("userId");

  const fetchSavedArticles = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/articles/${userId}`);
      setSavedArticles(res.data);
    } catch (err) {
      console.error("Error fetching saved articles:", err);
    }
  };

  const deleteArticle = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/articles/${id}`);
      fetchSavedArticles();
    } catch (err) {
      console.error("Error deleting article:", err);
    }
  };

  useEffect(() => {
    fetchSavedArticles();
  }, []);

  return (
    <div className="container">
      <h1>Saved Stories</h1>

      <button className="button" onClick={goBack}>
        Back to News
      </button>

      {savedArticles.length === 0 ? (
        <p>No saved articles yet.</p>
      ) : (
        savedArticles.map((article, index) => (
          <div className="article-card" key={index}>
            {article.urlToImage && (
              <img src={article.urlToImage} alt="news" />
            )}

            <h3>{article.title || "No title available"}</h3>

            <p>{article.description || "No description available."}</p>

            {article.url && (
              <a href={article.url} target="_blank" rel="noreferrer">
                Read More
              </a>
            )}

            <br /><br />

            <button className="button" onClick={() => deleteArticle(article._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default SavedNews;