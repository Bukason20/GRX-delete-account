import { BrowserRouter, Routes, Route } from "react-router-dom";
import DeleteAccount from "./pages/DeleteAccount";
import Success from "./pages/Success";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#FFF8FB]">
        <Routes>
          <Route path="/" element={<DeleteAccount />} />
          <Route path="/success" element={<Success />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
