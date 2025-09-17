import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './component/Navbar';
import './App.css';
import ImageSlider from "./component/ImageSlider";
import Categories from './component/category';
import ProductPage from "./component/ProductPage";
import AboutUs from "./Pages/AboutUs";
import Footer from "./Footer/Footer";
import Login from "./LoginPage/Login";
import Blogs from "./Pages/Blogs";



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
         <Route path="/blog" element={<Blogs />} />
       <Route path="/about" element={<AboutUs />} />
        <Route path="/login" element={<Login />} />
        
       

        {/* ✅ Product Page Route */}
        <Route path="/products/:categoryId" element={<ProductPage />} />
       
      </Routes>
      <Footer/>
      
    </Router>
   
  );
}

export default App;


