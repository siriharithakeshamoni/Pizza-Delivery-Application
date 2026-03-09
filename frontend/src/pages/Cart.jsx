function Cart({ cartItems, removeFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>🛒 Your Cart</h2>

        {cartItems.length === 0 ? (
          <div style={styles.emptyBox}>
            <p>Your cart is empty 🍕</p>
          </div>
        ) : (
          <>
            <div style={styles.itemsBox}>
              {cartItems.map((item, index) => (
                <div key={index} style={styles.itemCard}>
                  <div>
                    <h4 style={{ margin: 0 }}>{item.name}</h4>
                    <p style={{ margin: 0, color: "#777" }}>
                      ₹ {item.price}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(index)}
                    style={styles.removeBtn}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div style={styles.totalBox}>
              <h3>Total</h3>
              <h2>₹ {total}</h2>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    padding: "50px 20px",
  },
  container: {
    maxWidth: "800px",
    margin: "0 auto",
  },
  title: {
    marginBottom: "30px",
    fontSize: "28px",
  },
  emptyBox: {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
  },
  itemsBox: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
  },
  itemCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 0",
    borderBottom: "1px solid #eee",
  },
  removeBtn: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
  totalBox: {
    marginTop: "20px",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
  },
};

export default Cart;