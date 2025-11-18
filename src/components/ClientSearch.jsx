import { useState } from "react";
import { apiGet } from "../api/client";

export default function ClientSearch({ token, client, setClient }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

    const searchClient = async () => {
    if (!phone.trim()) return alert("Введите телефон");

    try {
        setLoading(true);

        // Попытка №1 — поиск по картам лояльности
        let data = await apiGet("/loyality_cards/", token, {
        search: phone,
        });

        // Попытка №2 — альтернативный поиск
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
        setClient(list[0]); // ЕБАТЬ, НАЙДЁТСЯ
        }
    } catch (err) {
        console.error(err);
        alert("Ошибка поиска клиента");
    } finally {
        setLoading(false);
    }
    };



  return (
    <div style={{ marginBottom: 20 }}>
      <h2>2. Клиент</h2>

      <input
        type="tel"
        placeholder="Телефон клиента"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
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
        onClick={searchClient}
        disabled={loading}
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 8,
          border: "none",
          background: "#10b981",
          color: "#fff",
          fontSize: 16,
        }}
      >
        {loading ? "Поиск..." : "Найти клиента"}
      </button>

        {client && (
        <div style={{ background: "#eee", padding: 10, borderRadius: 8, marginTop: 10, color: "#000" }}>
            <div><b>Клиент найден</b></div>
            <div>Телефон: {client.phone}</div>
            <div>ID карты: {client.id}</div>
            <div>Баланс: {client.balance ?? 0} ₽</div>
        </div>
        )}

    </div>
  );
}
