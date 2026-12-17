import { formatMoney } from '../utils/money.js';

export default function BudgetPanel({ budgetCents, totalCents }) {
  const remaining = budgetCents - totalCents;
  const overBudget = remaining < 0;
  // A zero budget has no meaningful percentage. Fill the bar if spending exists.
  const percent = budgetCents > 0 ? (totalCents / budgetCents) * 100 : 0;
  const barWidth = budgetCents > 0 ? Math.min(percent, 100) : totalCents > 0 ? 100 : 0;

  return (
    <section className="panel budget-panel" aria-labelledby="budget-heading">
      <p className="eyebrow">03 / COST ANALYSIS</p>
      <h2 id="budget-heading">Budget overview</h2>
      <div className="total-block"><span>Estimated total</span><strong data-testid="total">{formatMoney(totalCents)}</strong></div>
      <dl className="budget-details">
        <div><dt>Budget</dt><dd>{formatMoney(budgetCents)}</dd></div>
        <div><dt>{overBudget ? 'Over by' : 'Remaining'}</dt><dd className={overBudget ? 'negative' : ''}>{formatMoney(Math.abs(remaining))}</dd></div>
      </dl>
      <div className="meter-caption"><span>Budget used</span><strong>{budgetCents > 0 ? `${Math.round(percent)}%` : '—'}</strong></div>
      <div className="budget-track" role="progressbar" aria-label="Budget used" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(barWidth)} aria-valuetext={budgetCents > 0 ? `${Math.round(percent)} percent used` : 'No budget set'}>
        <div className={`budget-fill${overBudget ? ' over' : ''}`} style={{ width: `${barWidth}%` }} />
      </div>
      <div className="budget-message" aria-live="polite">
        {overBudget ? <p className="warning">Over budget by {formatMoney(Math.abs(remaining))}. Adjust your materials or budget.</p> : budgetCents === 0 ? <p className="muted">Set a budget to track your spending.</p> : <p className="success">{remaining === 0 ? 'You have reached your budget.' : 'Your build is within budget.'}</p>}
      </div>
    </section>
  );
}
