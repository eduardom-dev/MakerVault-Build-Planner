// Work in whole cents so ordinary currency calculations stay exact.
export function toCents(value) {
  return Math.round(Number(value || 0) * 100);
}

export function lineCost(material) {
  return Number(material.quantity) * toCents(material.unitPrice);
}

export function formatMoney(cents) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
}
