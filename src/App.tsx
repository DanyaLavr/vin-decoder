import { Link, Route, Routes } from "react-router";
import "./App.css";
import Home from "./pages/Home";
import Variables from "./pages/Variables";

function App() {
  return (
    <>
      <header className="container--custom rounded-3xl bg-white p-2 mt-5 shadow-sm ring-1 ring-slate-200 flex justify-around sm:p-4">
        <Link to="/">Home</Link>
        <Link to="/variables">Variables</Link>
      </header>
      <main className="min-h-screen pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/variables" element={<Variables />} />
          <Route path="/variables/:variableId" element={""} />
        </Routes>
      </main>
    </>
  );
}

export default App;
