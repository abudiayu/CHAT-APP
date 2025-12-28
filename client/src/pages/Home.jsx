import React, { useContext, useEffect, useState } from "react";
import { AppState } from "../App";
import { useNavigate } from "react-router-dom";
import axios from "../axiosConfig";
import "./home.css";

function Home() {
  const { user } = useContext(AppState);
  const [questions, setQuestions] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("/questions/all-question", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setQuestions(res.data.questions))
      .catch(console.error);
  }, [token]);

  return (
      <div className="chat-layout">
      {/* ===== SIDEBAR ===== */}
        <aside className="chat-sidebar">
          <div className="chat-header">
            <div className="app-logo">
              <img src="../../public/favicon.png" alt="Logo" />
            </div>
            <div className="user-name">Hi, 👋 {user?.username}</div>
          </div>

          <div className="sidebar-title">
            <span>Questions</span>
            <button 
              onClick={() => 
              navigate("/ask")}
              
              >Ask Question</button>
          </div>

          <div className="chat-thread-list"> // after this part u add real data on it  don forget....
            {/* Example static questions */}
            <div className="chat-thread">
              <strong className="thread-title">What is React?</strong> 
              <small className="thread-user">by Alice</small>
            </div>
            <div className="chat-thread">
              <strong className="thread-title">How to use useState?</strong>
              <small className="thread-user">by Bob</small>
            </div>
            <div className="chat-thread">
              <strong className="thread-title">What is JSX?</strong>
              <small className="thread-user">by Charlie</small>
            </div>
          </div>
        </aside>

      </div>


  );
}

export default Home;
