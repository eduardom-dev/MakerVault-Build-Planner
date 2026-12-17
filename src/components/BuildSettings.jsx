const categories = ['3D printing', 'Laser cutting', 'Electronics'];

export default function BuildSettings({ buildName, category, onNameChange, onCategoryChange, budget, onBudgetChange }) {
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
        <label>Budget ($)
          <input type="number" min="0" max="999999999" step="0.01" value={budget} onChange={(event) => onBudgetChange(event.target.value)} placeholder="0.00" />
        </label>
      </div>
    </section>
  );
}
