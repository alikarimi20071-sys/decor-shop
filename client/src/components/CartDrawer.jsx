import React, { useState } from 'react';
import { useCart } from '../CartContext.jsx';
import CheckoutForm from './CheckoutForm.jsx';

export default function CartDrawer() {
  const { items, setQty, total, open, setOpen } = useCart();
  const [checkout, setCheckout] = useState(false);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-30 flex justify-end">
      <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
      <aside className="relative w-full max-w-md bg-white h-full flex flex-col shadow-xl">
        <div className="p-4 border-b flex items-center justify-between">
          <h2 className="font-semibold">{checkout ? 'Checkout' : 'Your cart'}</h2>
          <button onClick={() => { setOpen(false); setCheckout(false); }} className="text-2xl leading-none">&times;</button>
        </div>

        {checkout ? (
          <CheckoutForm onBack={() => setCheckout(false)} />
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto divide-y">
              {items.length === 0 && <li className="p-6 text-stone-500">Your cart is empty.</li>}
              {items.map((i) => (
                <li key={i.id} className="p-4 flex gap-3">
                  <img src={i.image} alt="" className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{i.name}</p>
                    <p className="text-sm text-stone-500">${i.price}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <button onClick={() => setQty(i.id, i.qty - 1)} className="w-6 h-6 rounded border">-</button>
                      <span className="text-sm w-5 text-center">{i.qty}</span>
                      <button onClick={() => setQty(i.id, i.qty + 1)} className="w-6 h-6 rounded border">+</button>
                    </div>
                  </div>
                  <span className="text-sm font-medium">${i.price * i.qty}</span>
                </li>
              ))}
            </ul>
            <div className="p-4 border-t">
              <div className="flex justify-between font-semibold mb-3"><span>Total</span><span>${total}</span></div>
              <button
                disabled={items.length === 0}
                onClick={() => setCheckout(true)}
                className="w-full rounded-full bg-ink text-white py-3 disabled:opacity-40"
              >
                Continue to checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
