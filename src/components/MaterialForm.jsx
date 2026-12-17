import { useState } from 'react';

export default function MaterialForm({ onAdd }) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [unitPrice, setUnitPrice] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || quantity === '' || unitPrice === '') return;
    if (!Number.isSafeInteger(Number(quantity)) || Number(quantity) < 1 || Number(quantity) > 9999) return;
    if (!Number.isFinite(Number(unitPrice)) || Number(unitPrice) < 0 || Number(unitPrice) > 999999) return;
    onAdd({ name: name.trim(), quantity, unitPrice });
    setName('');
    setQuantity('1');
    setUnitPrice('');
  }

  return (
    <form className="material-form" onSubmit={handleSubmit}>
      <div className="material-fields">
        <label>Material name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. PLA filament" maxLength={80} required /></label>
        <label>Quantity<input type="number" min="1" max="9999" step="1" value={quantity} onChange={(event) => setQuantity(event.target.value)} required /></label>
        <label>Unit price ($)<input type="number" min="0" max="999999" step="0.01" value={unitPrice} onChange={(event) => setUnitPrice(event.target.value)} placeholder="0.00" required /></label>
      </div>
      <button className="primary-button" type="submit">+ Add material</button>
    </form>
  );
}
