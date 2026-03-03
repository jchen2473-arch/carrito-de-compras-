/* Datos base de productos (precios en Quetzales) */
const products = [
  {
    id: 1,
    name: "Laptop Lenovo ThinkPad E14",
    priceGTQ: 6499.99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    name: "Mouse Logitech MX Master",
    priceGTQ: 699.0,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    name: "Teclado Mecánico Red Switch",
    priceGTQ: 899.5,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 4,
    name: "Monitor 24 pulgadas Full HD",
    priceGTQ: 1599.0,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    name: "SSD NVMe 1TB",
    priceGTQ: 899.0,
    image: "https://images.unsplash.com/photo-1591799265444-d66432b91588?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 6,
    name: "Audífonos Gamer 7.1",
    priceGTQ: 499.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80",
  },
];

/* Estado global de la tienda */
const state = {
  cart: [],
  currency: "GTQ",
  exchangeRate: 7.8, // 1 USD = 7.8 GTQ (valor demo)
  paymentValidated: false,
};

/* Referencias rápidas al DOM */
const productGrid = document.getElementById("productGrid");
const cartList = document.getElementById("cartList");
const totalPrice = document.getElementById("totalPrice");
const clearCartBtn = document.getElementById("clearCartBtn");
const currencySelect = document.getElementById("currency");
const paymentForm = document.getElementById("paymentForm");
const paymentMessage = document.getElementById("paymentMessage");
const pdfBtn = document.getElementById("pdfBtn");
const themeToggle = document.getElementById("themeToggle");
const cardNumberInput = document.getElementById("cardNumber");
const cardExpiryInput = document.getElementById("cardExpiry");
const cardCVVInput = document.getElementById("cardCVV");
const previewModal = document.getElementById("previewModal");
const previewImage = document.getElementById("previewImage");
const previewName = document.getElementById("previewName");
const previewPrice = document.getElementById("previewPrice");
const closePreview = document.getElementById("closePreview");

/* Convierte y formatea precio según moneda seleccionada */
function formatPrice(valueGTQ) {
  if (state.currency === "USD") {
    const usdValue = valueGTQ / state.exchangeRate;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(usdValue);
  }

  return new Intl.NumberFormat("es-GT", {
    style: "currency",
    currency: "GTQ",
    minimumFractionDigits: 2,
  }).format(valueGTQ);
}

/* Renderiza tarjetas de productos en el catálogo */
function renderProducts() {
  productGrid.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img class="product-image" src="${product.image}" alt="${product.name}" data-id="${product.id}">
      <div class="card-body">
        <h3>${product.name}</h3>
        <p>${formatPrice(product.priceGTQ)}</p>
        <button class="btn primary" data-action="add" data-id="${product.id}" type="button">Agregar al carrito</button>
      </div>
    `;
    productGrid.appendChild(card);
  });
}

/* Agrega producto; si existe en carrito solo aumenta cantidad */
function addToCart(productId) {
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    const product = products.find((item) => item.id === productId);
    state.cart.push({ ...product, quantity: 1 });
  }
  renderCart();
}

/* Elimina una unidad del producto; si queda en 0 lo quita */
function removeFromCart(productId) {
  const index = state.cart.findIndex((item) => item.id === productId);
  if (index === -1) return;

  state.cart[index].quantity -= 1;
  if (state.cart[index].quantity <= 0) {
    state.cart.splice(index, 1);
  }
  renderCart();
}

/* Calcula el total sumando cantidad * precio */
function calculateTotalGTQ() {
  return state.cart.reduce((sum, item) => sum + item.priceGTQ * item.quantity, 0);
}

/* Dibuja el carrito y el total en pantalla */
function renderCart() {
  cartList.innerHTML = "";

  if (state.cart.length === 0) {
    cartList.innerHTML = "<li>No hay productos en el carrito.</li>";
    totalPrice.textContent = formatPrice(0);
    return;
  }

  state.cart.forEach((item) => {
    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <div>
        <strong>${item.name}</strong><br>
        <small>Cantidad: ${item.quantity} | Subtotal: ${formatPrice(item.priceGTQ * item.quantity)}</small>
      </div>
      <button class="btn warn" data-action="remove" data-id="${item.id}" type="button">Quitar</button>
    `;
    cartList.appendChild(li);
  });

  totalPrice.textContent = formatPrice(calculateTotalGTQ());
}

/* Abre modal de vista previa con imagen y precio del producto */
function openPreview(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  previewImage.src = product.image;
  previewImage.alt = product.name;
  previewName.textContent = product.name;
  previewPrice.textContent = formatPrice(product.priceGTQ);
  previewModal.showModal();
}

