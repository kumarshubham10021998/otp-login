export default function ProductDetail({ product ,onBack }) {
  if (!product) return null;

  return (
    <div className="container">
         <button onClick={onBack} style={{ marginBottom: 20 }}>
        ← Back
      </button>
      <img
        src={product.logo}
        alt={product.restaurant_name}
        style={{
          width: "100%",
          borderRadius: 20,
          height: 220,
          objectFit: "cover",
        }}
      />

      <h2 style={{ marginTop: 16 }}>
        {product.restaurant_name}
      </h2>

      <p style={{ fontSize: 14, color: "#666", marginTop: 6 }}>
        {product.address_complete || "Address not available"}
      </p>

      <p className="subtext" style={{ marginTop: 16 }}>
        Discover delicious offerings and exclusive deals from{" "}
        <strong>{product.restaurant_name}</strong>. Enjoy quality
        service and great experiences curated just for you.
      </p>
    </div>
  );
}
