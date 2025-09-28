import { useState, useEffect } from "react";

export default function ProductCard({ product }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const fav = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(fav);
  }, []);

  const toggleFavorite = () => {
    let fav = [...favorites];
    if (fav.find((p) => p.id === product.id)) {
      fav = fav.filter((p) => p.id !== product.id);
    } else {
      fav.push(product);
    }
    setFavorites(fav);
    localStorage.setItem("favorites", JSON.stringify(fav));
  };

  const isFav = favorites.find((p) => p.id === product.id);

  return (
    <div style={{ border: "1px solid gray", padding: 10, margin: 10 }}>
      <img src={product.image} width={100} />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <button onClick={toggleFavorite}>
        {isFav ? "★ Favorite" : "☆ Add Favorite"}
      </button>
    </div>
  );
}
