import { useContext } from "react";
import PlantContext from "./PlantContext";

export default function Cart() {
  const { cart, increment, decrement } = useContext(PlantContext);

  return (
    <>
      <h2>Cart</h2>
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <span>
            {item.image} {item.name}
          </span>
          <button onClick={() => decrement(item.id)}>-</button>
          <span className="result">{item.quantity}</span>
          <button onClick={() => increment(item.id)}>+</button>
        </div>
      ))}
    </>
  );
}
