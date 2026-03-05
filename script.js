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
    name: "Teclado MecÃ¡nico Red Switch",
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
    name: "AudÃ­fonos Gamer 7.1",
    priceGTQ: 499.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 7,
    name: "Webcam Full HD 1080p",
    priceGTQ: 429.0,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 8,
    name: "Memoria RAM DDR4 16GB",
    priceGTQ: 679.0,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 9,
    name: "Router WiFi 6 Dual Band",
    priceGTQ: 849.99,
    image: "https://images.unsplash.com/photo-1647929885318-35f56ac18c4f?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 10,
    name: "Impresora Multifuncional",
    priceGTQ: 1299.5,
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 11,
    name: "Tarjeta Grafica RTX 4060",
    priceGTQ: 3799.0,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 12,
    name: "Disco Duro Externo 2TB",
    priceGTQ: 749.0,
    image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 13,
    name: "UPS 1200VA",
    priceGTQ: 1149.0,
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 14,
    name: "Silla Ergonomica de Oficina",
    priceGTQ: 1899.0,
    image: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 15,
    name: "Microfono USB Condensador",
    priceGTQ: 559.0,
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 16,
    name: "Base Refrigerante para Laptop",
    priceGTQ: 289.0,
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1000&q=80",
  },
];

/* Estado global de la tienda */
const state = {
  cart: [],
  currency: "GTQ",
  exchangeRate: 7.8, // 1 USD = 7.8 GTQ (valor demo)
  paymentValidated: false,
};

/* Referencias rÃ¡pidas al DOM */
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

/* Convierte y formatea precio segÃºn moneda seleccionada */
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

/* Renderiza tarjetas de productos en el catÃ¡logo */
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

/* Valida nombre, nÃºmero, expiraciÃ³n y CVV */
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

/* Mientras escribe, permite solo nÃºmeros y recorta a 16 dÃ­gitos exactos como mÃ¡ximo */
cardNumberInput.addEventListener("input", () => {
  cardNumberInput.value = cardNumberInput.value.replace(/\D/g, "").slice(0, 16);
});

/* ExpiraciÃ³n: permite solo nÃºmeros y agrega "/" automÃ¡tico para formato MM/AA */
cardExpiryInput.addEventListener("input", () => {
  const digits = cardExpiryInput.value.replace(/\D/g, "").slice(0, 4);
  cardExpiryInput.value =
    digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
});

/* CVV: permite solo nÃºmeros y restringe longitud a 4 como mÃ¡ximo */
cardCVVInput.addEventListener("input", () => {
  cardCVVInput.value = cardCVVInput.value.replace(/\D/g, "").slice(0, 4);
});

