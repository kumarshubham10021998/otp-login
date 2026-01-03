import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function Home({ onSelect }) {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const fetchRestaurants = async () => {
    try {
      const response = await fetch(
        "https://staging.fastor.ai/v1/m/restaurant?city_id=118"
      );
      const result = await response.json();

      if (result.status === "Success") {
        setRestaurants(result.data.results);
      }
    } catch (err) {
      console.error("Failed to fetch restaurants");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <p>Loading restaurants...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h3 className="title">Popular Restaurants</h3>

      {restaurants.map((item) => (
        <ProductCard
          key={item.restaurant_id}
          item={item}
          onClick={() => onSelect(item)}
        />
      ))}
    </div>
  );
}
