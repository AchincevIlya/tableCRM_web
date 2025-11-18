export default function Cart({ cart, setCart }) {
  const updateItem = (id, field, value) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((i) => i.id !== id));
  };

  const lineSum = (item) =>
    item.price * item.quantity - (item.discount || 0);

  return (
    <div style={{ marginBottom: 20 }}>
      <h2>5. Корзина</h2>

      {cart.length === 0 && (
        <p style={{ opacity: 0.6 }}>Товары не добавлены</p>
      )}

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            background: "#f3f4f6",
            padding: 12,
            borderRadius: 8,
            marginBottom: 10,
            color: "#000"
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 6,
            }}
          >
            <div style={{ fontWeight: 600 }}>{item.name}</div>
            <button
              onClick={() => removeItem(item.id)}
              style={{
                border: "none",
                background: "transparent",
                fontSize: 18,
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          {/* PRICE */}
          <label style={rowStyle}>
            <span>Цена:</span>
            <input
              type="number"
              value={item.price}
              onChange={(e) =>
                updateItem(item.id, "price", Number(e.target.value))
              }
              style={inputStyle}
            />
          </label>

          {/* QTY */}
          <label style={rowStyle}>
            <span>Количество:</span>
            <input
              type="number"
              value={item.quantity}
              min={1}
              onChange={(e) =>
                updateItem(item.id, "quantity", Number(e.target.value))
              }
              style={inputStyle}
            />
          </label>

          {/* DISCOUNT */}
          <label style={rowStyle}>
            <span>Скидка:</span>
            <input
              type="number"
              value={item.discount}
              min={0}
              onChange={(e) =>
                updateItem(item.id, "discount", Number(e.target.value))
              }
              style={inputStyle}
            />
          </label>

          <div
            style={{
              marginTop: 6,
              fontWeight: 600,
              textAlign: "right",
            }}
          >
            Сумма: {lineSum(item)} ₽
          </div>
        </div>
      ))}
    </div>
  );
}

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: 8,
  alignItems: "center",
};

const inputStyle = {
  width: 120,
  padding: 6,
  fontSize: 15,
  borderRadius: 6,
  border: "1px solid #ccc",
};
