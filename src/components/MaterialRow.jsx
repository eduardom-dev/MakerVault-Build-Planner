import { useState } from 'react';
import { formatMoney, lineCost } from '../utils/money.js';

export default function MaterialRow({ material, onUpdate, onRemove }) {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(material.name);
  const [draftQuantity, setDraftQuantity] = useState(material.quantity);
  const [draftPrice, setDraftPrice] = useState(material.unitPrice);

  function startEdit() {
    setDraftName(material.name);
    setDraftQuantity(material.quantity);
    setDraftPrice(material.unitPrice);
    setEditing(true);
  }

  function saveEdit(event) {
    event.preventDefault();
    if (!draftName.trim() || draftQuantity === '' || draftPrice === '') return;
    if (!Number.isSafeInteger(Number(draftQuantity)) || Number(draftQuantity) < 1 || Number(draftQuantity) > 9999) return;
    if (!Number.isFinite(Number(draftPrice)) || Number(draftPrice) < 0 || Number(draftPrice) > 999999) return;
    onUpdate(material.id, { name: draftName.trim(), quantity: draftQuantity, unitPrice: draftPrice });
    setEditing(false);
  }

  return (
    <li className="material-row">
      {editing ? (
        <form className="edit-form" onSubmit={saveEdit}>
          <div className="material-fields">
            <label>Material name<input value={draftName} onChange={(event) => setDraftName(event.target.value)} maxLength={80} required /></label>
            <label>Quantity<input type="number" min="1" max="9999" step="1" value={draftQuantity} onChange={(event) => setDraftQuantity(event.target.value)} required /></label>
            <label>Unit price ($)<input type="number" min="0" max="999999" step="0.01" value={draftPrice} onChange={(event) => setDraftPrice(event.target.value)} required /></label>
          </div>
          <div className="row-actions"><button className="primary-button" type="submit">Save changes</button><button className="small-button" type="button" onClick={() => setEditing(false)}>Cancel</button></div>
        </form>
      ) : (
        <>
          <div className="material-info"><h3>{material.name}</h3><p>{material.quantity} × ${Number(material.unitPrice).toFixed(2)}</p></div>
          <strong className="line-total">{formatMoney(lineCost(material))}</strong>
          <div className="row-actions"><button className="small-button" type="button" onClick={startEdit} aria-label={`Edit ${material.name}`}>Edit</button><button className="small-button remove-button" type="button" onClick={() => onRemove(material.id)} aria-label={`Remove ${material.name}`}>Remove</button></div>
        </>
      )}
    </li>
  );
}
