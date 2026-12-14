import React, { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addToCart = (food) => {
    setItems(current => {
      const found = current.find(item => item.id === food.id);
      if (found) return current.map(item =>
        item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      return [...current, { ...food, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => setItems(current =>
    current
      .map(item => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter(item => item.quantity > 0)
  );

  const clearCart = () => setItems([]);
  const value = useMemo(() => ({ items, addToCart, changeQuantity, clearCart }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}