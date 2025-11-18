import { apiPost } from "../api/client";
import { useState, useMemo } from "react";

export default function SubmitButtons({ token, client, selected, cart }) {
  const [loading, setLoading] = useState(false);

  const totalSum = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + (item.price * item.quantity - (item.discount || 0)),
      0
    );
  }, [cart]);

  const validate = () => {
    if (!client) {
      alert("Не выбран клиент");
      return false;
    }
    if (!selected.paybox) {
      alert("Не выбран счёт (paybox)");
      return false;
    }
    if (!selected.organization) {
      alert("Не выбрана организация");
      return false;
    }
    if (!selected.warehouse) {
      alert("Не выбран склад");
      return false;
    }
    if (cart.length === 0) {
      alert("Корзина пустая");
      return false;
    }
    return true;
  };

  const buildPayload = (status) => {
    const goods = cart.map((item) => ({
      price: item.price,
      quantity: item.quantity,
      unit: item.unit,
      discount: item.discount,
      sum_discounted: Math.max(item.price * item.quantity - (item.discount || 0), 0),
      nomenclature: item.id,
    }));

    return [
      {
        dated: Math.floor(Date.now() / 1000),
        operation: "Заказ",
        tax_included: true,
        tax_active: true,
        goods,
        settings: {
          date_next_created: null,
        },
        loyality_card_id: client.id,     
        warehouse: Number(selected.warehouse),
        contragent: null,
        paybox: Number(selected.paybox),
        organization: Number(selected.organization),
        status, // ВАЖНО: false или true
        paid_rubles: totalSum,
        paid_lt: 0,
        price_type: selected.price_type ? Number(selected.price_type) : undefined
      },
    ];
  };

  const send = async (status) => {
    if (!validate()) return;

    try {
      setLoading(true);
      const payload = buildPayload(status);
      console.log("SEND PAYLOAD:", payload);

      await apiPost("/docs_sales/", token, payload);

      alert(status ? "Продажа создана и проведена" : "Продажа создана (черновик)");
    } catch (err) {
      console.error(err);
      alert("Ошибка при создании продажи");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginBottom: 40 }}>
      <h2>6. Создание продажи</h2>

      <div
        style={{
          fontSize: 18,
          fontWeight: 600,
          marginBottom: 12,
        }}
      >
        Итого: {totalSum} ₽
      </div>

      <button
        onClick={() => send(false)}
        disabled={loading}
        style={btn(false)}
      >
        {loading ? "Отправка..." : "Создать (черновик)"}
      </button>

      <button
        onClick={() => send(true)}
        disabled={loading}
        style={btn(true)}
      >
        {loading ? "Отправка..." : "Создать и провести"}
      </button>
    </div>
  );
}

const btn = (primary) => ({
  width: "100%",
  padding: 14,
  borderRadius: 10,
  marginBottom: 10,
  fontSize: 16,
  border: "none",
  background: primary ? "#10b981" : "#2563eb",
  color: "white",
  cursor: "pointer",
});
