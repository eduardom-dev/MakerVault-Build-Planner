export default function BuildSummary({ buildName, category, materialCount }) {
  return (
    <section className="panel summary" aria-labelledby="summary-heading">
      <p className="eyebrow">LIVE / WORKSPACE</p>
      <h2 id="summary-heading" className="build-title">{buildName.trim() || 'Untitled build'}</h2>
      <p className="category-tag">{category}</p>
      <p className="muted">{materialCount} {materialCount === 1 ? 'material' : 'materials'} in this build.</p>
    </section>
  );
}
