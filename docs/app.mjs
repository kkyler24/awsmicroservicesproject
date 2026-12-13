import { estimatePrice } from './estimate.mjs';

const byId = (id) => document.getElementById(id);
const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', maximumFractionDigits: 0,
});
const integers = new Intl.NumberFormat('en-US');
const form = byId('estimate-form');

function renderEstimate() {
  const area = byId('size').valueAsNumber;
  const result = estimatePrice(byId('market').value, area);
  byId('price').textContent = dollars.format(result.total);
  byId('calculation').textContent =
    integers.format(area) + ' sq ft × ' + dollars.format(result.rate) + ' per sq ft';
  byId('comparables-caption').textContent = result.label + ' · Fictional comparable sales';
  const rows = result.comps.map((comp, index) => {
    const row = document.createElement('tr');
    [String(index + 1), integers.format(comp.size), dollars.format(comp.price), dollars.format(comp.rate)]
      .forEach((value, i) => {
        const cell = document.createElement(i === 0 ? 'th' : 'td');
        if (i === 0) cell.scope = 'row';
        cell.textContent = value;
        row.append(cell);
      });
    return row;
  });
  byId('comparables').replaceChildren(...rows);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (form.reportValidity()) renderEstimate();
});
renderEstimate();
byId('calculate').disabled = false;
