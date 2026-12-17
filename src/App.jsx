import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CaseStudy from "../src/components/CaseStudy/CategoryPage";
import CaseStudyDetail from "../src/components/CaseStudy/CaseStudyDetail";
import NotFound from "./pages/NotFound";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen relative overflow-hidden bg-[#01043A]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/biopm" element={<Home />} />
          <Route path="/case-study/:slug" element={<CaseStudy />} />
      <Route
          path="/case-study/:slug/:productSlug"
          element={<CaseStudyDetail />}
        />
    

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
        <ToastContainer />
    </BrowserRouter>
  );
}

export default App;