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

  const loadAll = async () => {
    try {
      setLoading(true);

      const res1 = await apiGet("/payboxes/", token);
      const res2 = await apiGet("/organizations/", token);
      const res3 = await apiGet("/warehouses/", token);
      const res4 = await apiGet("/price_types/", token);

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChange = (field, value) => {
    setSelected({
      ...selected,
      [field]: value,
    });
  };

  return (
    <div style={sectionStyle}>
      <h2 style={titleStyle}>Реквизиты продажи</h2>
      <p style={hintStyle}>Выбери счёт, организацию, склад и тип цен.</p>

      {loading && <p style={hintStyle}>Загрузка...</p>}

      <label style={labelStyle}>
        <span style={labelTextStyle}>Счёт (Paybox)</span>
        <select
          value={selected.paybox}
          onChange={(e) => onChange("paybox", e.target.value)}
          style={selectStyle}
        >
          <option value="">Выбрать счёт...</option>
          {selects.payboxes.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name || `Paybox #${p.id}`}
            </option>
          ))}
        </select>
      </label>

      <label style={labelStyle}>
        <span style={labelTextStyle}>Организация</span>
        <select
          value={selected.organization}
          onChange={(e) => onChange("organization", e.target.value)}
          style={selectStyle}
        >
          <option value="">Выбрать организацию...</option>
          {selects.organizations.map((o) => (
            <option key={o.id} value={o.id}>
              {o.name || `Организация #${o.id}`}
            </option>
          ))}
        </select>
      </label>

      <label style={labelStyle}>
        <span style={labelTextStyle}>Склад</span>
        <select
          value={selected.warehouse}
          onChange={(e) => onChange("warehouse", e.target.value)}
          style={selectStyle}
        >
          <option value="">Выбрать склад...</option>
          {selects.warehouses.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name || `Склад #${w.id}`}
            </option>
          ))}
        </select>
      </label>

      <label style={labelStyle}>
        <span style={labelTextStyle}>Тип цен</span>
        <select
          value={selected.price_type}
          onChange={(e) => onChange("price_type", e.target.value)}
          style={selectStyle}
        >
          <option value="">Выбрать тип цен...</option>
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

const labelStyle = {
  display: "block",
  marginBottom: 12,
};

const labelTextStyle = {
  display: "block",
  marginBottom: 4,
  fontSize: 14,
};

const selectStyle = {
  width: "100%",
  padding: 12,
  borderRadius: 12,
  border: "1px solid #e0e0e0",
  background: "#fafafa",
  fontSize: 16,
};
