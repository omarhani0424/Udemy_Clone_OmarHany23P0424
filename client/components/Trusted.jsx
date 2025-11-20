// export default function Trusted({ companies }) {
//   return (
//     <section style={{ padding: '5rem 5%', background: 'white', textAlign: 'center' }}>
//       <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Trusted by companies of all sizes</h2>
//       <p style={{ color: '#6a6f73', marginBottom: '3rem' }}>Join 80,000+ teams learning with Udemy</p>
//       <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '4rem', alignItems: 'center' }}>
//         {companies.map((name, i) => (
//           <img
//             key={i}
//             src={`https://via.placeholder.com/150x60/222/fff?text=${name.toUpperCase()}`}
//             alt={name}
//             style={{ height: '50px', opacity: 0.7, filter: 'grayscale(100%)', transition: 'all 0.3s' }}
//             onMouseOver={e => { e.target.style.opacity = 1; e.target.style.filter = 'grayscale(0%)'; }}
//             onMouseOut={e => { e.target.style.opacity = 0.7; e.target.style.filter = 'grayscale(100%)'; }}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }
export default function Trusted({ companies }) {
  return (
    <section style={{ padding: '5rem 5%', background: 'white', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Trusted by companies of all sizes</h2>
      <p style={{ color: '#6a6f73', marginBottom: '3rem' }}>Join 80,000+ teams learning with Udemy</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '4rem', alignItems: 'center' }}>
        {companies.map((logo, i) => (
          <img
            key={i}
            src={logo}  
            alt={`Company ${i}`}
            style={{ height: '50px', transition: 'all 0.3s' }}
           
          />
        ))}
      </div>
    </section>
  );
}
