
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./assets/pages/Index";
import Blog from "./assets/pages/Blog";
import BlogPost from "./assets/pages/BlogPost";
import About from "./assets/pages/About";
import NotFound from "./assets/pages/NotFound";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:id" element={<BlogPost />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

export default App;