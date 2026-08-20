function initials(name) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('')
}

export default function BoutiqueRow({ boutiques }) {
  return (
    <section>
      <div className="section-head">
        <h2>Verified boutiques</h2>
        <a href="#">View all</a>
      </div>
      <div className="boutique-row">
        {boutiques.map(b => (
          <div className="boutique-card" key={b.id}>
            <div
              className="boutique-avatar"
              style={{ background: `linear-gradient(135deg, ${b.color1}, ${b.color2})` }}
            >
              {initials(b.name)}
            </div>
            <h3>{b.name}</h3>
            <div className="boutique-meta">{b.location} · ★ {b.rating}</div>
            <div className="verified">✓ Verified</div>
          </div>
        ))}
      </div>
    </section>
  )
}
