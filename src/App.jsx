import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Home from "./page/Home";
import LogIn from "./page/LogIn";
import Register from "./page/Register";
import Reset from "./page/Reset";
const App = () => {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/login" element={<LogIn />} />
          <Route path="/" element={<Home />} />
          <Route path="/reset" element={<Reset />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
