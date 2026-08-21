import { Route, Routes } from "react-router";
import "./App.css";
import Home from "./pages/Home";
import Variables from "./pages/Variables";

function App() {
  return (
    <main className="">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/variables" element={<Variables />} />
        <Route path="/variables/:variableId" element={""} />
      </Routes>
    </main>
  );
}

export default App;
