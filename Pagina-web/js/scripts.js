document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('products-grid');
  const cartBtn = document.getElementById('cart-btn');
  const badge = document.getElementById('cart-count');
  let cartQty = 0;

  function toARS(val) {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(val);
  }

  function productCard(product) {
    const el = document.createElement('article');
    el.className = 'card';
    el.innerHTML = `
      <img class="card__img" src="${product.image}" alt="${product.name}">
      <div class="card__title">${product.name}</div>
      <div class="card__specs">${product.specs}</div>
      <div class="card__price">${toARS(product.price)}</div>
      <div class="card__actions">
        <button class="btn-card" aria-label="Comprar ${product.name}">
          <img src="assets/images/icons/icon-cart.svg" alt="Carrito"> Comprar
        </button>
      </div>
    `;
    el.querySelector('.btn-card').onclick = () => {
      cartQty++;
      badge.textContent = cartQty;
      badge.hidden = false;
      el.querySelector('.btn-card').disabled = true;
      el.querySelector('.btn-card').textContent = "Agregado!";
      setTimeout(() => {
        el.querySelector('.btn-card').disabled = false;
        el.querySelector('.btn-card').innerHTML = `<img src="assets/images/icons/icon-cart.svg" alt="Carrito"> Comprar`;
      }, 900);
    };
    return el;
  }

  fetch('data/products.json')
    .then(res => res.json())
    .then(products => {
      grid.innerHTML = '';
      products.forEach(prod => grid.appendChild(productCard(prod)));
      grid.classList.add('in-view');
    });

  cartBtn.onclick = () => {
    if (cartQty === 0) return alert("Tu carrito está vacío.");
    alert(`Productos en carrito: ${cartQty}. Checkout disponible pronto.`);
  };
});