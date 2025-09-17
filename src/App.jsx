import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Home from "./page/Home";
import LogIn from "./page/LogIn";
import PrivateRoutes from "./page/PrivateRoutes";
import Register from "./page/Register";
import Reset from "./page/Reset";
const App = () => {
  return (
    <Router>
      <div>
        <Routes>
          <Route element={<PrivateRoutes />}>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} exact />
          </Route>

          <Route path="/login" element={<LogIn />} />
          <Route path="/reset" element={<Reset />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
