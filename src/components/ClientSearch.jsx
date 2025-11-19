import { useState } from "react";
import { apiGet } from "../api/client";

export default function ClientSearch({ token, client, setClient }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const searchClient = async () => {
    if (!phone.trim()) return alert("Введите телефон");

    try {
      setLoading(true);

      // Поиск по картам лояльности (как у тебя было)
      let data = await apiGet("/loyality_cards/", token, { search: phone });

      if (!data.result || data.result.length === 0) {
        data = await apiGet("/loyality_cards/search/", token, {
          query: phone,
        });
      }

      console.log("CLIENT SEARCH RESULT:", data);
      const list = data.result ?? [];

      if (list.length === 0) {
        alert("Клиент не найден");
        setClient(null);
      } else {
        setClient(list[0]);
      }
    } catch (err) {
      console.error(err);
      alert("Ошибка поиска клиента");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={sectionStyle}>
      <h2 style={titleStyle}>Клиент</h2>
      <p style={hintStyle}>Найди покупателя по номеру телефона.</p>

      <input
        type="tel"
        placeholder="Телефон клиента"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={inputStyle}
      />

      <button
        onClick={searchClient}
        disabled={loading}
        style={{
          ...btnBase,
          ...(loading ? btnDisabled : btnIndigo),
        }}
      >
        {loading ? "Поиск..." : "Найти клиента"}
      </button>

      {client && (
        <div style={clientCard}>
          <div style={{ marginBottom: 6, fontWeight: 600 }}>
            Клиент найден
          </div>
          <div style={clientRow}>
            <span className="text-muted">Телефон</span>
            <span>{client.phone}</span>
          </div>
          <div style={clientRow}>
            <span className="text-muted">ID карты</span>
            <span>{client.id}</span>
          </div>
          <div style={clientRow}>
            <span className="text-muted">Баланс</span>
            <span>{client.balance ?? 0} ₽</span>
          </div>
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
  cursor: "pointer",
};

const btnIndigo = {
  background: "#4F46E5",
};

const btnDisabled = {
  background: "#9ca3af",
  cursor: "default",
};

const clientCard = {
  marginTop: 14,
  padding: 12,
  borderRadius: 12,
  background: "#f3f4f6",
  color: "#111",
};

const clientRow = {
  display: "flex",
  justifyContent: "space-between",
  fontSize: 14,
  marginBottom: 4,
};
