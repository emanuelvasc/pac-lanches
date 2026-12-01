/* ============================================================
   PAC LANCHES — script.js
   1. Configuração  2. Dados  3. Estado/Storage  4. Utilidades
   5. Carrinho  6. Pedidos  7. Auth  8. Componentes  9. Páginas
   10. Router  11. Eventos  12. Init
   ============================================================ */

/* ===== 1. CONFIGURAÇÃO ===== */
const CONFIG = {
  name: "PAC Lanches",
  city: "Muriaé - MG",
  whatsapp: "5532999999999",
  whatsappLabel: "(32) 99999-9999",
  instagram: "https://instagram.com/paclanches",
  instagramHandle: "@paclanches",
  address: "Endereço a confirmar - Muriaé, MG",
};

/* ===== 2. DADOS ===== */
const IMAGES = {
  hero: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/04d29d0ce0b64cf3a09dd6fc8eb18cf2_generated_5c2a5040.png",
  cachorrao: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/14c3d9676d4bfe7e367a756f5f7b80e4_generated_cd8315e2.png",
  cachorrinho: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/ab2fc2f275b82dbd821449fc055f60a3_generated_97c9d05f.png",
  hamburguer: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/01a028ca1a4cd232a7017644f0a0874d_generated_0c409998.jpg",
  xburguer: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/8f0525e873391a78b48d84a4c6309d59_generated_7906c4aa.png",
  xsalada: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/1f389a6a770bdc70cba9ef2f7e0729f8_generated_de98a32d.png",
  xbacon: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/5423ed28f27fb2016f78cfc3703d7e75_generated_5c5c4167.png",
  duplo: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/ebf74187d9018ac2bb3d33a3c915824d_generated_72aaadd3.png",
  batata: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/67e6993ea39db2bef6d249ea94230038_generated_c2ea4db1.png",
  mista: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/dd9ce6fcc91c623c58b8db1b83e58634_generated_6e4d6152.png",
  combo: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/e0ce89fa14fbf9b9078161bd2de039ea_generated_527098e1.png",
  refri: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/f8b56c0b47bafc6aa15ce07998e83a1c_generated_90d5c71e.png",
  milkshake: "https://media.base44.com/images/public/6b0f0f947f781d082012e271/59767e9b423d1fc2ba4b244c1505994a_generated_f3ec1715.png",
  fachada: "https://media.base44.com/images/public/user_69a9c2a1ef0173a4c5a71355/6af3c0447d920dcf5b770c9372594bba_image.png",
  bandeja: "https://media.base44.com/images/public/user_69a9c2a1ef0173a4c5a71355/aa769cf0a1c4c883f784949ad83fa792_image.png",
  madeira: "https://media.base44.com/images/public/user_69a9c2a1ef0173a4c5a71355/75b7b7e3c03f93c63271e2b2e88534c6_image.png",
  maos: "https://media.base44.com/images/public/user_69a9c2a1ef0173a4c5a71355/f5d518546da06efa1ef10b5b2ed35f1c_image.png",
  logo: "https://storage.googleapis.com/prod-cardapio-web/uploads/company/logo/14331/4b4ccba5Sem_nome__Logotipo_.png",
};

const PRODUCTS = [
  { id: "cachorrao-pac", name: "Cachorrão PAC", desc: "Pão macio, salsicha artesanal, queijo derretido, milho, batata palha e o molho da casa.", price: 32.9, promo: 27.9, cat: "cachorrao", img: IMAGES.cachorrao, best: true },
  { id: "cachorrao-duplo", name: "Cachorrão Duplo Bacon", desc: "Duas salsichas, cheddar cremoso, bacon crocante e batata palha em camadas generosas.", price: 39.9, promo: null, cat: "cachorrao", img: IMAGES.bandeja, best: false },
  { id: "cachorrinho-tradicional", name: "Cachorrinho Tradicional", desc: "O clássico do bairro: salsicha, purê, milho e batata palha no pão fresquinho.", price: 18.9, promo: null, cat: "cachorrinho", img: IMAGES.cachorrinho, best: false },
  { id: "cachorrinho-completo", name: "Cachorrinho Completo", desc: "Salsicha, queijo, presunto, milho, ervilha, tomate e molhos da casa.", price: 24.9, promo: 21.9, cat: "cachorrinho", img: IMAGES.madeira, best: false },
  { id: "hamburguer-classico", name: "Hambúrguer Clássico", desc: "Blend bovino 160g, queijo cheddar, picles e molho especial no pão brioche.", price: 26.9, promo: null, cat: "hamburguer", img: IMAGES.hamburguer, best: false },
  { id: "hamburguer-duplo", name: "Hambúrguer Duplo Cheddar", desc: "Dois blends de 160g, cheddar derretido e cebola caramelizada.", price: 34.9, promo: 29.9, cat: "hamburguer", img: IMAGES.duplo, best: true },
  { id: "x-burguer", name: "X-Burguer", desc: "Pão, blend 150g, queijo prato e presunto. Simples, direto e delicioso.", price: 24.9, promo: null, cat: "xburguer", img: IMAGES.xburguer, best: false },
  { id: "x-salada", name: "X-Salada", desc: "Blend 150g, queijo, alface americana, tomate e maionese artesanal.", price: 27.9, promo: null, cat: "xsalada", img: IMAGES.xsalada, best: false },
  { id: "x-bacon", name: "X-Bacon", desc: "Blend 160g, cheddar, fatias generosas de bacon e molho barbecue.", price: 32.9, promo: null, cat: "xbacon", img: IMAGES.xbacon, best: true },
  { id: "x-bacon-duplo", name: "X-Bacon Duplo", desc: "Dois blends, dobro de cheddar e dobro de bacon. Para fome de chefe final.", price: 39.9, promo: 34.9, cat: "xbacon", img: IMAGES.xbacon, best: false },
  { id: "porcao-batata", name: "Porção de Batata Frita", desc: "Batata sequinha e crocante com sal fino. Serve duas pessoas.", price: 22.9, promo: null, cat: "porcoes", img: IMAGES.batata, best: false },
  { id: "porcao-mista", name: "Porção Mista", desc: "Batata frita, calabresa acebolada e frango crocante na mesma cesta.", price: 34.9, promo: 29.9, cat: "porcoes", img: IMAGES.mista, best: false },
  { id: "batata-cheddar", name: "Batata Cheddar & Bacon", desc: "Batata frita coberta com cheddar cremoso e bacon em cubos.", price: 27.9, promo: null, cat: "porcoes", img: IMAGES.batata, best: false },
  { id: "combo-pac", name: "Combo Pac-Man", desc: "X-Bacon + batata frita + refrigerante lata. O power-up completo.", price: 44.9, promo: 39.9, cat: "combos", img: IMAGES.combo, best: true, combo: true },
  { id: "combo-duplo", name: "Combo Duplo Nível", desc: "Dois burgers, porção de batata grande e duas bebidas para dividir.", price: 59.9, promo: null, cat: "combos", img: IMAGES.combo, best: false, combo: true },
  { id: "refri-lata", name: "Refrigerante Lata 350ml", desc: "Gelado, do jeito que combina com lanche quente.", price: 6.9, promo: null, cat: "bebidas", img: IMAGES.refri, best: false },
  { id: "refri-1l", name: "Refrigerante 1 Litro", desc: "Garrafa de 1L para acompanhar a galera toda.", price: 10.9, promo: null, cat: "bebidas", img: IMAGES.refri, best: false },
  { id: "milkshake", name: "Milkshake de Chocolate", desc: "Cremoso, com chantilly e raspas de chocolate por cima.", price: 19.9, promo: null, cat: "bebidas", img: IMAGES.milkshake, best: false },
  { id: "agua", name: "Água Mineral 500ml", desc: "Com ou sem gás, sempre gelada.", price: 4.9, promo: null, cat: "bebidas", img: IMAGES.refri, best: false },
  { id: "brownie", name: "Brownie com Sorvete", desc: "Brownie morno de chocolate com bola de sorvete de creme.", price: 16.9, promo: null, cat: "outros", img: IMAGES.milkshake, best: false },
];

