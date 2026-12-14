import React, { createContext, useContext, useEffect, useState } from 'react';

const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; } catch (e) { return []; }
  });
  const [open, setOpen] = useState(false);

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(items)); }, [items]);

  const add = (p) => {
    setItems((cur) => {
      const f = cur.find((i) => i.id === p.id);
      return f ? cur.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
               : [...cur, { id: p.id, name: p.name, price: p.price, image: p.image, qty: 1 }];
    });
    setOpen(true);
  };
  const setQty = (id, qty) =>
    setItems((cur) => cur.map((i) => (i.id === id ? { ...i, qty } : i)).filter((i) => i.qty > 0));
  const clear = () => setItems([]);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.price, 0);

  return (
    <Ctx.Provider value={{ items, add, setQty, clear, count, total, open, setOpen }}>
      {children}
    </Ctx.Provider>
  );
}
