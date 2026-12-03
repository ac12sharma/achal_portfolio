import { Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import CaseStudy from "./pages/CaseStudy";
import NotFound from "./pages/NotFound";

const App = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/projects/:slug" element={<CaseStudy />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default App;
