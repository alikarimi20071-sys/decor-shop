import React, { useState } from 'react';
import { useCart } from '../CartContext.jsx';

export default function CheckoutForm({ onBack }) {
  const { items, total, clear } = useCart();
  const [f, setF] = useState({ name: '', phone: '', address: '' });
  const [state, setState] = useState({ busy: false, error: '', done: null });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, error: '', done: null });
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customer: f, items: items.map((i) => ({ id: i.id, qty: i.qty })) })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Order failed');
      clear();
      setState({ busy: false, error: '', done: data });
    } catch (err) {
      setState({ busy: false, error: err.message, done: null });
    }
  };

  if (state.done) {
    return (
      <div className="p-6 text-center">
        <p className="text-lg font-semibold">Thank you!</p>
        <p className="text-stone-600 mt-2">Order #{state.done.orderId} received. Total ${state.done.total}.</p>
      </div>
    );
  }

  const field = 'w-full rounded-lg border border-stone-300 px-3 py-2 text-sm';
  return (
    <form onSubmit={submit} className="flex-1 p-4 space-y-3 overflow-y-auto">
      <input required placeholder="Full name" value={f.name} onChange={set('name')} className={field} />
      <input required placeholder="Phone" value={f.phone} onChange={set('phone')} className={field} />
      <textarea required placeholder="Delivery address" rows="3" value={f.address} onChange={set('address')} className={field} />
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      <p className="font-semibold">Total: ${total}</p>
      <button disabled={state.busy} className="w-full rounded-full bg-ink text-white py-3 disabled:opacity-40">
        {state.busy ? 'Placing order...' : 'Place order'}
      </button>
      <button type="button" onClick={onBack} className="w-full text-sm text-stone-500">Back to cart</button>
    </form>
  );
}