const CATEGORIES = [
  { id: "todos", label: "Todos", emoji: "✨" },
  { id: "cachorrao", label: "Cachorrão", emoji: "🌭" },
  { id: "cachorrinho", label: "Cachorrinho", emoji: "🥖" },
  { id: "hamburguer", label: "Hambúrguer", emoji: "🍔" },
  { id: "xburguer", label: "X-Burguer", emoji: "🧀" },
  { id: "xsalada", label: "X-Salada", emoji: "🥗" },
  { id: "xbacon", label: "X-Bacon", emoji: "🥓" },
  { id: "porcoes", label: "Porções", emoji: "🍟" },
  { id: "combos", label: "Combos", emoji: "🎁" },
  { id: "bebidas", label: "Bebidas", emoji: "🥤" },
  { id: "outros", label: "Outros", emoji: "🍫" },
];

const COUPONS = [
  { code: "PAC10", type: "percent", value: 10, label: "10% OFF", desc: "10% de desconto em todo o pedido." },
  { code: "PRIMEIRACOMPRA", type: "fixed", value: 5, label: "R$ 5 OFF", desc: "R$ 5,00 de desconto no seu pedido." },
  { code: "COMBO", type: "combo", value: 15, label: "15% OFF combos", desc: "15% de desconto nos combos especiais." },
];

const STATUS = {
  recebido: "Pedido recebido",
  preparando: "Em preparação",
  saiu_entrega: "Saiu para entrega",
  concluido: "Concluído",
  cancelado: "Cancelado",
};

const PAYMENTS = { pix: "Pix", dinheiro: "Dinheiro", cartao: "Cartão na entrega" };
const DELIVERIES = { entrega: "Entrega", retirada: "Retirada no balcão" };

const LS = {
  cart: "pac_cart_v1",
  orders: "pac_orders_v1",
  users: "pac_users_v1",
  session: "pac_session_v1",
  messages: "pac_messages_v1",
};

/* ===== 3. ESTADO ===== */
const state = {
  cart: [],
  coupon: "",
  session: null,
};

const menuState = {};

function getMenuState(prefix) {
  if (!menuState[prefix]) menuState[prefix] = { cat: "todos", q: "", range: "all" };
  return menuState[prefix];
}

/* ===== 4. UTILIDADES ===== */
const brl = (value) =>
  Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const priceOf = (product) => (product.promo != null ? product.promo : product.price);

const discountPct = (product) =>
  product.promo != null ? Math.round((1 - product.promo / product.price) * 100) : 0;

const round2 = (value) => Math.round(value * 100) / 100;

const getProduct = (id) => PRODUCTS.find((product) => product.id === id);

const formatDate = (iso) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    /* armazenamento indisponível */
  }
}

function toast(message, type) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.className = "toast show" + (type === "error" ? " error" : "");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    el.className = "toast" + (type === "error" ? " error" : "");
  }, 2800);
}

async function hashPassword(password) {
  if (window.crypto && window.crypto.subtle && window.TextEncoder) {
    const data = new TextEncoder().encode("pac-lanches::" + password);
    const buffer = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buffer))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }
  let hash = 0;
  for (let index = 0; index < password.length; index += 1) {
    hash = (hash * 31 + password.charCodeAt(index)) | 0;
  }
  return "fb" + Math.abs(hash).toString(16);
}

const ghostSVG = (color, extraClass) =>
  `<svg class="ghost ${extraClass || ""}" viewBox="0 0 24 24" aria-hidden="true"><path fill="${color}" d="M4 21V11a8 8 0 0 1 16 0v10l-2.67-1.9-2.66 1.9-2.67-1.9L9.33 21 6.67 19.1 4 21Z"/><circle cx="9" cy="10.5" r="1.9" fill="#08080A"/><circle cx="15" cy="10.5" r="1.9" fill="#08080A"/></svg>`;

const pacSVG = (extraClass) =>
  `<svg class="pac ${extraClass || ""}" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 50 L85.4 14.6 A50 50 0 1 0 85.4 85.4 Z" fill="#FFC302"/><circle cx="50" cy="30" r="6" fill="#08080A"/></svg>`;

/* ===== 5. CARRINHO ===== */
function loadCart() {
  const saved = readJSON(LS.cart, null);
  if (!saved || !Array.isArray(saved.items)) return;
  state.cart = saved.items
    .filter((item) => getProduct(item.id))
    .map((item) => ({ id: item.id, qty: Math.max(1, Number(item.qty) || 1) }));
  state.coupon = typeof saved.coupon === "string" ? saved.coupon : "";
}

function saveCart() {
  writeJSON(LS.cart, { items: state.cart, coupon: state.coupon });
}

function detailedCart() {
  return state.cart
    .map((item) => {
      const product = getProduct(item.id);
      if (!product) return null;
      const unit = priceOf(product);
      return Object.assign({}, product, { qty: item.qty, unit, line: unit * item.qty });
    })
    .filter(Boolean);
}

function couponDiscount(code, items) {
  const normalized = String(code || "").trim().toUpperCase();
  if (!normalized) return { discount: 0, coupon: null, message: "" };
  const coupon = COUPONS.find((item) => item.code === normalized);
  if (!coupon) return { discount: 0, coupon: null, message: "Cupom inválido." };

  const subtotal = items.reduce((sum, item) => sum + item.line, 0);
  if (subtotal <= 0) return { discount: 0, coupon, message: "Adicione itens ao carrinho." };

  if (coupon.type === "percent") {
    return { discount: round2(subtotal * (coupon.value / 100)), coupon, message: "" };
  }
  if (coupon.type === "fixed") {
    return { discount: round2(Math.min(coupon.value, subtotal)), coupon, message: "" };
  }
  const eligible = items
    .filter((item) => item.combo || item.cat === "combos")
    .reduce((sum, item) => sum + item.line, 0);
  if (eligible <= 0) return { discount: 0, coupon, message: "Este cupom vale apenas para combos." };
  return { discount: round2(eligible * (coupon.value / 100)), coupon, message: "" };
}

function cartTotals() {
  const items = detailedCart();
  const subtotal = round2(items.reduce((sum, item) => sum + item.line, 0));
  const result = couponDiscount(state.coupon, items);
  const discount = result.discount;
  const total = Math.max(0, round2(subtotal - discount));
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  return { items, subtotal, discount, coupon: result.coupon, total, count };
}

function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;
  const existing = state.cart.find((item) => item.id === id);
  if (existing) existing.qty = Math.min(50, existing.qty + 1);
  else state.cart.push({ id, qty: 1 });
  saveCart();
  updateHeader();
  toast(product.name + " no carrinho");
  if (currentPage() === "carrinho") render();
}

