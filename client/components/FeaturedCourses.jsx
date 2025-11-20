export default function FeaturedCourses({ courses }) {
  return (
    <section style={{ padding: '5rem 5%', background: '#fff' }}>
      <h2 style={{ fontSize: '2.8rem', textAlign: 'center', marginBottom: '3rem' }}>
        Featured Courses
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.5rem 0' }}>
                <strong style={{ color: '#b4690e' }}>{c.rating}</strong>
                <span style={{ color: '#b4690e' }}>★★★★★</span>
                <span style={{ color: '#6a6f73', fontSize: '0.9rem' }}>({c.reviews.toLocaleString()})</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <strong style={{ fontSize: '1.4rem' }}>{c.price}</strong>
                {c.originalPrice && <del style={{ color: '#888' }}>{c.originalPrice}</del>}
                {c.bestseller && <span style={{ background: '#eceb98', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>Bestseller</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}