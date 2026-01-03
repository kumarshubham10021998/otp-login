export default function ProductCard({ item, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img
        src={item.logo}
        alt={item.restaurant_name}
        style={{ height: 180, objectFit: "cover" }}
      />

      <h4>{item.restaurant_name}</h4>

      <p style={{ fontSize: 13, color: "#666" }}>
        {item.address_complete || "Address not available"}
      </p>
    </div>
  );
}
