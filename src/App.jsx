import React from "react";
import { Routes, Route } from "react-router-dom";
import Index from "./Index";
import Home from "./Home";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/recipes" element={<Home />} />
    </Routes>
  );
};

export default App;
