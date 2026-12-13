import "./App.css";
import "./css/Navbar.css";
import { Navbar } from "./components/Navbar";
import { Fooldal } from "./components/FooldalComponents/Fooldal";
import { Orokbefogadas } from "./components/OrokbefogadasComponents/Orokbefogadas";
import { AllatAdatlapja } from "./components/AllatComponents/AllatAdatlapja";
import { Kapcsolat } from "./components/Kapcsolat";
import { Routes, Route } from "react-router";

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Fooldal />} />
        <Route path="/orokbefogadas" element={<Orokbefogadas />} />
        <Route path="/allatok/:id" element={<AllatAdatlapja />} />
        <Route path="/allatok/:id" element={<AllatAdatlapja />} />
        <Route path="/kapcsolat" element={<Kapcsolat />} />
      </Routes>
    </div>
  );
}

export default App;
