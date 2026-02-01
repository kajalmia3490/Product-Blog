import { useState, useEffect, useMemo } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import FilterSidebar from "./components/filter/FilterSidebar";
import ProductCard from "./components/products/ProductCard";
import Contact from "./components/contact/Contact";
import About from "./components/about/About";
import productsData from "../data/products.json";
import "./App.css";
import Home from "./components/home/Home";
import Blog from "./components/blog/Blog";
import ScrollToTop from "./components/scrollTop/ScrollToTop";

function App() {
  const [filteredProducts, setFilteredProducts] = useState(productsData);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Unique categories (memoized)
  const uniqueCategories = useMemo(
    () => [...new Set(productsData.map((p) => p.category))],
    []
  );

  // Filter logic
  useEffect(() => {
    if (selectedCategories.length === 0) {
      setFilteredProducts(productsData);
    } else {
      const filtered = productsData.filter((product) =>
        selectedCategories.includes(product.category)
      );
      setFilteredProducts(filtered);
    }
  }, [selectedCategories]);

  // reload function
  const homeReload = () => {
    window.location.reload();
    window.location.pathname = "/";
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar homeReload={homeReload} />
      <Routes>
        <Route path="/" element={<Home homeReload={homeReload} />} />
        <Route path="/blog" element={<Blog />} />
        <Route
          path="/products"
          element={
            <div className="products-page">
              <FilterSidebar
                categories={uniqueCategories}
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
              />
              <div className="product-list">
                {filteredProducts.map((product, ind) => (
                  <ProductCard key={ind} product={product} />
                ))}
              </div>
            </div>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="*"
          element={
            <div className="not-found">
              <h4>404 - Page Not Found</h4>
            </div>
          }
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
