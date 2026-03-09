function PizzaCard({ name, price, icon, onAdd }) {
  return (
    <div style={styles.card}>
      <div style={styles.icon}>{icon}</div>
      <h3 style={styles.name}>{name}</h3>
      <p style={styles.price}>₹ {price}</p>
      <button style={styles.button} onClick={onAdd}>
        Add to Cart
      </button>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "white",
    padding: "35px 25px",
    borderRadius: "18px",
    textAlign: "center",
    boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
  },
  icon: {
    fontSize: "55px",
    marginBottom: "15px",
  },
  name: {
    marginBottom: "8px",
    fontSize: "18px",
  },
  price: {
    fontWeight: "bold",
    marginBottom: "22px",
    fontSize: "16px",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(90deg, #ef4444, #f97316)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default PizzaCard;