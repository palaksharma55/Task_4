// ?data=empty or ?data=invalid loads the test files
const files = { empty: 'empty.json', invalid: 'invalid.json' };
const key = new URLSearchParams(location.search).get('data');
const file = files[key] || 'products.json';

const $ = (id) => document.getElementById(id);
let products = [];

const isWhole = (v) => Number.isInteger(v) && v >= 0;

function problems(p) {
  const list = [];
  for (const f of ['product_id', 'name', 'category']) {
    if (!p[f]) list.push(`missing ${f}`);
  }
  if (!isWhole(p.price) || p.price === 0) list.push('invalid or missing price');
  if (!isWhole(p.stock)) list.push('invalid or missing stock');
  return list;
}

function add(parent, tag, text, className) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (className) el.className = className;
  parent.appendChild(el);
}

function render() {
  const q = $('search').value.trim().toLowerCase();
  const cat = $('category').value;
  const shown = products.filter((p) =>
    (!cat || p.category === cat) &&
    `${p.name || ''} ${p.product_id || ''}`.toLowerCase().includes(q));

  $('products').replaceChildren();
  for (const p of shown) {
    const li = document.createElement('li');
    add(li, 'h2', p.name || 'Name unavailable');
    add(li, 'p', `ID: ${p.product_id || 'unavailable'}`);
    add(li, 'p', `Category: ${p.category || 'unavailable'}`);
    add(li, 'p', isWhole(p.price) && p.price > 0 ? `Price: ${p.price}` : 'Price unavailable');
    if (!isWhole(p.stock)) add(li, 'p', 'Stock unavailable');
    else if (p.stock === 0) add(li, 'p', 'Out of stock', 'out');
    else add(li, 'p', `In stock: ${p.stock}`);
    const bad = problems(p);
    if (bad.length) add(li, 'p', `Data error: ${bad.join(', ')}`, 'invalid');
    $('products').appendChild(li);
  }
  $('status').textContent = shown.length
    ? `Showing ${shown.length} of ${products.length} products`
    : 'No products found';
}

function setup() {
  const cats = [...new Set(products.map((p) => p.category).filter(Boolean))].sort();
  for (const c of cats) $('category').add(new Option(c, c));

  const ids = products.map((p) => p.product_id);
  const repeated = new Set(ids.filter((id, i) => ids.indexOf(id) !== i));
  const invalid = products.filter((p) => problems(p).length).length;
  const notes = [];
  if (repeated.size) notes.push(`${repeated.size} product IDs are repeated.`);
  if (invalid) notes.push(`${invalid} records have data errors.`);
  $('warning').textContent = notes.join(' ');
  $('warning').hidden = !notes.length;
  render();
}

$('filters').addEventListener('input', render);
$('filters').addEventListener('submit', (e) => e.preventDefault());
$('filters').addEventListener('reset', () => setTimeout(render));

fetch(file)
  .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then((data) => { products = data; setup(); })
  .catch(() => { $('status').textContent = 'Could not load product data.'; });
