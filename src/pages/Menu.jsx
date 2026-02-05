import { useState, useEffect } from "react";
import styles from "./Menu.module.css";
import Cart from "../components/Cart";
import fallbackMenu from "../data/menu.json";

export default function Menu() {
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    fetch("https://jsonhosting.com/api/json/b98ef643/raw")
      .then((res) => res.text())
      .then((text) => {
        // The API sometimes returns malformed or double-encoded JSON.
        // Try several strategies to recover a JS object.
        let data;
        try {
          data = JSON.parse(text);
        } catch (e1) {
          try {
            // Maybe the server returned a JSON string containing JSON
            const unescaped = JSON.parse(text);
            if (typeof unescaped === "string") data = JSON.parse(unescaped);
            else data = unescaped;
          } catch (e2) {
            try {
              // Handle concatenated objects like "...}\n{..."
              const sep = "}\n{";
              if (text.includes(sep)) {
                const parts = text.split(sep).map((p, i, arr) => {
                  if (i < arr.length - 1) return p + "}";
                  return "{" + p;
                });
                // attempt to parse each part and merge
                const objs = parts.map((p) => JSON.parse(p));
                data = Object.assign({}, ...objs);
              } else {
                throw new Error("Unparseable JSON");
              }
            } catch (e3) {
              console.error("Failed to parse API response", e1, e2, e3);
              throw e3;
            }
          }
        }

        // Flatten menu categories safely
        const allFoods = [];
        let idCounter = 1;
        if (data && typeof data === "object") {
          Object.keys(data).forEach((category) => {
            const items = data[category];
            if (Array.isArray(items)) {
              items.forEach((item) => {
                allFoods.push({ ...item, category, id: idCounter++ });
              });
            }
          });
        }

        setFoods(allFoods);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        // fallback to bundled menu
        try {
          const allFoods = [];
          let idCounter = 1;
          Object.keys(fallbackMenu).forEach((category) => {
            const items = fallbackMenu[category];
            if (Array.isArray(items)) {
              items.forEach((item) => {
                allFoods.push({ ...item, category, id: idCounter++ });
              });
            }
          });
          setFoods(allFoods);
        } catch (e) {
          console.error("Failed to load fallback menu", e);
        }
      });
  }, []);

  // Optionally load persisted cart
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("cart") || "null");
      if (Array.isArray(stored)) setCart(stored);
    } catch (e) {
      // ignore
    }
  }, []);

  const handleAdd = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const addToCart = (food) => {
    const quantity = quantities[food.id] || 0;
    if (!quantity) return;

    const existing = cart.find((item) => item.id === food.id);
    const newCart = existing
      ? cart.map((item) => (item.id === food.id ? { ...item, quantity: item.quantity + quantity } : item))
      : [...cart, { ...food, quantity }];

    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    setQuantities((prev) => ({ ...prev, [food.id]: 0 }));
  };

  return (
    <div className={styles.container}>
      <h2>Somali Menu</h2>

      {foods.length === 0 ? (
        <p>Loading menu...</p>
      ) : (
        <div className={styles.grid}>
          {foods.map((food) => (
            <div key={food.id} className={styles.card}>
              <img src={food.img || "https://via.placeholder.com/150"} alt={food.name} className={styles.image} />
              <h3>{food.name}</h3>
              <p>{food.price} kr</p>
              <p className={styles.category}>{food.category}</p>
              <div className={styles.controls}>
                <button className={styles.plusBtn} onClick={() => handleAdd(food.id)}>+</button>
                <span>{quantities[food.id] || 0}</span>
                <button className={styles.addBtn} onClick={() => addToCart(food)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Cart cart={cart} setCart={setCart} />
    </div>
  );
}
