import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './component/Navbar';
import './App.css';
import ImageSlider from "./component/ImageSlider";
import Categories from './component/category';
import ContactPage from './component/contact';
import ProductPage from "./component/ProductPage";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Home Route */}
        <Route 
          path="/" 
          element={
            <>
              <ImageSlider />
              <br />
              <Categories />
            </>
          } 
        />

        {/* Contact Route */}
        <Route path="/contact" element={<ContactPage />} />

        {/* ✅ Product Page Route */}
        <Route path="/products/:categoryId" element={<ProductPage />} />
      </Routes>
    </Router>
  );
}

export default App;


