const categories = ['3D printing', 'Laser cutting', 'Electronics'];

export default function BuildSettings({ buildName, category, onNameChange, onCategoryChange }) {
  return (
    <section className="panel settings" aria-labelledby="settings-heading">
      <p className="eyebrow">01 / CONFIGURATION</p>
      <h2 id="settings-heading">Build details</h2>
      <div className="settings-fields">
        <label>Build name
          <input value={buildName} onChange={(event) => onNameChange(event.target.value)} placeholder="e.g. Desktop LED display" maxLength={80} />
        </label>
        <label>Category
          <select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
    </section>
  );
}
