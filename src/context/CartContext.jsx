import { createContext, useContext, useState, useMemo } from "react";
import { initialProducts } from "../data/product";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])

  const products = initialProducts;

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === product.id); // fixed
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };
  const removeFromCart = (productId, removeAll = false) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.id === productId);

      // Agar product cart me nahi hai, kuch na karo
      if (!existingItem) return prevCart;

      // Agar removeAll true hai ya quantity 1 hai → puri item remove karo
      if (removeAll || existingItem.quantity === 1) {
        return prevCart.filter(item => item.id !== productId);
      } else {
        // Nahi to quantity -1 karo
        return prevCart.map(item =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
    });
  };

  const clearCart = () => {
    setCart([])
  }
  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart])

  console.log("my card", cart);

  return (
    <CartContext.Provider value={{ products, cart, addToCart, removeFromCart, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
