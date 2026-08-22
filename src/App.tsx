import { Link, Route, Routes } from "react-router";
import "./App.css";
import Home from "./pages/Home";
import Variables from "./pages/Variables";
import VariableWithId from "./pages/VariableWithId";

function App() {
  return (
    <>
      <header className="px-4">
        <div className="container--custom rounded-3xl bg-white p-2 mt-5 shadow-sm ring-1 ring-slate-200 flex justify-around sm:p-4">
          <Link to="/">Find</Link>
          <Link to="/variables">Variables</Link>
        </div>
      </header>
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/variables" element={<Variables />} />
          <Route path="/variables/:variableId" element={<VariableWithId />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
