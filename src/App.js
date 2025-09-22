import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import NormalNewsPage from "./components/NormalNewsPage";
import SearchNewsPage from "./components/SearchNewsPage";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <Routes>
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/normal-news" element={<NormalNewsPage />} />
        <Route path="/search-news" element={<SearchNewsPage />} />
        <Route path="/" element={<NormalNewsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
