// components/shopping.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  clearCart,
  removeFromCart,
  updateQty,
} from "../actions/ShoppingActions";

const money = (n) => `RM ${Number(n).toFixed(2)}`;

export default function Shopping() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);
  const cart = useSelector((state) => state.cart);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div style={styles.page}>
      <h1 style={{ marginBottom: 6 }}>Shopping Cart (Redux)</h1>
      <p style={{ marginTop: 0, opacity: 0.8 }}>
        Add items, remove items, update quantities using Redux actions/reducers.
      </p>

      <div style={styles.grid}>
        {/* Product List */}
        <div style={styles.card}>
          <h2 style={styles.h2}>Products</h2>
          <div style={{ display: "grid", gap: 10 }}>
            {products.map((p) => (
              <div key={p.id} style={styles.row}>
                <div>
                  <div style={styles.title}>{p.name}</div>
                  <div style={styles.small}>{money(p.price)}</div>
                </div>
                <button style={styles.btn} onClick={() => dispatch(addToCart(p))}>
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Cart */}
        <div style={styles.card}>
          <div style={styles.cartHeader}>
            <h2 style={styles.h2}>Cart</h2>
            <button
              style={{ ...styles.btn, background: "#222", color: "white" }}
              onClick={() => dispatch(clearCart())}
              disabled={cart.length === 0}
              title={cart.length === 0 ? "Cart is empty" : "Clear all items"}
            >
              Clear
            </button>
          </div>

          {cart.length === 0 ? (
            <p style={{ opacity: 0.75 }}>Your cart is empty.</p>
          ) : (
            <div style={{ display: "grid", gap: 10 }}>
              {cart.map((item) => (
                <div key={item.id} style={styles.cartRow}>
                  <div style={{ flex: 1 }}>
                    <div style={styles.title}>{item.name}</div>
                    <div style={styles.small}>
                      {money(item.price)} each • Line:{" "}
                      {money(item.price * item.qty)}
                    </div>
                  </div>

                  <div style={styles.qtyBox}>
                    <button
                      style={styles.qtyBtn}
                      onClick={() => dispatch(updateQty(item.id, item.qty - 1))}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <input
                      style={styles.qtyInput}
                      type="number"
                      min="0"
                      value={item.qty}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        dispatch(updateQty(item.id, Number.isNaN(val) ? 0 : val));
                      }}
                    />

                    <button
                      style={styles.qtyBtn}
                      onClick={() => dispatch(updateQty(item.id, item.qty + 1))}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    style={{ ...styles.btn, background: "#f3f3f3" }}
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          <hr style={{ margin: "18px 0" }} />
          <div style={styles.totalRow}>
            <div style={{ fontWeight: 600 }}>Subtotal</div>
            <div style={{ fontWeight: 700 }}>{money(subtotal)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
    padding: 20,
    maxWidth: 980,
    margin: "0 auto",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
    alignItems: "start",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: 12,
    padding: 16,
    background: "white",
    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #eee",
    borderRadius: 10,
    padding: 12,
  },
  cartRow: {
    display: "flex",
    gap: 10,
    alignItems: "center",
    border: "1px solid #eee",
    borderRadius: 10,
    padding: 12,
  },
  title: { fontWeight: 700 },
  small: { fontSize: 13, opacity: 0.75 },
  h2: { marginTop: 0, marginBottom: 12 },
  btn: {
    padding: "8px 12px",
    borderRadius: 10,
    border: "1px solid #ddd",
    cursor: "pointer",
    background: "white",
  },
  cartHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  qtyBox: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ddd",
    borderRadius: 10,
    overflow: "hidden",
  },
  qtyBtn: {
    width: 34,
    height: 34,
    border: "none",
    background: "white",
    cursor: "pointer",
    fontSize: 18,
  },
  qtyInput: {
    width: 52,
    height: 34,
    border: "none",
    textAlign: "center",
    outline: "none",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: 16,
  },
};
