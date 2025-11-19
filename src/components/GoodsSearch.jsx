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
          i.id === good.id ? { ...i, quantity: i.quantity + 1 } : i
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
    <div style={sectionStyle}>
      <h2 style={titleStyle}>Товары</h2>
      <p style={hintStyle}>Найди товар по названию или штрихкоду.</p>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Название или штрихкод"
        style={inputStyle}
      />

      <button
        onClick={searchGoods}
        disabled={loading}
        style={{
          ...btnBase,
          ...(loading ? btnDisabled : btnIndigo),
        }}
      >
        {loading ? "Ищу..." : "Найти"}
      </button>

      {results.length > 0 && (
        <div style={resultsWrapper}>
          {results.map((good) => (
            <div key={good.id} style={goodRow}>
              <div style={{ flex: 1, marginRight: 8 }}>
                <div style={{ fontWeight: 600 }}>{good.name}</div>
                <div style={{ fontSize: 13, opacity: 0.7 }}>
                  ID: {good.id}
                </div>
                <div style={{ fontSize: 14, marginTop: 2 }}>
                  Цена: {good.base_price ?? good.default_price ?? 0} ₽
                </div>
              </div>

              <button onClick={() => addToCart(good)} style={plusBtn}>
                +
              </button>
            </div>
          ))}
        </div>
      )}

      {results.length === 0 && !loading && (
        <p style={{ ...hintStyle, marginTop: 8 }}>Результаты появятся ниже.</p>
      )}
    </div>
  );
}

const sectionStyle = {
  background: "#ffffff",
  padding: 16,
  borderRadius: 16,
  boxShadow: "0 4px 12px rgba(15,23,42,0.08)",
  marginBottom: 16,
};

const titleStyle = {
  fontSize: 20,
  fontWeight: 600,
  marginBottom: 6,
};

const hintStyle = {
  fontSize: 14,
  opacity: 0.7,
  marginBottom: 12,
};

const inputStyle = {
  width: "100%",
  padding: 12,
  borderRadius: 12,
  border: "1px solid #e0e0e0",
  fontSize: 16,
  background: "#fafafa",
  marginBottom: 10,
};

const btnBase = {
  width: "100%",
  padding: 14,
  borderRadius: 12,
  border: "none",
  fontSize: 16,
  fontWeight: 500,
  color: "#ffffff",
  marginBottom: 12,
  cursor: "pointer",
};

const btnIndigo = {
  background: "#4F46E5",
};

const btnDisabled = {
  background: "#9ca3af",
  cursor: "default",
};

const resultsWrapper = {
  marginTop: 6,
};

const goodRow = {
  background: "#f9fafb",
  padding: 12,
  borderRadius: 12,
  marginBottom: 8,
  display: "flex",
  alignItems: "center",
  color: "#000",
};

const plusBtn = {
  background: "#22C55E",
  border: "none",
  borderRadius: 999,
  width: 32,
  height: 32,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 20,
  color: "#fff",
  cursor: "pointer",
};
