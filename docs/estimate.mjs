const markets = {
  harbor: { label: 'Harbor Point', sales: [[1200, 348000], [1500, 450000], [1800, 558000]] },
  maple: { label: 'Maple Terrace', sales: [[1200, 252000], [1600, 352000], [1800, 414000]] },
};

export function estimatePrice(market, area) {
  if (!Object.hasOwn(markets, market)) throw new RangeError('Choose a sample market.');
  if (!Number.isInteger(area) || area < 500 || area > 4000) {
    throw new RangeError('Enter a whole number from 500 to 4,000.');
  }
  const { label, sales } = markets[market];
  const comps = sales.map(([size, price]) => ({ size, price, rate: price / size }));
  const rates = comps.map(({ rate }) => rate).sort((a, b) => a - b);
  const rate = rates[Math.floor(rates.length / 2)];
  return { label, comps, rate, total: rate * area };
}
