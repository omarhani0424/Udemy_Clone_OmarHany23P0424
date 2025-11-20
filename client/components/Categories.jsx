export default function Categories({ items }) {
  return (
    <section style={{ padding: "5rem 5%", background: "#f7f9fa" }}>
      <div className="container">
        <h2
          style={{
            fontSize: "2.5rem",
            textAlign: "center",
            marginBottom: "3rem",
          }}
        >
          Top Categories
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "2rem",
          }}
        >
          {items.map((cat, i) => (
            <div
              key={i}
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                background: "white",
              }}
            >
              <img
                src={cat.image}
                alt={cat.name}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                }}
              />

              <div style={{ padding: "1.5rem", textAlign: "center" }}>
                <h3
                  style={{
                    fontSize: "1.4rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  {cat.name}
                </h3>
                <p style={{ color: "#6a6f73" }}>
                  {cat.courses.toLocaleString()} courses
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