function changeQty(id, delta) {
  const item = state.cart.find((entry) => entry.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter((entry) => entry.id !== id);
  if (item.qty > 50) item.qty = 50;
  saveCart();
  updateHeader();
  if (currentPage() === "carrinho") render();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((item) => item.id !== id);
  saveCart();
  updateHeader();
  if (currentPage() === "carrinho") render();
  toast("Item removido do carrinho");
}

function clearCart() {
  state.cart = [];
  state.coupon = "";
  saveCart();
  updateHeader();
  if (currentPage() === "carrinho") render();
  toast("Carrinho limpo");
}

function applyCouponCode(code) {
  const normalized = String(code || "").trim().toUpperCase();
  if (!normalized) {
    toast("Digite um cupom", "error");
    return;
  }
  const result = couponDiscount(normalized, detailedCart());
  if (!result.coupon) {
    toast(result.message || "Cupom inválido", "error");
    return;
  }
  if (result.discount <= 0) {
    toast(result.message, "error");
    return;
  }
  state.coupon = normalized;
  saveCart();
  render();
  toast("Cupom " + normalized + " aplicado");
}

function removeCoupon() {
  state.coupon = "";
  saveCart();
  render();
}

function copyCode(code) {
  const done = () => toast("Cupom " + code + " copiado");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(done).catch(() => toast("Copie o código: " + code, "error"));
  } else {
    toast("Cupom: " + code);
  }
}

/* ===== 6. PEDIDOS ===== */
function loadOrders() {
  const orders = readJSON(LS.orders, []);
  return Array.isArray(orders) ? orders : [];
}

function saveOrders(orders) {
  writeJSON(LS.orders, orders);
}

function buildOrderNumber() {
  const now = new Date();
  const stamp =
    String(now.getFullYear()).slice(2) +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");
  return "PAC-" + stamp + "-" + Math.floor(1000 + Math.random() * 9000);
}

function placeOrder(form) {
  const totals = cartTotals();
  if (!totals.items.length) {
    toast("Seu carrinho está vazio", "error");
    return false;
  }
  const order = {
    id: "ord_" + Date.now(),
    number: buildOrderNumber(),
    date: new Date().toISOString(),
    items: totals.items.map((item) => ({ id: item.id, name: item.name, price: item.unit, qty: item.qty })),
    subtotal: totals.subtotal,
    discount: totals.discount,
    total: totals.total,
    coupon: totals.coupon ? totals.coupon.code : "",
    payment: form.payment,
    delivery: form.delivery,
    address: form.address,
    notes: form.notes,
    customer: form.name,
    phone: form.phone,
    status: "recebido",
    userEmail: state.session.email,
  };
  const orders = loadOrders();
  orders.unshift(order);
  saveOrders(orders);
  state.cart = [];
  state.coupon = "";
  saveCart();
  updateHeader();
  toast("Pedido " + order.number + " enviado para a cozinha");
  location.hash = "#pedidos";
  return true;
}

function cancelOrder(id) {
  const orders = loadOrders();
  const order = orders.find((entry) => entry.id === id);
  if (!order) return;
  if (["recebido", "preparando"].indexOf(order.status) === -1) {
    toast("Este pedido não pode mais ser cancelado", "error");
    return;
  }
  order.status = "cancelado";
  saveOrders(orders);
  render();
  toast("Pedido cancelado");
}

/* ===== 7. AUTH ===== */
function loadUsers() {
  const users = readJSON(LS.users, []);
  return Array.isArray(users) ? users : [];
}

function saveUsers(users) {
  writeJSON(LS.users, users);
}

function loadSession() {
  try {
    return JSON.parse(
      sessionStorage.getItem(LS.session) || localStorage.getItem(LS.session) || "null"
    );
  } catch (error) {
    return null;
  }
}

function saveSession(session, remember) {
  state.session = session;
  const payload = JSON.stringify(session);
  if (remember) {
    localStorage.setItem(LS.session, payload);
    sessionStorage.removeItem(LS.session);
  } else {
    sessionStorage.setItem(LS.session, payload);
    localStorage.removeItem(LS.session);
  }
  updateHeader();
}

function logout() {
  state.session = null;
  localStorage.removeItem(LS.session);
  sessionStorage.removeItem(LS.session);
  updateHeader();
  toast("Você saiu da conta");
  if (currentPage() === "pedidos") location.hash = "#inicio";
}

function showError(id, message) {
  const box = document.getElementById(id);
  if (!box) return;
  box.textContent = message;
  box.classList.remove("hidden");
}

async function handleLogin(form) {
  const email = form.email.value.trim().toLowerCase();
  const password = form.password.value;
  const remember = form.remember ? form.remember.checked : false;

  if (!email || !password) return showError("loginError", "Preencha e-mail e senha.");

  const user = loadUsers().find((entry) => entry.email === email);
  if (!user) return showError("loginError", "E-mail não cadastrado. Crie sua conta.");

  const hash = await hashPassword(password);
  if (hash !== user.password) return showError("loginError", "Senha incorreta. Tente novamente.");

  saveSession({ name: user.name, email: user.email, phone: user.phone }, remember);
  toast("Bem-vindo, " + user.name.split(" ")[0] + "!");
  location.hash = "#pedidos";
}

