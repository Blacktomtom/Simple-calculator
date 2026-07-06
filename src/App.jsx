import { Route, Routes, BrowserRouter } from "react-router";
import Dark from "./pages/dark";
import Light from "./pages/light";
import Purple from "./pages/purple";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dark />} />
        <Route path="/light" element={<Light />} />
        <Route path="/purple" element={<Purple />} />
      </Routes>
    </BrowserRouter>
  );
}
