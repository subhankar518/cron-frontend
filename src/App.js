import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ImportHistory from "./pages/ImportHistory";
import ImportDetails from "./pages/ImportDetails";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="bg-white shadow px-6 py-4">
        <Link to="/" className="font-bold text-lg">
          Job Import Admin
        </Link>
      </nav>

      <div className="p-6">
        <Routes>
          <Route path="/" element={<ImportHistory />} />
          <Route path="/imports/:id" element={<ImportDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
