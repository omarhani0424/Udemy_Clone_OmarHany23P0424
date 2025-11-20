export default function StudentsViewing({ courses }) {
  return (
    <section style={{ padding: '5rem 5%', background: '#f7f9fa' }}>
      <h2 style={{ fontSize: '2.8rem', textAlign: 'center', marginBottom: '3rem' }}>
        Students are viewing
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
        {courses.map(c => (
          <div key={c.id} style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 8px 25px rgba(0,0,0,0.1)', background: 'white', transition: '0.3s' }}
               onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'}
               onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
            <img src={c.image} alt={c.title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '1rem' }}>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', height: '3em', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                {c.title}
              </h3>
              <p style={{ color: '#6a6f73', fontSize: '0.95rem' }}>{c.instructor}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <strong style={{ color: '#b4690e' }}>{c.rating}</strong>
                <span style={{ color: '#b4690e' }}>★★★★★</span>
                <span style={{ color: '#6a6f73', fontSize: '0.9rem' }}>({c.reviews.toLocaleString()})</span>
              </div>
              <strong style={{ fontSize: '1.4rem', display: 'block', marginTop: '0.5rem' }}>{c.price}</strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}