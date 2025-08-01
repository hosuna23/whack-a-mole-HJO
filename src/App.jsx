import PlantProvider from "./components/PlantProvider";
import PlantList from "./components/PlantList";
import Cart from "./components/Cart";

export default function App() {
  return (
    <PlantProvider>
      <PlantList />
      <Cart />
    </PlantProvider>
  );
}
