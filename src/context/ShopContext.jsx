import React, { createContext, useContext, useState } from 'react';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState([
    { id: 1, name: "Gradient Graphic T-shirt", size: "Large", color: "White", price: 145, qty: 1, image: "/images/related-gradient-tee.png" },
    { id: 2, name: "Checkered Shirt", size: "Medium", color: "Red", price: 180, qty: 1, image: "/images/shirt-checkered.webp.png" },
    { id: 3, name: "Skinny Fit Jeans", size: "Large", color: "Blue", price: 240, qty: 1, image: "/images/jeans-skinny.webp.png" },
  ]);

  const [wishlist, setWishlist] = useState([
    { id: 1, name: "Vertical Striped Shirt", price: 212, rating: 5.0, image: "/images/style-casual.png" },
    { id: 2, name: "Courage Graphic T-shirt", price: 145, rating: 4.0, image: "/images/style-formal.png" },
    { id: 3, name: "Loose Fit Bermuda Shorts", price: 80, rating: 3.0, image: "/images/style-party.png" },
    { id: 4, name: "Faded Skinny Jeans", price: 210, rating: 4.5, image: "/images/style-gym.png" },
  ]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.size === product.size && item.color === product.color);
      if (existing) {
        return prev.map(item =>
          item.id === product.id && item.size === product.size && item.color === product.color
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

  const updateCartQty = (id, delta) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item));
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev.filter(item => item.id !== product.id);
      return [...prev, product];
    });
  };

  const isInWishlist = (id) => wishlist.some(item => item.id === id);

  return (
    <ShopContext.Provider value={{
      cart, addToCart, removeFromCart, updateCartQty,
      wishlist, toggleWishlist, isInWishlist
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);