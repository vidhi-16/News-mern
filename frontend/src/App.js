import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import NewsPage from "./components/NewsPage";
import "./App.css";

function App() {
  const [showSignup, setShowSignup] = useState(false);

  // check if token exists
  const token = localStorage.getItem("token");

  if (token) {
    return <NewsPage />;
  }

  return (
    <div style={{ padding: "25px" }}>
      <h1>The News Deck</h1>

      {showSignup ? <Signup /> : <Login />}

      <br />

      <button onClick={() => setShowSignup(!showSignup)}>
        {showSignup ? "Go to Login" : "Go to Signup"}
      </button>
    </div>
  );
}

export default App;