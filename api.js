// Chiave pubblicabile: può stare nel codice. I dati si leggono solo con la chiave segreta di un evento.
const API = 'https://seraaxcpztljsshgolwi.supabase.co/rest/v1/rpc/';
const API_KEY = 'sb_publishable_v2-VuSv2Py-hQX7Q-5du-A_n1UrdPZd';
async function rpc(name, args) {
  const r = await fetch(API + name, {method: 'POST', headers: {apikey: API_KEY, 'Content-Type': 'application/json'}, body: JSON.stringify(args)});
  const t = await r.text(), v = t ? JSON.parse(t) : null;
  if (!r.ok) throw Error(v?.message || 'http_' + r.status);
  return v;
}
// Eventi aperti su questo dispositivo: [{key, title}]
const recent = {
  all() { try { return (JSON.parse(localStorage.dibs) || []).filter(e => /^[0-9a-f]{32}$/.test(e.key)) } catch { return [] } },
  save(l) { try { localStorage.dibs = JSON.stringify(l.slice(0, 30)) } catch {} },
  add(key, title) { this.save([{key, title}, ...this.all().filter(e => e.key !== key)]) },
  remove(key) { this.save(this.all().filter(e => e.key !== key)) }
};
