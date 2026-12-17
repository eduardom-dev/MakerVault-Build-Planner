import MaterialForm from './MaterialForm.jsx';
import MaterialRow from './MaterialRow.jsx';

export default function MaterialList({ materials, onAdd, onUpdate, onRemove }) {
  return (
    <section className="panel" aria-labelledby="materials-heading">
      <p className="eyebrow">02 / INVENTORY</p>
      <div className="section-heading"><h2 id="materials-heading">Materials</h2><span className="count-tag">{materials.length} {materials.length === 1 ? 'item' : 'items'}</span></div>
      <MaterialForm onAdd={onAdd} />
      {materials.length === 0 ? (
        <div className="empty-state"><span className="empty-mark" aria-hidden="true">+</span><h3>No materials yet</h3><p>Add your first material to start planning.</p></div>
      ) : (
        <ul className="material-list">
          {materials.map((material) => <MaterialRow key={material.id} material={material} onUpdate={onUpdate} onRemove={onRemove} />)}
        </ul>
      )}
    </section>
  );
}
