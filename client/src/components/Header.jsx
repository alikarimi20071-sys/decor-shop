import React from 'react';
import { useCart } from '../CartContext.jsx';

export default function Header() {
  const { count, setOpen } = useCart();
  return (
    <header className="sticky top-0 z-20 bg-clay/90 backdrop-blur border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-semibold tracking-tight">Clay &amp; Cloud</a>
        <button onClick={() => setOpen(true)} className="relative rounded-full bg-ink text-white px-4 py-2 text-sm">
          Cart
          {count > 0 && (
            <span className="ml-2 inline-flex items-center justify-center min-w-[1.25rem] h-5 rounded-full bg-blush text-ink text-xs px-1">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
