const quotes = ['USD', 'GBP', 'EUR'] as const;
const day = 86_400_000;
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);
type Row = { date: string; base: string; quote: string; rate: number };

async function load(url: string) {
  const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(5500) });
  if (!response.ok) throw new Error('Rate provider unavailable');
  return response.json();
}

function snapshot(rows: Row[], source: string, now: number) {
  const rates = Object.fromEntries(quotes.map(code => {
    const values = rows.filter(row =>
      row.base === 'GHS' && row.quote === code && Number.isFinite(row.rate) && row.rate > 0 &&
      /^\d{4}-\d{2}-\d{2}$/.test(row.date) && Number.isFinite(Date.parse(row.date)) &&
      row.date <= iso(now) && row.date >= iso(now - 10 * day)
    ).sort((a, b) => b.date.localeCompare(a.date));
    const latest = values[0];
    if (!latest || latest.date < iso(now - 5 * day)) throw new Error('Missing or stale rate');
    const previous = values.find(row => row.date < latest.date);
    // The provider quotes foreign units per cedi. The estimator needs the reciprocal.
    const rate = Number((1 / latest.rate).toFixed(4));
    if (!Number.isFinite(rate) || rate <= 0) throw new Error('Invalid rate');
    return [code, { rate, date: latest.date, previousDate: previous?.date,
      change: previous ? Number(((previous.rate / latest.rate - 1) * 100).toFixed(2)) : null }];
  }));
  return Response.json({ rates, source }, {
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600' },
  });
}

export async function GET() {
  const now = Date.now();
  try {
    const from = iso(now - 10 * day);
    const rows = await load('https://api.frankfurter.dev/v2/rates?base=GHS&quotes=USD,EUR,GBP&from=' + from);
    return snapshot(rows, 'Frankfurter', now);
  } catch {
    try {
      const latest = await load('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/ghs.min.json');
      return snapshot(quotes.map(quote => ({
        date: latest.date, base: 'GHS', quote, rate: latest.ghs[quote.toLowerCase()],
      })), 'Exchange API', now);
    } catch {
      return Response.json({ error: 'Rates unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
    }
  }
}
