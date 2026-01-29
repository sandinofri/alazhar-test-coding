import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Login from "./pages/Login";
import DaftarUjian from "./pages/DaftarUjian";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/ujian/:idUser" element={<DaftarUjian />} />
      </Routes>
    </>
  );
}

export default App;
