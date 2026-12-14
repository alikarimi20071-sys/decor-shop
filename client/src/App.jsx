import React, { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('all');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/products?category=' + category)
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => setError('Could not load products.'));
  }, [category]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <main id="shop" className="max-w-6xl mx-auto px-4 py-12 w-full flex-1">
        <ProductGrid products={products} category={category} onCategory={setCategory} error={error} />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
