import { useEffect, useState } from "react";
import { apiGet } from "../api/client";

export default function SelectsBlock({
  token,
  selects,
  setSelects,
  selected,
  setSelected,
}) {
  const [loading, setLoading] = useState(false);

  // Загружаем СПРАВОЧНИКИ
    const loadAll = async () => {
    try {
        setLoading(true);

        const res1 = await apiGet("/payboxes/", token);
        console.log("PAYBOXES:", res1);

        const res2 = await apiGet("/organizations/", token);
        console.log("ORGANIZATIONS:", res2);

        const res3 = await apiGet("/warehouses/", token);
        console.log("WAREHOUSES:", res3);

        const res4 = await apiGet("/price_types/", token);
        console.log("PRICE TYPES:", res4);

        setSelects({
        payboxes: res1.result ?? [],
        organizations: res2.result ?? [],
        warehouses: res3.result ?? [],
        priceTypes: res4.result ?? [],
        });

    } catch (err) {
        console.error(err);
        alert("Ошибка загрузки справочников");
    } finally {
        setLoading(false);
    }
    };


  useEffect(() => {
    loadAll();
  }, []);

  const onChange = (field, value) => {
    setSelected({
      ...selected,
      [field]: value,
    });
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <h2>3. Реквизиты продажи</h2>

      {loading && <p>Загрузка...</p>}

      {/* PAYBOX */}
      <label style={{ display: "block", marginBottom: 12 }}>
        <div style={{ marginBottom: 6 }}>Счёт (Paybox)</div>
        <select
          value={selected.paybox}
          onChange={(e) => onChange("paybox", e.target.value)}
          style={selectStyle}
        >
          <option value="">Выбрать...</option>
          {selects.payboxes.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name || `Paybox #${p.id}`}
            </option>
          ))}
        </select>
      </label>

      {/* ORGANIZATION */}
      <label style={{ display: "block", marginBottom: 12 }}>
        <div style={{ marginBottom: 6 }}>Организация</div>
        <select
          value={selected.organization}
          onChange={(e) => onChange("organization", e.target.value)}
          style={selectStyle}
        >
          <option value="">Выбрать...</option>
          {selects.organizations.map((o) => (
            <option key={o.id} value={o.id}>
              {o.name || `Организация #${o.id}`}
            </option>
          ))}
        </select>
      </label>

      {/* WAREHOUSE */}
      <label style={{ display: "block", marginBottom: 12 }}>
        <div style={{ marginBottom: 6 }}>Склад</div>
        <select
          value={selected.warehouse}
          onChange={(e) => onChange("warehouse", e.target.value)}
          style={selectStyle}
        >
          <option value="">Выбрать...</option>
          {selects.warehouses.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name || `Склад #${w.id}`}
            </option>
          ))}
        </select>
      </label>

      {/* PRICE TYPE */}
      <label style={{ display: "block", marginBottom: 12 }}>
        <div style={{ marginBottom: 6 }}>Тип цен</div>
        <select
          value={selected.price_type}
          onChange={(e) => onChange("price_type", e.target.value)}
          style={selectStyle}
        >
          <option value="">Выбрать...</option>
          {selects.priceTypes.map((pt) => (
            <option key={pt.id} value={pt.id}>
              {pt.name || `Тип цены #${pt.id}`}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

const selectStyle = {
  width: "100%",
  padding: 10,
  borderRadius: 8,
  border: "1px solid #ccc",
  fontSize: 16,
};