/* Valida nombre, número, expiración y CVV */
function validatePayment() {
  const name = document.getElementById("cardName").value.trim();
  const numberRaw = document.getElementById("cardNumber").value.replace(/\s+/g, "");
  const expiry = document.getElementById("cardExpiry").value.trim();
  const cvv = document.getElementById("cardCVV").value.trim();

  const validName = name.length >= 5;
  const validCard = /^\d{16}$/.test(numberRaw);
  const validExpiry = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
  const validCVV = /^\d{3,4}$/.test(cvv);

  return validName && validCard && validExpiry && validCVV;
}

/* Mientras escribe, permite solo números y recorta a 16 dígitos exactos como máximo */
cardNumberInput.addEventListener("input", () => {
  cardNumberInput.value = cardNumberInput.value.replace(/\D/g, "").slice(0, 16);
});

/* Expiración: permite solo números y agrega "/" automático para formato MM/AA */
cardExpiryInput.addEventListener("input", () => {
  const digits = cardExpiryInput.value.replace(/\D/g, "").slice(0, 4);
  cardExpiryInput.value =
    digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
});

/* CVV: permite solo números y restringe longitud a 4 como máximo */
cardCVVInput.addEventListener("input", () => {
  cardCVVInput.value = cardCVVInput.value.replace(/\D/g, "").slice(0, 4);
});

/* Genera recibo PDF con resumen de carrito y total */
function generatePDFReceipt() {
  if (!state.paymentValidated) {
    paymentMessage.textContent = "Primero valida el pago para poder generar el recibo.";
    paymentMessage.className = "message error";
    return;
  }

  if (state.cart.length === 0) {
    paymentMessage.textContent = "No hay productos en el carrito para generar recibo.";
    paymentMessage.className = "message error";
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("Recibo de compra - Tienda de Informática", 14, 16);
  doc.setFontSize(11);
  doc.text(`Fecha: ${new Date().toLocaleString("es-GT")}`, 14, 24);
  doc.text(`Moneda: ${state.currency}`, 14, 31);

  let y = 41;
  state.cart.forEach((item) => {
    const line = `${item.name} x${item.quantity} - ${formatPrice(item.priceGTQ * item.quantity)}`;
    doc.text(line, 14, y);
    y += 8;
  });

  y += 6;
  doc.setFontSize(13);
  doc.text(`Total: ${formatPrice(calculateTotalGTQ())}`, 14, y);
  doc.save("recibo-compra.pdf");
}

/* Eventos globales del catálogo y carrito */
document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const action = target.dataset.action;
  const id = Number(target.dataset.id);

  if (action === "add" && id) {
    addToCart(id);
  }

  if (action === "remove" && id) {
    removeFromCart(id);
  }

  if (target.classList.contains("product-image") && id) {
    openPreview(id);
  }
});

/* Cambia moneda y vuelve a pintar precios */
currencySelect.addEventListener("change", (event) => {
  state.currency = event.target.value;
  renderProducts();
  renderCart();
});

/* Vacía carrito completo y reinicia validación */
clearCartBtn.addEventListener("click", () => {
  state.cart = [];
  state.paymentValidated = false;
  paymentMessage.textContent = "";
  paymentMessage.className = "message";
  renderCart();
});

/* Al enviar formulario, valida datos mínimos de pago */
paymentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (state.cart.length === 0) {
    paymentMessage.textContent = "Agrega productos al carrito antes de validar el pago.";
    paymentMessage.className = "message error";
    state.paymentValidated = false;
    return;
  }

  if (validatePayment()) {
    paymentMessage.textContent = "Pago validado correctamente. Ya puedes generar el PDF.";
    paymentMessage.className = "message ok";
    state.paymentValidated = true;
  } else {
    paymentMessage.textContent = "Datos inválidos. Revisa nombre, tarjeta, expiración y CVV.";
    paymentMessage.className = "message error";
    state.paymentValidated = false;
  }
});

/* Botón de exportación a PDF */
pdfBtn.addEventListener("click", generatePDFReceipt);

/* Cierra modal de vista previa */
closePreview.addEventListener("click", () => previewModal.close());

/* Cierra modal al hacer click fuera del contenido */
previewModal.addEventListener("click", (event) => {
  const rect = previewModal.getBoundingClientRect();
  const clickInside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;

  if (!clickInside) previewModal.close();
});

/* Modo oscuro/claro con persistencia local */
themeToggle.addEventListener("click", () => {
  const enabled = document.body.classList.toggle("dark");
  localStorage.setItem("theme", enabled ? "dark" : "light");
  themeToggle.textContent = enabled ? "Modo Claro" : "Modo Oscuro";
});

/* Carga tema guardado si existe */
function loadTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "Modo Claro";
  }
}

/* Inicialización de la app */
function init() {
  loadTheme();
  renderProducts();
  renderCart();
}

init();
