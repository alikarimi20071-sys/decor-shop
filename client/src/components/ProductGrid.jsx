import React from 'react';
import ProductCard from './ProductCard.jsx';

const CATS = [['all', 'All'], ['trays', 'Trays'], ['candles', 'Candle holders'], ['ashtrays', 'Ashtrays']];

export default function ProductGrid({ products, category, onCategory, error }) {
  return (
    <>
      <div className="flex flex-wrap gap-2 mb-8">
        {CATS.map(([key, label]) => (
          <button
            key={key}
            onClick={() => onCategory(key)}
            className={'rounded-full px-4 py-1.5 text-sm border ' +
              (category === key ? 'bg-ink text-white border-ink' : 'bg-white border-stone-300 hover:border-ink')}
          >
            {label}
          </button>
        ))}
      </div>
      {error && <p className="text-red-600">{error}</p>}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </>
  );
}
