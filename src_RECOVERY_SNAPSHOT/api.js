const BASE_URL = 'http://127.0.0.1:4000'; // change to your backend IP if needed

async function request(path, method = 'GET', body) {
  const options = { method, headers: { 'Content-Type': 'application/json' } };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${BASE_URL}${path}`, options);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Request failed');
  }
  return res.json();
}

export const api = {
  getQuotes: () => request('/quotes'),
  createQuote: (quote) => request('/quotes', 'POST', quote),
  getClients: () => request('/clients'),
  createClient: (client) => request('/clients', 'POST', client),
  getRates: () => request('/settings/rates'),
  updateRates: (rates) => request('/settings/rates', 'PUT', rates)
};
