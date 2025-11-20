export default function Hero({ stats }) {
  return (
    <section style={{ padding: '4rem 5%', background: '#f7f9fa', textAlign: 'center' }}>
      <div className="container">
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Learn Anything,<br />On Your Schedule</h1>
        <p style={{ fontSize: '1.3rem', marginBottom: '2rem', color: '#5624d0' }}>
          Choose from 250,000 online video courses with new additions every month
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', margin: '3rem 0' }}>
          {stats.map((stat, i) => (
            <div key={i}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#a435f0' }}>{stat.number}</div>
              <div style={{ color: '#6a6f73' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}