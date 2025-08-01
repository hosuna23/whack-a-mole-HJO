import { useState } from "react";
import PlantContext from "./PlantContext";
import PLANTS from "../data"; 

export default function PlantProvider({ children }) {
  const [cart, setCart] = useState([]);
  const plantArr = PLANTS;

  const handleAddToCart = (plant) => {
    const existingItem = cart.find((item) => item.id === plant.id);
    if (existingItem) {
      const updatedCart = cart.map((item) =>
        item.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...plant, quantity: 1 }]);
    }
  };

  const increment = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrement = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0);
    setCart(updatedCart);
  };

  return (
    <PlantContext.Provider
      value={{ cart, setCart, plantArr, handleAddToCart, increment, decrement }}
    >
      {children}
    </PlantContext.Provider>
  );
}
