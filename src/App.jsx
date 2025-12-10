import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
// Pastikan file ProductDetail dan NotFound dibuat atau di-comment jika belum ada
// import ProductDetail from './pages/ProductDetail'; 
// import NotFound from './pages/NotFound';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout wrapper untuk semua halaman */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          {/* <Route path="products/:id" element={<ProductDetail />} /> */}
          <Route path="contact" element={<Contact />} />
          {/* <Route path="*" element={<NotFound />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;