async function handleRegister(form) {
  const name = form.name.value.trim();
  const email = form.email.value.trim().toLowerCase();
  const phone = form.phone.value.trim();
  const password = form.password.value;
  const confirm = form.confirm.value;

  if (name.length < 3) return showError("registerError", "Informe seu nome completo.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError("registerError", "Informe um e-mail válido.");
  if (phone.replace(/\D/g, "").length < 10) return showError("registerError", "Informe um telefone com DDD.");
  if (password.length < 6) return showError("registerError", "A senha precisa ter no mínimo 6 caracteres.");
  if (password !== confirm) return showError("registerError", "As senhas não conferem.");

  const users = loadUsers();
  if (users.some((entry) => entry.email === email)) {
    return showError("registerError", "Este e-mail já tem uma conta. Faça login.");
  }

  users.push({ name, email, phone, password: await hashPassword(password) });
  saveUsers(users);
  saveSession({ name, email, phone }, true);
  toast("Conta criada com sucesso!");
  location.hash = "#pedidos";
}

/* ===== 8. COMPONENTES ===== */
function productCard(product) {
  const pct = discountPct(product);
  return `
    <article class="card fade-up">
      <div class="product-media">
        <img src="${product.img}" alt="${product.name}" loading="lazy" />
        <div class="product-badges">
          ${pct > 0 ? `<span class="badge badge-red">-${pct}%</span>` : ""}
          ${product.best ? `<span class="badge badge-yellow">Mais vendido</span>` : ""}
        </div>
      </div>
      <div class="product-body">
        <h3>${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-foot">
          <div class="price">
            ${product.promo != null ? `<s>${brl(product.price)}</s>` : ""}
            <strong>${brl(priceOf(product))}</strong>
          </div>
          <button class="btn-round" data-add="${product.id}" aria-label="Adicionar ${product.name} ao carrinho">+</button>
        </div>
      </div>
    </article>`;
}

function sectionHead(eyebrow, title, description, action) {
  return `
    <div class="section-head">
      <div>
        <span class="arcade">${eyebrow}</span>
        <h2>${title}</h2>
        ${description ? `<p>${description}</p>` : ""}
      </div>
      ${action || ""}
    </div>`;
}

function menuSection(prefix) {
  const st = getMenuState(prefix);
  return `
    <div class="menu" data-menu="${prefix}">
      <div class="menu-toolbar">
        <div class="search-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>
          <input type="search" data-search="${prefix}" value="${st.q}" placeholder="Buscar no cardápio: bacon, cheddar, combo..." aria-label="Buscar produtos" />
        </div>

        <div class="chips">
          ${CATEGORIES.map(
            (category) => `
            <button class="chip ${st.cat === category.id ? "active" : ""}" data-menu="${prefix}" data-cat="${category.id}">
              <span class="emoji">${category.emoji}</span>${category.label}
            </button>`
          ).join("")}
        </div>

        <div class="price-row">
          <span class="arcade">Preço</span>
          ${[
            ["all", "Todos os preços"],
            ["low", "Até R$ 20"],
            ["mid", "R$ 20 a R$ 35"],
            ["high", "Acima de R$ 35"],
          ]
            .map(
              ([id, label]) => `
            <button class="${st.range === id ? "active" : ""}" data-menu="${prefix}" data-range="${id}">${label}</button>`
            )
            .join("")}
          <span class="menu-count" id="count-${prefix}"></span>
        </div>
      </div>

      <div class="grid" id="grid-${prefix}"></div>
    </div>`;
}

function filterProducts(st) {
  const ranges = { all: [0, Infinity], low: [0, 19.99], mid: [20, 34.99], high: [35, Infinity] };
  const range = ranges[st.range] || ranges.all;
  const term = st.q.trim().toLowerCase();
  return PRODUCTS.filter((product) => {
    const value = priceOf(product);
    if (st.cat !== "todos" && product.cat !== st.cat) return false;
    if (value < range[0] || value > range[1]) return false;
    if (!term) return true;
    return (product.name + " " + product.desc).toLowerCase().indexOf(term) !== -1;
  });
}

function updateMenu(prefix) {
  const st = getMenuState(prefix);
  const grid = document.getElementById("grid-" + prefix);
  if (!grid) return;
  const items = filterProducts(st);
  grid.innerHTML = items.length
    ? items.map(productCard).join("")
    : `<div class="menu-empty" style="grid-column:1/-1">
         ${ghostSVG("#00FFFF")}
         <h3>Nenhum item nesse labirinto</h3>
         <p>Tente outra categoria, outra faixa de preço ou limpe a busca.</p>
       </div>`;

  const countEl = document.getElementById("count-" + prefix);
  if (countEl) countEl.textContent = items.length + (items.length === 1 ? " item" : " itens");

  document.querySelectorAll('[data-menu="' + prefix + '"] [data-cat]').forEach((button) => {
    button.classList.toggle("active", button.dataset.cat === st.cat);
  });
  document.querySelectorAll('[data-menu="' + prefix + '"] [data-range]').forEach((button) => {
    button.classList.toggle("active", button.dataset.range === st.range);
  });
}

function initMenus() {
  document.querySelectorAll("[data-menu]").forEach((node) => updateMenu(node.dataset.menu));
}

function orderCard(order) {
  const steps = ["recebido", "preparando", "saiu_entrega", "concluido"];
  const currentIndex = steps.indexOf(order.status);
  const canCancel = ["recebido", "preparando"].indexOf(order.status) !== -1;

  return `
    <article class="order fade-up">
      <div class="order-top">
        <div>
          <p class="order-number">${order.number}</p>
          <p class="order-date">${formatDate(order.date)}</p>
        </div>
        <span class="status-pill status-${order.status}">${STATUS[order.status] || order.status}</span>
      </div>

      <ul class="order-items">
        ${order.items
          .map(
            (item) => `<li><span><b>${item.qty}x</b> ${item.name}</span><span>${brl(item.price * item.qty)}</span></li>`
          )
          .join("")}
      </ul>

      ${
        order.status === "cancelado"
          ? ""
          : `<div class="steps">${steps
              .map(
                (step, index) =>
                  `<div class="step ${index <= currentIndex ? "done" : ""}">${STATUS[step]}</div>`
              )
              .join("")}</div>`
      }

      <div class="order-meta">
        <span>${DELIVERIES[order.delivery] || order.delivery}</span>
        <span>Pagamento: ${PAYMENTS[order.payment] || order.payment}</span>
        ${order.coupon ? `<span>Cupom: ${order.coupon}</span>` : ""}
        ${order.address ? `<span>Endereço: ${order.address}</span>` : ""}
        ${order.notes ? `<span>Obs.: ${order.notes}</span>` : ""}
      </div>

      <div class="order-foot">
        <p class="total">
          ${order.discount > 0 ? `<span class="muted" style="font-size:12px">Desconto -${brl(order.discount)} · </span>` : ""}
          Total: <strong>${brl(order.total)}</strong>
        </p>
        <div class="order-actions">
          ${canCancel ? `<button class="btn btn-outline btn-sm" data-cancel="${order.id}">Cancelar pedido</button>` : ""}
          <a class="btn btn-primary btn-sm" href="#cardapio">Pedir de novo</a>
        </div>
      </div>
    </article>`;
}

/* ===== 9. PÁGINAS ===== */
function renderInicio() {
  const bestSellers = PRODUCTS.filter((product) => product.best).slice(0, 4);
  const promos = PRODUCTS.filter((product) => product.promo != null).slice(0, 3);
  const combos = PRODUCTS.filter((product) => product.cat === "combos");

  return `
  <section class="hero">
    <div class="hero-bg">
      <img src="${IMAGES.hero}" alt="Cachorrão da PAC Lanches" />
    </div>
    <div class="container hero-grid" style="grid-template-columns: 1fr; justify-items: center; text-align: center; padding-top: 100px; padding-bottom: 100px;">
      <div class="hero-copy fade-up" style="max-width: 800px;">
        <span class="tag">🔥 Lanchonete · Delivery</span>
        <h1>Sua fome encontrou o seu <em>próximo nível!</em></h1>
        <p>Cachorrões, burgers artesanais e combos lendários feitos na hora. Escolha seu power-up, adicione ao carrinho e suba de nível no sabor.</p>
        <div class="hero-actions" style="justify-content: center;">
          <a class="btn btn-primary" href="#cardapio">Ver cardápio</a>
          <a class="btn btn-outline" href="#promocoes">Promoções do dia</a>
        </div>
        <div class="hero-meta" style="justify-content: center;">
          <span>⏱ Feito na hora</span>
          <span>🛵 Delivery em Muriaé</span>
        </div>
      </div>
    </div>
  </section>

  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      <div>
        <span>PAC Lanches</span><span>Cachorrão</span><span>Burgers artesanais</span>
        <span>Combos especiais</span><span>Delivery em Muriaé</span><span>Sabor nível máximo</span>
      </div>
      <div>
        <span>PAC Lanches</span><span>Cachorrão</span><span>Burgers artesanais</span>
        <span>Combos especiais</span><span>Delivery em Muriaé</span><span>Sabor nível máximo</span>
      </div>
    </div>
  </div>

  <section class="section">
    <div class="container">
      ${sectionHead(
        "Best sellers",
        "Os campeões da casa",
        "Os lanches que mais saem no balcão e no delivery. Se é a primeira vez aqui, comece por um deles.",
        `<a class="section-link" href="#cardapio">Ver tudo →</a>`
      )}
      <div class="grid">${bestSellers.map(productCard).join("")}</div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      <div class="about-grid">
        <div class="promo-hero-img">
          <img src="${IMAGES.combo}" alt="Combo Pac-Man" style="border-radius:var(--radius-lg)" />
          <span class="promo-sticker">Combo</span>
        </div>
        <div>
          ${sectionHead(
            "Combos especiais",
            "Power-up completo",
            "Lanche + porção + bebida com preço de combo. O jeito mais rápido de matar a fome sem pensar duas vezes."
          )}
          <div class="grid grid-2">${combos.map(productCard).join("")}</div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionHead(
        "Promoções",
        "Ofertas do dia",
        "Preço riscado, desconto aplicado e cupom extra no carrinho. Aproveite antes que o tempo acabe.",
        `<a class="section-link" href="#promocoes">Todas as promoções →</a>`
      )}
      <div class="grid grid-3">${promos.map(productCard).join("")}</div>
    </div>
  </section>

  <section class="section section-soft" id="cardapio-home">
    <div class="container">
      ${sectionHead(
        "Cardápio completo",
        "Escolha seu próximo nível",
        "Filtre por categoria, busque pelo nome e ajuste a faixa de preço. Tudo cai direto no carrinho."
      )}
      ${menuSection("home")}
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="card" style="padding:0;overflow:hidden">
        <div class="about-grid" style="padding:28px;gap:28px">
          <div>
            <span class="arcade">Sobre a PAC</span>
            <h2 style="margin-top:10px">Uma lanchonete com alma de fliperama</h2>
            <p class="muted" style="margin-top:14px;font-size:15px">
              Nascemos em ${CONFIG.city} com uma ideia simples: servir lanche de verdade, feito na hora,
              em um ambiente que lembra as tardes de arcade. O amarelo, os fantasmas e as bolinhas são
              parte da nossa identidade, o sabor é o nosso placar.
            </p>
            <div class="hero-actions" style="margin-top:24px">
              <a class="btn btn-outline" href="#sobre">Nossa história</a>
              <a class="btn btn-outline" href="#contato">Falar com a gente</a>
            </div>
          </div>
          <div class="promo-hero-img">
            <img src="${IMAGES.fachada}" alt="Fachada da PAC Lanches" style="border-radius:var(--radius)" />
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="container">
      <span class="arcade" style="color:#08080a">Pronto para jogar?</span>
      <h2>Monte seu pedido e suba de nível agora</h2>
      <p>Delivery em ${CONFIG.city} ou retirada no balcão. Pagamento na entrega via Pix, dinheiro ou cartão.</p>
      <div class="cta-actions">
        <a class="btn btn-primary" href="#cardapio">🔥 Pedir agora</a>
        <a class="btn btn-outline" href="#promocoes">Ver cupons</a>
      </div>
    </div>
  </section>`;
}

function renderCardapio() {
  return `
  <section class="page">
    <div class="container">
      <div class="card" style="padding:32px;position:relative;overflow:hidden">
        <div class="maze-bg" style="opacity:.35"></div>
        <span class="arcade">Menu completo</span>
        <h1 style="margin-top:12px">Cardápio</h1>
        <p class="muted" style="margin-top:12px;max-width:34rem">
          Todos os lanches, porções, combos e bebidas da PAC Lanches. Use os filtros para achar seu
          favorito e adicione ao carrinho.
        </p>
      </div>
      ${menuSection("cardapio")}
    </div>
  </section>`;
}

function renderCarrinho() {
  const totals = cartTotals();

  if (!totals.items.length) {
    return `
    <section class="page">
      <div class="container">
        <div class="empty-state">
          ${ghostSVG("#00FFFF")}
          <h1>Seu carrinho está vazio</h1>
          <p>Nenhum lanche por aqui ainda. Escolha seu próximo nível no cardápio e volte para finalizar.</p>
          <a class="btn btn-primary" href="#cardapio">Ver cardápio</a>
        </div>
      </div>
    </section>`;
  }

  return `
  <section class="page">
    <div class="container">
      <header class="page-head">
        <div>
          <span class="arcade">Seu pedido</span>
          <h1>Carrinho</h1>
          <p>${totals.count} ${totals.count === 1 ? "item" : "itens"} no pedido</p>
        </div>
        <button class="btn btn-outline btn-sm" data-clear>Limpar carrinho</button>
      </header>

      <div class="cart-layout">
        <div>
          ${totals.items
            .map(
              (item) => `
            <div class="cart-row">
              <img src="${item.img}" alt="${item.name}" />
              <div class="cart-info">
                <h3>${item.name}</h3>
                <small>${brl(item.unit)} cada</small>
              </div>
              <div class="qty">
                <button data-dec="${item.id}" aria-label="Diminuir ${item.name}">−</button>
                <span>${item.qty}</span>
                <button data-inc="${item.id}" aria-label="Aumentar ${item.name}">+</button>
              </div>
              <div class="cart-total-cell">
                <strong>${brl(item.line)}</strong>
                <button data-remove="${item.id}">Remover</button>
              </div>
            </div>`
            )
            .join("")}
          <a class="link-more" href="#cardapio">+ Adicionar mais itens</a>
        </div>

        <aside class="summary">
          <h2>Resumo</h2>
          <div class="summary-line"><span>Subtotal</span><span>${brl(totals.subtotal)}</span></div>
          ${
            totals.discount > 0
              ? `<div class="summary-line discount"><span>Cupom ${totals.coupon ? totals.coupon.code : ""}</span><span>-${brl(totals.discount)}</span></div>`
              : ""
          }
          <div class="summary-total"><span>Total</span><strong>${brl(totals.total)}</strong></div>

          ${
            state.coupon
              ? `<div class="coupon-applied"><span>🏷 ${state.coupon}</span><button data-remove-coupon aria-label="Remover cupom">×</button></div>`
              : `<form class="coupon-form" id="couponForm">
                   <input name="code" placeholder="Cupom" aria-label="Código do cupom" />
                   <button type="submit">Aplicar</button>
                 </form>`
          }

          <div class="coupon-hints">
            ${COUPONS.map((coupon) => `<button data-coupon="${coupon.code}">${coupon.code}</button>`).join("")}
          </div>

          <button class="btn btn-primary btn-block" data-checkout>Finalizar pedido</button>
          <p class="summary-note">Pagamento na entrega ou retirada. Seus pedidos ficam salvos na sua conta.</p>

          <div class="checkout-box" id="checkoutBox">
            <h2 style="font-size:1rem;margin-bottom:14px">Dados do pedido</h2>
            <form id="checkoutForm">
              <div class="field">
                <label for="ck-name">Nome</label>
                <input id="ck-name" name="name" required value="${state.session ? state.session.name : ""}" />
              </div>
              <div class="field">
                <label for="ck-phone">Telefone / WhatsApp</label>
                <input id="ck-phone" name="phone" required value="${state.session && state.session.phone ? state.session.phone : ""}" placeholder="(32) 99999-9999" />
              </div>

              <p class="field-label">Como quer receber?</p>
              <div class="choice-grid" style="margin-bottom:14px">
                <label class="choice"><input type="radio" name="delivery" value="entrega" checked /> Entrega</label>
                <label class="choice"><input type="radio" name="delivery" value="retirada" /> Retirada no balcão</label>
              </div>

              <div class="field">
                <label for="ck-address">Endereço de entrega</label>
                <input id="ck-address" name="address" placeholder="Rua, número, bairro e referência" />
              </div>

              <p class="field-label">Forma de pagamento</p>
              <div class="choice-grid" style="margin-bottom:14px">
                <label class="choice"><input type="radio" name="payment" value="pix" checked /> Pix</label>
                <label class="choice"><input type="radio" name="payment" value="dinheiro" /> Dinheiro</label>
                <label class="choice"><input type="radio" name="payment" value="cartao" /> Cartão na entrega</label>
              </div>

              <div class="field">
                <label for="ck-notes">Observações</label>
                <textarea id="ck-notes" name="notes" rows="2" placeholder="Sem cebola, molho à parte..."></textarea>
              </div>

              <p class="form-error hidden" id="checkoutError"></p>
              <button class="btn btn-primary btn-block" type="submit">Confirmar pedido</button>
            </form>
          </div>
        </aside>
      </div>
    </div>
  </section>`;
}

function renderPedidos() {
  if (!state.session) {
    return `
    <section class="page">
      <div class="container">
        <div class="empty-state">
          ${ghostSVG("#FF8C00")}
          <h1>Entre para ver seus pedidos</h1>
          <p>Seu histórico fica salvo na sua conta, com status e todos os detalhes de cada pedido.</p>
          <a class="btn btn-primary" href="#login">Entrar ou criar conta</a>
        </div>
      </div>
    </section>`;
  }

  const orders = loadOrders().filter((order) => order.userEmail === state.session.email);

  return `
  <section class="page">
    <div class="container">
      <header class="page-head">
        <div>
          <span class="arcade">Histórico</span>
          <h1>Meus pedidos</h1>
          <p>${state.session.name}, o status é atualizado pela equipe da PAC conforme o pedido avança.</p>
        </div>
        <a class="btn btn-primary btn-sm" href="#cardapio">Novo pedido</a>
      </header>

      ${
        orders.length
          ? orders.map(orderCard).join("")
          : `<div class="empty-state">
               ${ghostSVG("#00FFFF")}
               <h2>Nenhum pedido ainda</h2>
               <p>Quando você finalizar um pedido, ele aparece aqui com o status atualizado.</p>
               <a class="btn btn-outline" href="#cardapio">Ver cardápio</a>
             </div>`
      }
    </div>
  </section>`;
}

function renderPromocoes() {
  const promos = PRODUCTS.filter((product) => product.promo != null);
  const combos = PRODUCTS.filter((product) => product.cat === "combos");

  return `
  <section class="promo-hero">
    <div class="container promo-hero-grid">
      <div>
        <span class="tag">✨ Ofertas do dia</span>
        <h1>Desconto é o nosso power-up</h1>
        <p>Produtos com preço riscado, combos especiais e cupons prontos para usar. Copie o código e aplique no carrinho.</p>
        <div class="promo-hero-actions">
          <a class="btn btn-primary" href="#cardapio">Ver cardápio</a>
          <a class="btn btn-outline" href="#carrinho">Meu carrinho</a>
        </div>
      </div>
      <div class="promo-hero-img">
        <img src="${IMAGES.maos}" alt="Cachorrão da PAC Lanches" />
        <span class="promo-sticker">Até 30% off</span>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionHead("Cupons", "Cupons disponíveis", "Copie o código ou aplique direto no carrinho. Cada pedido usa um cupom por vez.")}
      <div class="coupon-grid" style="margin-top:28px">
        ${COUPONS.map(
          (coupon) => `
          <div class="coupon-card">
            <span class="arcade">${coupon.label}</span>
            <p class="coupon-code">${coupon.code}</p>
            <p>${coupon.desc}</p>
            <div class="coupon-actions">
              <button class="copy" data-copy="${coupon.code}">Copiar</button>
              <button class="apply" data-apply="${coupon.code}">Aplicar</button>
            </div>
          </div>`
        ).join("")}
      </div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      ${sectionHead("Preço riscado", "Produtos com desconto", "Descontos já aplicados no cardápio e no carrinho.")}
      <div class="grid">${promos.map(productCard).join("")}</div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      ${sectionHead("Combos especiais", "Combos que valem o cupom COMBO", "Aplique o cupom COMBO e ganhe 15% de desconto nos combos especiais.")}
      <div class="grid grid-3">${combos.map(productCard).join("")}</div>
    </div>
  </section>`;
}

function renderSobre() {
  return `
  <section class="about-hero">
    <div class="about-hero-bg"><img src="${IMAGES.fachada}" alt="Fachada da PAC Lanches" /></div>
    <div class="container">
      <span class="arcade">Nossa história</span>
      <h1>Uma lanchonete com alma de fliperama</h1>
      <p>A PAC Lanches nasceu em ${CONFIG.city} com uma ideia simples: servir lanche de verdade, feito na hora, em um lugar que lembra as tardes de arcade.</p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="about-grid">
        <div class="about-photos">
          <img src="${IMAGES.bandeja}" alt="Cachorrão servido na PAC Lanches" />
          <img src="${IMAGES.maos}" alt="Lanche montado na hora" />
        </div>
        <div class="about-text">
          <span class="arcade">Nossa inspiração</span>
          <h2 style="margin-top:10px">Do arcade para o balcão</h2>
          <p>A identidade visual da PAC vem do clássico dos fliperamas: o personagem amarelo que corre pelo labirinto atrás de pontos. Trouxemos essa energia para o logo, para a fachada e para cada detalhe do atendimento.</p>
          <p>O objetivo nunca foi parecer um desenho animado, e sim juntar nostalgia com a seriedade de uma lanchonete profissional: comida boa, entrega rápida e um ambiente onde dá vontade de voltar.</p>
          <p class="note">Espaço reservado para a história oficial da lanchonete: ano de fundação, nome dos fundadores e curiosidades do bairro. Este texto pode ser editado a qualquer momento no arquivo index.html.</p>
          <div class="hero-actions" style="margin-top:22px">
            <a class="btn btn-primary" href="#cardapio">Ver cardápio</a>
            <a class="btn btn-outline" href="#contato">Onde estamos</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-soft">
    <div class="container">
      ${sectionHead("Compromisso", "O que garante o nosso placar", "Três coisas que não abrimos mão em nenhum pedido.")}
      <div class="values">
        <div class="value"><div class="icon">🔥</div><h3>Feito na hora</h3><p>Cada lanche é montado no momento do pedido, com ingredientes selecionados.</p></div>
        <div class="value"><div class="icon">⭐</div><h3>Sabor nível máximo</h3><p>Receitas próprias, molhos da casa e porções generosas em cada pedido.</p></div>
        <div class="value"><div class="icon">🤝</div><h3>Atendimento de bairro</h3><p>Aquele atendimento próximo de lanchonete de bairro, com carinho em cada detalhe.</p></div>
      </div>
    </div>
  </section>

  <section class="cta-band">
    <div class="container">
      <h2>Venha jogar no nosso labirinto de sabor</h2>
      <p>Delivery em ${CONFIG.city} ou retirada no balcão. Consulte o endereço completo e os horários na página de contato.</p>
      <div class="cta-actions"><a class="btn btn-primary" href="#contato">Falar com a PAC</a></div>
    </div>
  </section>`;
}

function renderContato() {
  return `
  <section class="page">
    <div class="container">
      <header class="page-head">
        <div>
          <span class="arcade">Contato</span>
          <h1>Fale com a PAC</h1>
          <p>Pedido especial, dúvida sobre entrega ou só aquela sugestão de combo novo? A gente responde por aqui.</p>
        </div>
      </header>

      <div class="contact-grid">
        <div>
          <a class="contact-card" href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noreferrer">
            <span class="ico">
              <svg viewBox="0 0 24 24" fill="currentColor" style="width: 24px; height: 24px;"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.5-5.7c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.6c-.1-.3-.3-.3-.5-.3h-.5c-.2 0-.5.1-.7.4-.3.3-.9 1-.9 2.2 0 1.3.9 2.5 1 2.7.2.2 1.8 2.9 4.4 3.9 2.1.8 2.6.7 3.1.6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.1-.4-.2Z" /></svg>
            </span>
            <span><small>WhatsApp</small><strong>${CONFIG.whatsappLabel}</strong></span>
          </a>
          <a class="contact-card" style="margin-top:14px" href="${CONFIG.instagram}" target="_blank" rel="noreferrer">
            <span class="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 24px; height: 24px;"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </span>
            <span><small>Instagram</small><strong>${CONFIG.instagramHandle}</strong></span>
          </a>
          <div class="contact-card" style="margin-top:14px">
            <span class="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 24px; height: 24px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            </span>
            <span><small>Endereço</small><strong style="font-size:.95rem">${CONFIG.address}</strong></span>
          </div>

          <div class="hours-card" style="margin-top:14px">
            <h3>🕒 Horário de funcionamento</h3>
            <ul>
              <li><span>Terça a quinta</span><b>18h às 23h</b></li>
              <li><span>Sexta e sábado</span><b>18h às 00h</b></li>
              <li><span>Domingo</span><b>18h às 23h</b></li>
              <li><span>Segunda</span><b>Fechado</b></li>
            </ul>
            <p class="note">Endereço, telefone e horários são placeholders editáveis. Substitua pelos dados oficiais da lanchonete no arquivo index.html.</p>
          </div>
        </div>

        <div>
          <div class="form-card" style="margin-bottom: 24px;">
            <h2>Envie sua mensagem</h2>
            <p>Preencha os campos e a equipe recebe seu recado.</p>
            <div id="contactResult">
              <form id="contactForm">
                <div class="field">
                  <label for="ct-name">Nome</label>
                  <input id="ct-name" name="name" required placeholder="Como podemos te chamar?" />
                </div>
                <div class="field">
                  <label for="ct-phone">Telefone / WhatsApp</label>
                  <input id="ct-phone" name="phone" required placeholder="(32) 99999-9999" />
                </div>
                <div class="field">
                  <label for="ct-message">Mensagem</label>
                  <textarea id="ct-message" name="message" rows="4" required placeholder="Dúvida, sugestão ou pedido especial..."></textarea>
                </div>
                <p class="form-error hidden" id="contactError"></p>
                <button class="btn btn-primary btn-block" type="submit">Enviar mensagem</button>
              </form>
            </div>
          </div>

          <div class="card" style="padding: 0; overflow: hidden; border: 1px solid var(--line); border-radius: var(--radius);">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.4425109852496!2d-42.378497223854815!3d-21.13478097695526!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xbcc7fec68d866d%3A0x7f7b45e142b68d14!2sPac%20Lanches%20Muria%C3%A9!5e0!3m2!1spt-BR!2sbr!4v1796154892829!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="300" 
              style="border:0; display: block;" 
              allowfullscreen="" 
              loading="lazy" 
              referrerpolicy="strict-origin-when-cross-origin">
            </iframe>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

function renderLogin(tab) {
  const isLogin = tab !== "cadastro";
  return `
  <section class="auth-wrap">
    <div class="auth-card fade-up">
      <img class="auth-logo" src="${IMAGES.logo}" alt="PAC Lanches" />
      <h1>${isLogin ? "Entrar na conta" : "Criar conta"}</h1>
      <p>${isLogin ? "Acesse para acompanhar seus pedidos." : "Leva menos de um minuto e seus pedidos ficam salvos."}</p>

      <div class="auth-tabs">
        <button class="${isLogin ? "active" : ""}" data-auth-tab="login">Entrar</button>
        <button class="${isLogin ? "" : "active"}" data-auth-tab="cadastro">Criar conta</button>
      </div>

      ${
        isLogin
          ? `<form id="loginForm" novalidate>
               <div class="field">
                 <label for="lg-email">E-mail</label>
                 <input id="lg-email" name="email" type="email" autocomplete="email" required placeholder="seu@email.com" />
               </div>
               <div class="field">
                 <label for="lg-pass">Senha</label>
                 <div class="pass-wrap">
                   <input id="lg-pass" name="password" type="password" autocomplete="current-password" required placeholder="Sua senha" />
                   <button type="button" class="pass-toggle" data-toggle-pass="lg-pass">Ver</button>
                 </div>
               </div>
               <div class="auth-row">
                 <label class="check-line"><input type="checkbox" name="remember" /> Lembrar de mim</label>
                 <a href="#recuperar">Esqueci minha senha</a>
               </div>
               <p class="form-error hidden" id="loginError"></p>
               <button class="btn btn-primary btn-block" type="submit">Entrar</button>
               <p class="auth-foot">Ainda não tem conta? <a href="#cadastro" style="color:var(--yellow)">Criar conta grátis</a></p>
             </form>`
          : `<form id="registerForm" novalidate>
               <div class="field">
                 <label for="rg-name">Nome completo</label>
                 <input id="rg-name" name="name" required placeholder="Seu nome" />
               </div>
               <div class="field">
                 <label for="rg-email">E-mail</label>
                 <input id="rg-email" name="email" type="email" autocomplete="email" required placeholder="seu@email.com" />
               </div>
               <div class="field">
                 <label for="rg-phone">Telefone / WhatsApp</label>
                 <input id="rg-phone" name="phone" required placeholder="(32) 99999-9999" />
               </div>
               <div class="field">
                 <label for="rg-pass">Senha</label>
                 <div class="pass-wrap">
                   <input id="rg-pass" name="password" type="password" required placeholder="Mínimo 6 caracteres" />
                   <button type="button" class="pass-toggle" data-toggle-pass="rg-pass">Ver</button>
                 </div>
               </div>
               <div class="field">
                 <label for="rg-confirm">Confirmar senha</label>
                 <div class="pass-wrap">
                   <input id="rg-confirm" name="confirm" type="password" required placeholder="Repita a senha" />
                   <button type="button" class="pass-toggle" data-toggle-pass="rg-confirm">Ver</button>
                 </div>
               </div>
               <p class="form-error hidden" id="registerError"></p>
               <button class="btn btn-primary btn-block" type="submit">Criar conta</button>
               <p class="auth-foot">Já tem conta? <a href="#login" style="color:var(--yellow)">Entrar</a></p>
             </form>`
      }
    </div>
  </section>`;
}

function renderRecuperar() {
  return `
  <section class="auth-wrap">
    <div class="auth-card fade-up">
      <img class="auth-logo" src="${IMAGES.logo}" alt="PAC Lanches" />
      <h1>Recuperar senha</h1>
      <p>Este site é uma demonstração. Em produção, enviaremos um link de redefinição para o seu e-mail.</p>
      <div id="recoverResult">
        <form id="recoverForm" style="margin-top:22px">
          <div class="field">
            <label for="rc-email">E-mail da conta</label>
            <input id="rc-email" name="email" type="email" required placeholder="seu@email.com" />
          </div>
          <button class="btn btn-primary btn-block" type="submit">Enviar instruções</button>
        </form>
      </div>
      <p class="auth-foot"><a href="#login" style="color:var(--yellow)">Voltar para o login</a></p>
    </div>
  </section>`;
}

/* ===== 10. ROUTER ===== */
const PAGES = {
  inicio: renderInicio,
  cardapio: renderCardapio,
  carrinho: renderCarrinho,
  pedidos: renderPedidos,
  promocoes: renderPromocoes,
  sobre: renderSobre,
  contato: renderContato,
  login: () => renderLogin("login"),
  cadastro: () => renderLogin("cadastro"),
  recuperar: renderRecuperar,
};

function currentPage() {
  const hash = (location.hash || "").replace("#", "").split("?")[0];
  return PAGES[hash] ? hash : "inicio";
}

function render() {
  const page = currentPage();
  const app = document.getElementById("app");
  app.innerHTML = PAGES[page]();
  window.scrollTo(0, 0);
  setActiveNav(page);
  closeMobileMenu();
  initMenus();
  updateHeader();
}

function setActiveNav(page) {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === page);
  });
}

/* ===== 11. HEADER ===== */
function updateHeader() {
  const totals = cartTotals();
  const countEl = document.getElementById("cartCount");
  if (countEl) countEl.textContent = totals.count;

  const slot = document.getElementById("accountSlot");
  const mobile = document.getElementById("mobileAccount");
  if (!slot || !mobile) return;

  if (state.session) {
    const firstName = state.session.name.split(" ")[0];
    slot.innerHTML = `
      <a class="account-link" href="#pedidos">👤 ${firstName}</a>
      <button class="logout-btn" data-logout aria-label="Sair da conta">Sair</button>`;
    mobile.innerHTML = `
      <a class="btn btn-outline btn-sm" href="#pedidos">Meus pedidos</a>
      <button class="btn btn-outline btn-sm" data-logout>Sair</button>`;
  } else {
    slot.innerHTML = `<a class="btn btn-outline btn-sm" href="#login">Entrar</a>`;
    mobile.innerHTML = `<a class="btn btn-primary btn-sm" href="#login">Entrar / Criar conta</a>`;
  }
}

function closeMobileMenu() {
  const nav = document.getElementById("navMobile");
  const burger = document.getElementById("burger");
  if (nav) nav.classList.remove("open");
  if (burger) {
    burger.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }
}

/* ===== 12. EVENTOS ===== */
document.addEventListener("click", (event) => {
  const target = event.target;

  const add = target.closest("[data-add]");
  if (add) return addToCart(add.dataset.add);

  const inc = target.closest("[data-inc]");
  if (inc) return changeQty(inc.dataset.inc, 1);

  const dec = target.closest("[data-dec]");
  if (dec) return changeQty(dec.dataset.dec, -1);

  const remove = target.closest("[data-remove]");
  if (remove) return removeFromCart(remove.dataset.remove);

  const clear = target.closest("[data-clear]");
  if (clear) return clearCart();

  const category = target.closest("[data-cat]");
  if (category) {
    getMenuState(category.dataset.menu).cat = category.dataset.cat;
    return updateMenu(category.dataset.menu);
  }

  const range = target.closest("[data-range]");
  if (range) {
    getMenuState(range.dataset.menu).range = range.dataset.range;
    return updateMenu(range.dataset.menu);
  }

  const copy = target.closest("[data-copy]");
  if (copy) return copyCode(copy.dataset.copy);

  const apply = target.closest("[data-apply]");
  if (apply) {
    location.hash = "#carrinho";
    setTimeout(() => applyCouponCode(apply.dataset.apply), 60);
    return;
  }

  const couponHint = target.closest("[data-coupon]");
  if (couponHint) return applyCouponCode(couponHint.dataset.coupon);

  const removeCouponBtn = target.closest("[data-remove-coupon]");
  if (removeCouponBtn) return removeCoupon();

  const cancel = target.closest("[data-cancel]");
  if (cancel) return cancelOrder(cancel.dataset.cancel);

  const logoutBtn = target.closest("[data-logout]");
  if (logoutBtn) return logout();

  const checkoutBtn = target.closest("[data-checkout]");
  if (checkoutBtn) {
    if (!state.session) {
      toast("Entre na sua conta para finalizar o pedido", "error");
      location.hash = "#login";
      return;
    }
    const box = document.getElementById("checkoutBox");
    if (box) {
      box.classList.add("open");
      box.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return;
  }

  const authTab = target.closest("[data-auth-tab]");
  if (authTab) {
    location.hash = authTab.dataset.authTab === "cadastro" ? "#cadastro" : "#login";
    return;
  }

  const passToggle = target.closest("[data-toggle-pass]");
  if (passToggle) {
    const input = document.getElementById(passToggle.dataset.togglePass);
    if (!input) return;
    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    passToggle.textContent = showing ? "Ver" : "Ocultar";
    return;
  }

  if (target.closest("a[href^='#']")) closeMobileMenu();
});

document.addEventListener("input", (event) => {
  const search = event.target.closest("[data-search]");
  if (!search) return;
  getMenuState(search.dataset.search).q = search.value;
  updateMenu(search.dataset.search);
});

document.addEventListener("submit", async (event) => {
  const form = event.target;

  if (form.id === "couponForm") {
    event.preventDefault();
    applyCouponCode(form.code.value);
    return;
  }

  if (form.id === "loginForm") {
    event.preventDefault();
    await handleLogin(form);
    return;
  }

  if (form.id === "registerForm") {
    event.preventDefault();
    await handleRegister(form);
    return;
  }

  if (form.id === "checkoutForm") {
    event.preventDefault();
    const error = document.getElementById("checkoutError");
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const delivery = form.delivery.value;
    const address = form.address.value.trim();

    if (name.length < 3) return showError("checkoutError", "Informe seu nome completo.");
    if (phone.replace(/\D/g, "").length < 10) return showError("checkoutError", "Informe um telefone com DDD.");
    if (delivery === "entrega" && address.length < 5) return showError("checkoutError", "Informe o endereço completo.");
    if (error) error.classList.add("hidden");

    placeOrder({
      name,
      phone,
      delivery,
      address: delivery === "entrega" ? address : "",
      payment: form.payment.value,
      notes: form.notes.value.trim(),
    });
    return;
  }

  if (form.id === "contactForm") {
    event.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const message = form.message.value.trim();
    if (name.length < 2) return showError("contactError", "Informe seu nome.");
    if (phone.replace(/\D/g, "").length < 10) return showError("contactError", "Informe um telefone com DDD.");
    if (message.length < 5) return showError("contactError", "Escreva sua mensagem.");

    const messages = readJSON(LS.messages, []);
    messages.push({ name, phone, message, date: new Date().toISOString() });
    writeJSON(LS.messages, messages);

    document.getElementById("contactResult").innerHTML = `
      <div class="success-box">
        <h3>Mensagem enviada</h3>
        <p>Recebemos seu recado, ${name.split(" ")[0]}! A equipe responde em breve. Se for urgente, chame no WhatsApp.</p>
        <a class="btn btn-primary btn-sm" style="margin-top:16px" href="https://wa.me/${CONFIG.whatsapp}" target="_blank" rel="noreferrer">Abrir WhatsApp</a>
      </div>`;
    toast("Mensagem enviada");
    return;
  }

  if (form.id === "recoverForm") {
    event.preventDefault();
    const email = form.email.value.trim();
    document.getElementById("recoverResult").innerHTML = `
      <div class="success-box" style="margin-top:22px">
        <h3>Instruções enviadas</h3>
        <p>Se existir uma conta para <b>${email}</b>, você receberá um link de redefinição. Este é um ambiente de demonstração.</p>
      </div>`;
    toast("Verifique seu e-mail");
  }
});

/* ===== HEADER / SCROLL ===== */
document.getElementById("burger").addEventListener("click", () => {
  const nav = document.getElementById("navMobile");
  const burger = document.getElementById("burger");
  const open = nav.classList.toggle("open");
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
});

window.addEventListener("scroll", () => {
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const bar = document.getElementById("scrollBar");
  if (bar) bar.style.width = (height > 0 ? (window.scrollY / height) * 100 : 0) + "%";
  const toTop = document.getElementById("toTop");
  if (toTop) toTop.classList.toggle("show", window.scrollY > 480);
}, { passive: true });

document.getElementById("toTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===== INIT ===== */
window.addEventListener("hashchange", render);

(function init() {
  loadCart();
  state.session = loadSession();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  updateHeader();
  render();
})();