import { apiPost } from "../api/client";
import { useState, useMemo } from "react";

export default function SubmitButtons({ token, client, selected, cart }) {
  const [loading, setLoading] = useState(false);

  const totalSum = useMemo(() => {
    return cart.reduce(
      (sum, item) =>
        sum + (item.price * item.quantity - (item.discount || 0)),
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
      sum_discounted: Math.max(
        item.price * item.quantity - (item.discount || 0),
        0
      ),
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
        status,
        paid_rubles: totalSum,
        paid_lt: 0,
        price_type: selected.price_type
          ? Number(selected.price_type)
          : undefined,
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
      // Тут можно добавить очистку, если добавишь setCart/setClient/setSelected в пропсы
    } catch (err) {
      console.error(err);
      alert("Ошибка при создании продажи");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={sectionStyle}>
      <h2 style={titleStyle}>Создание продажи</h2>

      <div style={totalPill}>
        <span style={{ opacity: 0.7, fontSize: 14 }}>Итого к оплате</span>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{totalSum} ₽</div>
      </div>

      <button
        onClick={() => send(false)}
        disabled={loading}
        style={{
          ...btnBase,
          ...(loading ? btnDisabled : btnOutline),
        }}
      >
        {loading ? "Отправка..." : "Создать (черновик)"}
      </button>

      <button
        onClick={() => send(true)}
        disabled={loading}
        style={{
          ...btnBase,
          ...(loading ? btnDisabled : btnGreen),
        }}
      >
        {loading ? "Отправка..." : "Создать и провести"}
      </button>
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
  marginBottom: 10,
};

const totalPill = {
  background: "#f3f4ff",
  borderRadius: 999,
  padding: "10px 14px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 14,
};

const btnBase = {
  width: "100%",
  padding: 14,
  borderRadius: 14,
  border: "none",
  fontSize: 16,
  fontWeight: 500,
  marginBottom: 10,
  cursor: "pointer",
};

const btnOutline = {
  background: "#EEF2FF",
  color: "#4F46E5",
};

const btnGreen = {
  background: "#22C55E",
  color: "#ffffff",
};

const btnDisabled = {
  background: "#9ca3af",
  color: "#f9fafb",
  cursor: "default",
};
