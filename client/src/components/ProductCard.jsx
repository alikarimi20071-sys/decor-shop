import React from 'react';
import { useCart } from '../CartContext.jsx';

export default function ProductCard({ product }) {
  const { add } = useCart();
  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      <img src={product.image} alt={product.name} loading="lazy" className="aspect-square object-cover w-full" />
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-medium">{product.name}</h3>
        <p className="text-sm text-stone-500 mt-1 flex-1">{product.desc}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-semibold">${product.price}</span>
          <button onClick={() => add(product)} className="rounded-full bg-blush hover:bg-pink-300 px-4 py-1.5 text-sm">
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}
