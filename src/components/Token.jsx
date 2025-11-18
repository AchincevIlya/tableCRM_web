export default function Token({ token, setToken }) {
  const save = () => {
    if (!token.trim()) return;
    localStorage.setItem("tcrm_token", token);
    alert("Токен сохранён");
    window.location.reload();
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <h2>1. Токен кассы</h2>
      <input
        value={token}
        onChange={(e) => setToken(e.target.value)}
        placeholder="Введите токен"
        style={{
          width: "100%",
          padding: 10,
          fontSize: 16,
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />
      <button
        onClick={save}
        style={{
          width: "100%",
          marginTop: 10,
          padding: 12,
          borderRadius: 8,
          border: "none",
          background: "#2563eb",
          color: "#fff",
          fontSize: 16,
        }}
      >
        Сохранить токен
      </button>
    </div>
  );
}
