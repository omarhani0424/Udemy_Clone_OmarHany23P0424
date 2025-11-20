export default function Nav({ links }) {
  return (
    <header style={{ background: '#fff', borderBottom: '1px solid #d1d7da', position: 'sticky', top: 0, zIndex: 100 }}>
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 5%', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#a435f0' }}>Udemy</h1>
          <div style={{ display: 'flex', gap: '2rem' }}>
            {links.map((link, i) => (
              <a key={i} href={link.href} style={{ textDecoration: 'none', color: '#1c1d1f', fontWeight: '500' }}>
                {link.text}
              </a>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button style={{ padding: '0.5rem 1rem', border: '1px solid #1c1d1f', background: 'white', blockSize: '45px' }}>Log in</button>
          <button style={{ padding: '0.5rem 1rem', background: '#1c1d1f', color: 'white', border: 'none', blockSize: '45px' }}>Sign up</button>
        </div>
      </nav>
    </header>
  );
}