const categories = [
  { emoji: '🍕', name: 'Pizza' },
  { emoji: '🍔', name: 'Burgers' },
  { emoji: '🌮', name: 'Mexican' },
  { emoji: '🍜', name: 'Asian' },
  { emoji: '🥗', name: 'Healthy' },
  { emoji: '🍣', name: 'Sushi' },
  { emoji: '🍰', name: 'Desserts' },
  { emoji: '☕', name: 'Coffee' },
];

const restaurants = [
  { id: 1, name: "Tony's Pizzeria", cuisine: 'Pizza, Italian', emoji: '🍕', bg: '#ffe5d0', rating: 4.6, time: 22, price: 12.99 },
  { id: 2, name: 'Burger Republic', cuisine: 'Burgers, American', emoji: '🍔', bg: '#fff3c4', rating: 4.4, time: 18, price: 10.50 },
  { id: 3, name: 'El Patio Taqueria', cuisine: 'Mexican, Tacos', emoji: '🌮', bg: '#ffd6a5', rating: 4.7, time: 30, price: 14.00 },
  { id: 4, name: 'Sakura Sushi', cuisine: 'Japanese, Sushi', emoji: '🍣', bg: '#d0f0fd', rating: 4.8, time: 35, price: 19.99 },
  { id: 5, name: 'Green & Grain', cuisine: 'Salads, Healthy', emoji: '🥗', bg: '#d4f4dd', rating: 4.5, time: 20, price: 13.25 },
  { id: 6, name: 'Wok This Way', cuisine: 'Chinese, Noodles', emoji: '🍜', bg: '#ffe0e9', rating: 4.3, time: 28, price: 11.75 },
  { id: 7, name: 'Sweet Spot Bakery', cuisine: 'Desserts, Coffee', emoji: '🍰', bg: '#f3e5f5', rating: 4.6, time: 15, price: 8.50 },
  { id: 8, name: 'Brew & Bean', cuisine: 'Coffee, Breakfast', emoji: '☕', bg: '#e8d5b5', rating: 4.5, time: 12, price: 7.99 },
  { id: 9, name: 'Smokin\' BBQ Pit', cuisine: 'BBQ, American', emoji: '🍖', bg: '#fadbd8', rating: 4.7, time: 40, price: 18.50 },
  { id: 10, name: 'Pho Real', cuisine: 'Vietnamese, Soup', emoji: '🍲', bg: '#fcf3cf', rating: 4.4, time: 25, price: 13.99 },
  { id: 11, name: 'Mediterranean Grill', cuisine: 'Greek, Mediterranean', emoji: '🥙', bg: '#d6eaf8', rating: 4.6, time: 28, price: 14.50 },
  { id: 12, name: 'Donut Daydream', cuisine: 'Donuts, Coffee', emoji: '🍩', bg: '#fdebd0', rating: 4.2, time: 14, price: 6.99 },
];

const cart = {};

function renderCategories() {
  const grid = document.getElementById('cat-grid');
  grid.innerHTML = categories.map(c => `
    <div class="cat-card" onclick="filterByCategory('${c.name}')">
      <span class="cat-emoji">${c.emoji}</span>
      <div class="cat-name">${c.name}</div>
    </div>
  `).join('');
}

function renderRestaurants(list) {
  const grid = document.getElementById('rest-grid');
  if (list.length === 0) {
    grid.innerHTML = '<p style="color:#686b78;grid-column:1/-1;text-align:center;padding:40px">No restaurants match your filter.</p>';
    return;
  }
  grid.innerHTML = list.map(r => `
    <div class="rest-card">
      <div class="rest-img" style="background:${r.bg}">${r.emoji}</div>
      <div class="rest-info">
        <div class="rest-name">${r.name}</div>
        <div class="rest-cuisine">${r.cuisine}</div>
        <div class="rest-meta">
          <span class="rating">★ ${r.rating}</span>
          <span>${r.time} min · $${r.price.toFixed(2)}</span>
        </div>
        <button class="add-btn" onclick="addToCart(${r.id})">Add to cart</button>
      </div>
    </div>
  `).join('');
}

function addToCart(id) {
  const r = restaurants.find(x => x.id === id);
  if (!r) return;
  if (cart[id]) cart[id].qty += 1;
  else cart[id] = { ...r, qty: 1 };
  renderCart();
  openCart();
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  renderCart();
}

function renderCart() {
  const items = Object.values(cart);
  const itemsEl = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  const countEl = document.getElementById('cart-count');

  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.price, 0);

  countEl.textContent = count;
  totalEl.textContent = total.toFixed(2);

  if (items.length === 0) {
    itemsEl.innerHTML = '<div class="empty-cart">Cart empty. Add something tasty!</div>';
    return;
  }
  itemsEl.innerHTML = items.map(i => `
    <div class="cart-item">
      <div>
        <div class="cart-item-name">${i.name}</div>
        <div class="cart-item-price">$${i.price.toFixed(2)} each</div>
      </div>
      <div class="qty-ctrl">
        <button onclick="changeQty(${i.id}, -1)">−</button>
        <span>${i.qty}</span>
        <button onclick="changeQty(${i.id}, 1)">+</button>
      </div>
    </div>
  `).join('');
}

function openCart() { document.getElementById('cart-drawer').classList.add('open'); }
function closeCart() { document.getElementById('cart-drawer').classList.remove('open'); }

function filterByCategory(name) {
  document.getElementById('search-input').value = name;
  filterByQuery();
  document.querySelector('.restaurants').scrollIntoView({ behavior: 'smooth' });
}

function filterByQuery() {
  const q = document.getElementById('search-input').value.toLowerCase().trim();
  if (!q) { renderRestaurants(restaurants); return; }
  renderRestaurants(restaurants.filter(r =>
    r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q)
  ));
}

function applyFilter(type) {
  let list = [...restaurants];
  if (type === 'fast') list = list.filter(r => r.time <= 25);
  if (type === 'rating') list = list.filter(r => r.rating >= 4.5);
  if (type === 'cheap') list = list.filter(r => r.price < 15);
  renderRestaurants(list);
}

document.addEventListener('DOMContentLoaded', () => {
  renderCategories();
  renderRestaurants(restaurants);
  renderCart();

  document.getElementById('cart-close').addEventListener('click', closeCart);
  document.querySelector('.cart-btn').addEventListener('click', (e) => {
    e.preventDefault(); openCart();
  });

  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      applyFilter(chip.dataset.filter);
    });
  });
});
