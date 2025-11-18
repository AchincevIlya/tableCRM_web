import { useState } from "react";
import Token from "./components/Token";
import ClientSearch from "./components/ClientSearch";
import SelectsBlock from "./components/SelectsBlock";
import GoodsSearch from "./components/GoodsSearch";
import Cart from "./components/Cart";
import SubmitButtons from "./components/SubmitButtons";

function App() {
  const [token, setToken] = useState(localStorage.getItem("tcrm_token") || "");
  const [client, setClient] = useState(null);
  const [selects, setSelects] = useState({
    payboxes: [],
    organizations: [],
    warehouses: [],
    priceTypes: [],
  });
  const [selected, setSelected] = useState({
    paybox: "",
    organization: "",
    warehouse: "",
    price_type: "",
  });
  const [cart, setCart] = useState([]);

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 16 }}>
      <h1 style={{ fontSize: 24, marginBottom: 16 }}>TableCRM Mobile</h1>

      <Token token={token} setToken={setToken} />

      {token && (
        <>
          <ClientSearch token={token} client={client} setClient={setClient} />

          <SelectsBlock
            token={token}
            selects={selects}
            setSelects={setSelects}
            selected={selected}
            setSelected={setSelected}
          />

          <GoodsSearch token={token} cart={cart} setCart={setCart} />

          <Cart cart={cart} setCart={setCart} />

          <SubmitButtons
            token={token}
            client={client}
            selected={selected}
            cart={cart}
          />
        </>
      )}
    </div>
  );
}

export default App;
