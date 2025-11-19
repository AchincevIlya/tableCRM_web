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

  const total = cart.reduce((acc, item) => acc + lineSum(item), 0);

  return (
    <div style={sectionStyle}>
      <h2 style={titleStyle}>Корзина</h2>

      {cart.length === 0 && (
        <p style={hintStyle}>Товары ещё не добавлены.</p>
      )}

      {cart.map((item) => (
        <div key={item.id} style={cardStyle}>
          <div style={cardHeader}>
            <div style={{ fontWeight: 600 }}>{item.name}</div>
            <button onClick={() => removeItem(item.id)} style={removeBtn}>
              ×
            </button>
          </div>

          <div style={rowStyle}>
            <span>Цена</span>
            <input
              type="number"
              value={item.price}
              onChange={(e) =>
                updateItem(item.id, "price", Number(e.target.value))
              }
              style={inputStyle}
            />
          </div>

          <div style={rowStyle}>
            <span>Количество</span>
            <input
              type="number"
              value={item.quantity}
              min={1}
              onChange={(e) =>
                updateItem(item.id, "quantity", Number(e.target.value))
              }
              style={inputStyle}
            />
          </div>

          <div style={rowStyle}>
            <span>Скидка</span>
            <input
              type="number"
              value={item.discount}
              min={0}
              onChange={(e) =>
                updateItem(item.id, "discount", Number(e.target.value))
              }
              style={inputStyle}
            />
          </div>

          <div style={sumRow}>
            <span>Сумма</span>
            <strong>{lineSum(item)} ₽</strong>
          </div>
        </div>
      ))}

      {cart.length > 0 && (
        <div style={totalBox}>
          <span>Итого по корзине</span>
          <strong>{total} ₽</strong>
        </div>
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
  marginBottom: 8,
};

const hintStyle = {
  fontSize: 14,
  opacity: 0.7,
};

const cardStyle = {
  background: "#f9fafb",
  padding: 12,
  borderRadius: 14,
  marginBottom: 10,
  color: "#000",
};

const cardHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 8,
};

const removeBtn = {
  background: "transparent",
  border: "none",
  fontSize: 20,
  cursor: "pointer",
};

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 8,
  fontSize: 14,
};

const inputStyle = {
  width: 110,
  padding: 6,
  borderRadius: 8,
  border: "1px solid #e5e7eb",
  fontSize: 14,
};

const sumRow = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: 6,
  fontSize: 15,
};

const totalBox = {
  marginTop: 12,
  paddingTop: 8,
  borderTop: "1px solid #e5e7eb",
  display: "flex",
  justifyContent: "space-between",
  fontSize: 16,
};
