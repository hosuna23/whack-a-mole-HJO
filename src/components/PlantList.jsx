import { useContext } from "react";
import PlantContext from "./PlantContext";

export default function PlantList() {
  const { plantArr, handleAddToCart } = useContext(PlantContext);

  return (
    <ul className="plantList">
      {plantArr.map((plant) => (
        <li key={plant.id} className="item">
          <h3 className="image">{plant.image}</h3>
          <h3 className="name">{plant.name}</h3>
          <button onClick={() => handleAddToCart(plant)}>Add to cart</button>
        </li>
      ))}
    </ul>
  );
}
