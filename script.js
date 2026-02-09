// Data produk
const products = [
  { id: 1, name: "Laptop Gaming", price: 15000000 },
  { id: 2, name: "Smartphone Pro", price: 8000000 },
  { id: 3, name: "Headset Bluetooth", price: 500000 },
  { id: 4, name: "Mouse Wireless", price: 250000 },
  { id: 5, name: "Keyboard Mekanik", price: 1200000 },
  { id: 6, name: "Monitor 27\"", price: 3500000 }
];

// Keranjang
let cart = [];

// DOM Elements
const productListEl = document.getElementById('product-list');
const cartItemsEl = document.getElementById('cart-items');
const totalPriceEl = document.getElementById('total-price');
const adminModal = document.getElementById('admin-modal');
const adminLoginBtn = document.getElementById('admin-login-btn');
const closeBtn = document.querySelector('.close');
const adminLoginForm = document.getElementById('admin-login-form');

// Render produk
function renderProducts() {
  productListEl.innerHTML = '';
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-img">Gambar ${product.name}</div>
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-price">Rp${product.price.toLocaleString('id-ID')}</div>
        <button class="btn add-to-cart" data-id="${product.id}">Tambah ke Keranjang</button>
      </div>
    `;
    productListEl.appendChild(card);
  });

  // Tambahkan event listener ke tombol
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
  });
}

// Tambah ke keranjang
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  showNotification(`${product.name} ditambahkan ke keranjang!`);
}

// Update tampilan keranjang
function updateCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p>Keranjang Anda kosong.</p>';
    totalPriceEl.textContent = '0';
    return;
  }

  cartItemsEl.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div>
        <strong>${item.name}</strong> × ${item.quantity}
      </div>
      <div>
        Rp${itemTotal.toLocaleString('id-ID')}
        <button class="remove-item" data-id="${item.id}">Hapus</button>
      </div>
    `;
    cartItemsEl.appendChild(itemEl);
  });

  totalPriceEl.textContent = total.toLocaleString('id-ID');

  // Event listener hapus
  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      cart = cart.filter(item => item.id !== id);
      updateCart();
    });
  });
}

// Notifikasi sederhana
function showNotification(message) {
  const notif = document.createElement('div');
  notif.innerText = message;
  notif.style.position = 'fixed';
  notif.style.bottom = '20px';
  notif.style.right = '20px';
  notif.style.backgroundColor = '#4a6cf7';
  notif.style.color = 'white';
  notif.style.padding = '12px 20px';
  notif.style.borderRadius = '8px';
  notif.style.zIndex = '2000';
  document.body.appendChild(notif);

  setTimeout(() => {
    notif.remove();
  }, 3000);
}

// Modal Admin
adminLoginBtn.addEventListener('click', (e) => {
  e.preventDefault();
  adminModal.classList.remove('hidden');
});

closeBtn.addEventListener('click', () => {
  adminModal.classList.add('hidden');
});

window.addEventListener('click', (e) => {
  if (e.target === adminModal) {
    adminModal.classList.add('hidden');
  }
});

adminLoginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const password = document.getElementById('admin-password').value;
  if (password === 'admin123') { // Password demo
    alert('Login berhasil! (Fitur admin bisa dikembangkan lebih lanjut)');
    adminModal.classList.add('hidden');
    adminLoginForm.reset();
  } else {
    alert('Password salah!');
  }
});

// Inisialisasi
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCart();
});