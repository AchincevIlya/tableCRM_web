import { useState } from "react";
import { apiGet } from "../api/client";

export default function GoodsSearch({ token, cart, setCart }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

    const searchGoods = async () => {
    if (!query.trim()) return alert("Введите название товара");

    try {
        setLoading(true);

        let data = await apiGet("/nomenclature/", token, { search: query });

        if (!data.result || data.result.length === 0) {
        data = await apiGet("/nomenclature/", token, { q: query });
        }

        if (!data.result || data.result.length === 0) {
        data = await apiGet("/nomenclature/", token, { term: query });
        }

        console.log("GOODS:", data);

        setResults(data.result ?? []);
    } catch (err) {
        console.error(err);
        alert("Ошибка поиска товаров");
    } finally {
        setLoading(false);
    }
    };


  const addToCart = (good) => {
    const exists = cart.find((i) => i.id === good.id);

    if (exists) {
      setCart(
        cart.map((i) =>
          i.id === good.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      );
    } else {
      setCart([
        ...cart,
        {
          id: good.id,
          name: good.name,
          price: good.base_price ?? good.default_price ?? 0,
          unit: good.unit || 1,
          quantity: 1,
          discount: 0,
        },
      ]);
    }
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <h2>4. Поиск товаров</h2>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Название или штрихкод"
        style={{
          width: "100%",
          padding: 10,
          fontSize: 16,
          borderRadius: 8,
          border: "1px solid #ccc",
          marginBottom: 8,
        }}
      />

      <button
        onClick={searchGoods}
        disabled={loading}
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 8,
          border: "none",
          background: "#4f46e5",
          color: "#fff",
          fontSize: 16,
          marginBottom: 12,
        }}
      >
        {loading ? "Ищу..." : "Найти"}
      </button>

      {results.length > 0 && (
        <div
          style={{
            background: "#f3f4f6",
            padding: 10,
            borderRadius: 8,
            marginTop: 10,
          }}
        >
          {results.map((good) => (
            <div
                key={good.id}
                style={{
                    padding: "10px 0",
                    borderBottom: "1px solid #ddd",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    color: "#000",           // < — ДОБАВИТЬ
                }}
                >   

                <div style={{ fontWeight: 500 }}>{good.name}</div>
                <div style={{ fontSize: 14 }}>
                ID: {good.id}
                </div>
                <div style={{ fontSize: 14 }}>
                Цена: {good.base_price ?? good.default_price ?? 0} ₽
                </div>


              <button
                onClick={() => addToCart(good)}
                style={{
                  background: "#10b981",
                  border: "none",
                  padding: "6px 10px",
                  borderRadius: 6,
                  color: "white",
                }}
              >
                +
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