/* Genera una factura PDF con estilo profesional (encabezado, tabla, totales y pie) */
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
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const now = new Date();

  /* Datos para encabezado de factura */
  const customerName = document.getElementById("cardName").value.trim() || "Cliente";
  const cardNumber = cardNumberInput.value.replace(/\D/g, "");
  const maskedCard = `**** **** **** ${cardNumber.slice(-4)}`;
  const invoiceNumber = `FAC-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;

  /* Calcula totales: subtotal + IVA + total final */
  const subtotalGTQ = calculateTotalGTQ();
  const ivaGTQ = subtotalGTQ * 0.12;
  const totalGTQ = subtotalGTQ + ivaGTQ;

  /* Banner superior */
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 34, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("FACTURA", margin, 14);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Tienda de Informatica", margin, 20);
  doc.text("Ciudad de Guatemala, Guatemala", margin, 25);
  doc.text("NIT: 1234567-8", margin, 30);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(`No. ${invoiceNumber}`, pageWidth - margin - 55, 14);
  doc.setFont("helvetica", "normal");
  doc.text(`Fecha: ${now.toLocaleDateString("es-GT")}`, pageWidth - margin - 55, 20);
  doc.text(`Hora: ${now.toLocaleTimeString("es-GT")}`, pageWidth - margin - 55, 25);
  doc.text(`Moneda: ${state.currency}`, pageWidth - margin - 55, 30);

  /* Bloques de cliente y forma de pago */
  let y = 43;
  doc.setTextColor(15, 23, 42);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, y, pageWidth - margin * 2, 24, 2, 2, "S");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Facturar a:", margin + 3, y + 7);
  doc.setFont("helvetica", "normal");
  doc.text(customerName, margin + 3, y + 13);
  doc.text(`Tarjeta: ${maskedCard}`, margin + 3, y + 19);
  doc.text("Metodo: Tarjeta de credito/debito", pageWidth / 2 + 8, y + 13);
  doc.text("Estado: Pago validado", pageWidth / 2 + 8, y + 19);

  /* Encabezado de tabla */
  y = 74;
  doc.setFillColor(14, 165, 233);
  doc.rect(margin, y, pageWidth - margin * 2, 9, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Producto", margin + 3, y + 6);
  doc.text("Cant.", 118, y + 6);
  doc.text("Precio Unit.", 136, y + 6);
  doc.text("Subtotal", 170, y + 6);

  /* Filas de productos con lineas de separacion y salto de pagina */
  y += 9;
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);

  state.cart.forEach((item) => {
    if (y > pageHeight - 38) {
      doc.addPage();
      y = 20;
      doc.setFillColor(14, 165, 233);
      doc.rect(margin, y, pageWidth - margin * 2, 9, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.text("Producto", margin + 3, y + 6);
      doc.text("Cant.", 118, y + 6);
      doc.text("Precio Unit.", 136, y + 6);
      doc.text("Subtotal", 170, y + 6);
      y += 9;
      doc.setTextColor(15, 23, 42);
      doc.setFont("helvetica", "normal");
    }

    const nameLines = doc.splitTextToSize(item.name, 92);
    const rowHeight = Math.max(8, nameLines.length * 4.5 + 2);
    const unitPrice = formatPrice(item.priceGTQ);
    const rowSubtotal = formatPrice(item.priceGTQ * item.quantity);

    doc.text(nameLines, margin + 3, y + 5);
    doc.text(String(item.quantity), 120, y + 5);
    doc.text(unitPrice, 136, y + 5);
    doc.text(rowSubtotal, 170, y + 5);
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y + rowHeight, pageWidth - margin, y + rowHeight);
    y += rowHeight + 1;
  });

  /* Caja de resumen financiero */
  const summaryTop = Math.min(y + 6, pageHeight - 54);
  const boxX = pageWidth - margin - 70;
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(boxX, summaryTop, 70, 36, 2, 2, "S");
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Subtotal:", boxX + 4, summaryTop + 8);
  doc.text(formatPrice(subtotalGTQ), boxX + 44, summaryTop + 8);
  doc.text("IVA (12%):", boxX + 4, summaryTop + 16);
  doc.text(formatPrice(ivaGTQ), boxX + 44, summaryTop + 16);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Total:", boxX + 4, summaryTop + 28);
  doc.text(formatPrice(totalGTQ), boxX + 44, summaryTop + 28);

  /* Pie de factura */
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text("Gracias por su compra. Documento generado automaticamente por el sistema.", margin, pageHeight - 12);
  doc.text("Para soporte: soporte@tiendainfo.com | +502 2222-2222", margin, pageHeight - 7);

  doc.save(`factura-${invoiceNumber}.pdf`);
}

/* Eventos globales del catÃ¡logo y carrito */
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

/* VacÃ­a carrito completo y reinicia validaciÃ³n */
clearCartBtn.addEventListener("click", () => {
  state.cart = [];
  state.paymentValidated = false;
  paymentMessage.textContent = "";
  paymentMessage.className = "message";
  renderCart();
});

/* Al enviar formulario, valida datos mÃ­nimos de pago */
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
    paymentMessage.textContent = "Datos invÃ¡lidos. Revisa nombre, tarjeta, expiraciÃ³n y CVV.";
    paymentMessage.className = "message error";
    state.paymentValidated = false;
  }
});

/* BotÃ³n de exportaciÃ³n a PDF */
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

/* InicializaciÃ³n de la app */
function init() {
  loadTheme();
  renderProducts();
  renderCart();
}

init();
