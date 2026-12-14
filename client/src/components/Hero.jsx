import React from 'react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-pink-100 via-clay to-stone-200">
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Handmade pieces for small, beautiful moments</h1>
        <p className="mt-4 text-stone-600 max-w-xl mx-auto">
          Marbled trays, candle holders and quirky dishes, each one poured and finished by hand.
        </p>
        <a href="#shop" className="inline-block mt-8 rounded-full bg-ink text-white px-6 py-3 text-sm">Shop the collection</a>
      </div>
    </section>
  );
}
