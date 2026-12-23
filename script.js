/* ============================================================
   1. 데이터  (나중에 데이터베이스로 옮길 부분)
   ============================================================ */

// 상품 분류
const CATEGORIES = ["원두", "드립백", "콜드브루", "캡슐"];

// 상품 : taste 는 1~5 단계
const PRODUCTS = [
  { id: 1, name: "향긋 블렌드 원두 200g", category: "원두", price: 14000, stock: 30, image: "img/product-1.jpg", notes: "구운 견과, 초콜릿", description: "매일 마셔도 편안한 고소한 맛입니다. 우유를 넣어도 커피 맛이 또렷해요.", taste: { 향: 3, 산미: 1, 단맛: 4, 바디: 4 } },
  { id: 2, name: "에티오피아 예가체프 원두 200g", category: "원두", price: 18000, stock: 20, image: "img/product-2.jpg", notes: "재스민 꽃, 레몬", description: "꽃향기가 먼저 올라오고 산뜻한 산미가 이어집니다. 따뜻한 핸드드립으로 드셔보세요.", taste: { 향: 5, 산미: 4, 단맛: 3, 바디: 2 } },
  { id: 3, name: "콜롬비아 우일라 드립백 10개입", category: "드립백", price: 13000, stock: 40, image: "img/product-3.jpg", notes: "캐러멜, 사과", description: "달콤한 캐러멜 향과 사과 같은 산미가 고르게 어우러집니다. 컵과 뜨거운 물만 있으면 돼요.", taste: { 향: 4, 산미: 3, 단맛: 4, 바디: 3 } },
  { id: 4, name: "밤에도 디카페인 드립백 10개입", category: "드립백", price: 14500, stock: 25, image: "img/product-4.jpg", notes: "군고구마, 캐러멜", description: "늦은 시간에도 커피 향을 즐기고 싶을 때 고르기 좋은 디카페인입니다. 끝맛이 부드럽고 달아요.", taste: { 향: 3, 산미: 1, 단맛: 5, 바디: 3 } },
  { id: 5, name: "콜드브루 원액 500ml", category: "콜드브루", price: 16000, stock: 18, image: "img/product-5.jpg", notes: "다크 초콜릿, 견과", description: "찬물로 천천히 우려낸 진한 원액입니다. 물이나 우유에 섞어 취향대로 드세요.", taste: { 향: 3, 산미: 1, 단맛: 3, 바디: 5 } },
  { id: 6, name: "콜드브루 파우치 100ml 10개입", category: "콜드브루", price: 19000, stock: 22, image: "img/product-6.jpg", notes: "캐러멜, 견과", description: "한 번에 한 잔씩 뜯어 마시는 파우치입니다. 가방에 넣어 다니기 편해요.", taste: { 향: 3, 산미: 2, 단맛: 4, 바디: 3 } },
  { id: 7, name: "다크 캡슐 10개입", category: "캡슐", price: 8900, stock: 50, image: "img/product-7.jpg", notes: "다크 초콜릿, 호두", description: "짧고 진한 에스프레소를 좋아하는 분께 권합니다. 우유를 더해 라떼로도 좋아요.", taste: { 향: 4, 산미: 1, 단맛: 3, 바디: 5 } },
  { id: 8, name: "브라이트 캡슐 10개입", category: "캡슐", price: 9500, stock: 5, image: "img/product-8.jpg", notes: "오렌지 꽃, 자두", description: "과일처럼 밝은 산미가 느껴지는 캡슐입니다. 얼음을 넣어 아이스로 마시면 더 상큼해요.", taste: { 향: 5, 산미: 5, 단맛: 3, 바디: 2 } }
];

// 회원 등급 : minSpent = 지금까지 결제한 금액 기준, pointRate = 적립률(%)
const GRADES = [
  { id: 1, name: "씨앗", minSpent: 0, pointRate: 1 },
  { id: 2, name: "잎", minSpent: 50000, pointRate: 3 },
  { id: 3, name: "꽃", minSpent: 150000, pointRate: 5 },
  { id: 4, name: "체리", minSpent: 300000, pointRate: 7 }
];

// 가입 축하 포인트
const SIGNUP_POINT = 3000;

// 첫 화면 "향으로 고르기" : keyword 로 상품을 검색합니다.
const AROMAS = [
  { keyword: "꽃", title: "꽃과 과일", background: "#FBE0E3", waves: ["#E0697B", "#6E1230", "#F0AE4B"] },
  { keyword: "캐러멜", title: "달콤한 캐러멜", background: "#FBD592", waves: ["#6E1230", "#C8702A", "#FFF3DA"] },
  { keyword: "견과", title: "고소한 견과", background: "#F0AE4B", waves: ["#FFF3DA", "#8A3A20", "#6E1230"] },
  { keyword: "초콜릿", title: "진한 초콜릿", background: "#6E1230", color: "#FFFFFF", waves: ["#F0AE4B", "#FFDFA6", "#F08A8F"] }
];

const SLIDE_SECONDS = 6;

/* ============================================================
   2. 저장소  (지금은 브라우저에 저장, 나중에 DB 요청으로 교체)
      members : { id, name, email, salt, passwordHash, joinedAt }
      orders  : { id, memberId, items, subtotal, usedPoint, paid, ... }
      points  : { id, memberId, amount, reason, createdAt }
      carts   : { guest: [...], 회원id: [...] }  항목 { productId, qty }
      session : 로그인한 회원 id
   ============================================================ */
const PREFIX = "cafe-hyanggeut:";
const memory = {};   // 브라우저 저장이 막혀 있을 때 대신 쓰는 공간

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw !== null) return JSON.parse(raw);
  } catch (e) { /* 아래 memory 사용 */ }
  return key in memory ? memory[key] : fallback;
}
function save(key, value) {
  memory[key] = value;
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* memory 에만 저장 */ }
}
function nextId(rows) { return rows.reduce((max, row) => Math.max(max, row.id), 0) + 1; }

/* ============================================================
   3. 도우미
   ============================================================ */
const $ = (selector) => document.querySelector(selector);
const won = (n) => n.toLocaleString("ko-KR") + "원";
const point = (n) => n.toLocaleString("ko-KR") + "P";
const dateText = (iso) => new Date(iso).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" });
const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const go = (hash) => { if (location.hash === hash) render(); else location.hash = hash; };

let toastTimer;
function toast(html) {
  const box = $("#toast");
  box.innerHTML = html;
  box.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("show"), 3500);
}

function waveSvg(colors) {
  const lines = colors.map((color, i) => {
    const y = 18 + i * 20;
    return `<path stroke="${color}" d="M0 ${y}C40 ${y - 22} 70 ${y - 22} 110 ${y}S180 ${y + 22} 220 ${y}S290 ${y - 22} 330 ${y}S400 ${y + 14} 420 ${y}"/>`;
  }).join("");
  return `<svg viewBox="0 0 420 78" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>`;
}

/* ============================================================
   4. 회원 · 등급 · 포인트
   ============================================================ */
function currentMember() {
  const id = load("session", null);
  return load("members", []).find((m) => m.id === id) || null;
}
function memberOrders(memberId) { return load("orders", []).filter((o) => o.memberId === memberId); }
function memberPoints(memberId) { return load("points", []).filter((p) => p.memberId === memberId); }
function pointBalance(memberId) { return memberPoints(memberId).reduce((sum, p) => sum + p.amount, 0); }
function totalSpent(memberId) { return memberOrders(memberId).reduce((sum, o) => sum + o.paid, 0); }
function gradeOf(spent) { return GRADES.filter((g) => spent >= g.minSpent).pop(); }
function earnPoint(paid, grade) { return Math.floor(paid * grade.pointRate / 100); }

function addPoint(memberId, amount, reason) {
  const points = load("points", []);
  points.push({ id: nextId(points), memberId, amount, reason, createdAt: new Date().toISOString() });
  save("points", points);
}

// 비밀번호는 원문을 저장하지 않고 변환한 값만 저장합니다.
async function hashPassword(password, salt) {
  if (!window.crypto || !crypto.subtle) throw new Error("https 주소로 접속하면 가입과 로그인을 할 수 있어요.");
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 150000 }, key, 256);
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function startSession(member) {
  // 로그인 전에 담은 상품을 회원 장바구니로 옮깁니다.
  const guestCart = (load("carts", {}).guest || []);
  save("session", member.id);
  guestCart.forEach((item) => addToCart(item.productId, item.qty));
  const carts = load("carts", {});
  delete carts.guest;
  save("carts", carts);
}

/* ============================================================
   5. 재고 · 장바구니
   ============================================================ */
const findProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));

function stockLeft(product) {
  const sold = load("orders", []).flatMap((o) => o.items).filter((i) => i.productId === product.id).reduce((sum, i) => sum + i.qty, 0);
  return Math.max(0, product.stock - sold);
}
function cartKey() { const m = currentMember(); return m ? String(m.id) : "guest"; }

// 판매가 끝났거나 재고보다 많이 담긴 상품은 불러올 때 맞춰 줍니다.
function getCart() {
  return (load("carts", {})[cartKey()] || [])
    .filter((item) => findProduct(item.productId))
    .map((item) => ({ productId: item.productId, qty: Math.min(item.qty, stockLeft(findProduct(item.productId))) }))
    .filter((item) => item.qty > 0);
}
function setCart(items) {
  const carts = load("carts", {});
  carts[cartKey()] = items;
  save("carts", carts);
}
function addToCart(productId, qty) {
  const product = findProduct(productId);
  const cart = getCart();
  const item = cart.find((i) => i.productId === product.id);
  const before = item ? item.qty : 0;
  const after = Math.min(before + qty, stockLeft(product));
  if (item) item.qty = after; else if (after > 0) cart.push({ productId: product.id, qty: after });
  setCart(cart);
  return after - before;   // 실제로 담긴 개수
}
function sumItems(items) { return items.reduce((sum, i) => sum + findProduct(i.productId).price * i.qty, 0); }

/* ============================================================
   6. 화면 그리기
   ============================================================ */
function renderHeader(route) {
  const member = currentMember();
  const count = getCart().reduce((sum, i) => sum + i.qty, 0);
  $("#account-links").innerHTML = (member
    ? `<a href="#/mypage">마이페이지</a><button type="button" data-action="logout">로그아웃</button>`
    : `<a href="#/login">로그인</a><a href="#/signup">회원가입</a>`)
    + `<a href="#/cart" aria-label="장바구니, ${count}개 담김">장바구니<span class="cart-count" aria-hidden="true">${count}</span></a>`;

  const onList = route.name === "products" && !route.params.get("q");
  const current = route.params.get("category") || "";
  $("#category-nav").innerHTML = ["", ...CATEGORIES].map((c) =>
    `<li><a href="#/products${c ? "?category=" + encodeURIComponent(c) : ""}"${onList && c === current ? ' aria-current="page"' : ""}>${c || "전체"}</a></li>`).join("");
}

function cardHtml(product) {
  const soldOut = stockLeft(product) === 0;
  return `<li class="card">
    <a class="card-link" href="#/product/${product.id}">
      <img src="${product.image}" alt="" width="900" height="900" loading="lazy">
      <p class="card-name">${esc(product.name)}</p>
      <p class="card-notes">${esc(product.notes)}</p>
    </a>
    <div class="card-foot">
      <span class="price">${won(product.price)}</span>
      <button type="button" class="btn btn-line btn-small" data-action="add" data-id="${product.id}" aria-label="${esc(product.name)} 담기"${soldOut ? " disabled" : ""}>${soldOut ? "품절" : "담기"}</button>
    </div>
  </li>`;
}

function gradeHtml() {
  const member = currentMember();
  const mine = member ? gradeOf(totalSpent(member.id)).id : null;
  return GRADES.map((g) => `<li class="${g.id === mine ? "is-mine" : ""}">
    <span class="stem">${g.pointRate}%</span>
    <span class="grade-name">${g.name}${g.id === mine ? '<span class="sr-only"> (내 등급)</span>' : ""}</span>
    <span class="grade-cond">${g.minSpent ? won(g.minSpent) + " 이상" : "가입하면 바로"}</span>
  </li>`).join("");
}

const views = {
  home() {
    $("#aroma-list").innerHTML = AROMAS.map((a) =>
      `<li><a href="#/products?q=${encodeURIComponent(a.keyword)}" style="background:${a.background};color:${a.color || "inherit"}"><strong>${a.title}</strong>${waveSvg(a.waves)}</a></li>`).join("");
    $("#home-products").innerHTML = PRODUCTS.map(cardHtml).join("");
    $("#grade-lead").textContent = `가입하면 ${point(SIGNUP_POINT)}를 드리고, 지금까지 결제한 금액에 따라 적립률이 올라갑니다.`;
    $("#home-grades").innerHTML = gradeHtml();
    return "";
  },

  products(route) {
    const category = CATEGORIES.includes(route.params.get("category")) ? route.params.get("category") : "";
    const q = (route.params.get("q") || "").trim();
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    let list = PRODUCTS.filter((p) => {
      const text = `${p.name} ${p.category} ${p.notes}`.toLowerCase();
      return (!category || p.category === category) && words.every((w) => text.includes(w));
    });
    const sort = $("#sort-select").value;
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);

    const title = q ? `‘${q}’ 검색 결과` : category || "전체 커피";
    $("#products-title").textContent = title;
    $("#products-count").textContent = `${list.length}개 상품`;
    $("#product-list").innerHTML = list.map(cardHtml).join("");
    $("#products-empty").hidden = list.length > 0;
    return title;
  },

  product(route) {
    const p = findProduct(route.id);
    const box = $("#view-product");
    if (!p) {
      box.innerHTML = `<div class="empty"><h1 class="page-title">없는 상품이에요</h1><p>주소를 다시 확인하거나 전체 커피에서 골라주세요.</p><a class="btn btn-wine" href="#/products">전체 커피 보기</a></div>`;
      return "없는 상품";
    }
    const left = stockLeft(p);
    const member = currentMember();
    const grade = member ? gradeOf(totalSpent(member.id)) : GRADES[0];
    const taste = Object.entries(p.taste).map(([name, level]) =>
      `<dt>${name}</dt><dd role="img" aria-label="5단계 중 ${level}">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= level ? "on" : ""}"></i>`).join("")}</dd>`).join("");
    box.innerHTML = `<div class="detail" data-id="${p.id}">
      <img src="${p.image}" alt="${esc(p.name)}" width="900" height="900">
      <div>
        <a class="text-link" href="#/products?category=${encodeURIComponent(p.category)}">${p.category}</a>
        <h1 class="page-title">${esc(p.name)}</h1>
        <p class="muted">${esc(p.notes)}</p>
        <p class="detail-price">${won(p.price)}</p>
        <p class="detail-desc">${esc(p.description)}</p>
        <dl class="taste">${taste}</dl>
        <div class="buy-row">
          ${stepperHtml(p, 1, left, "detail")}
          <span>${left ? `남은 수량 ${left}개` : "품절된 상품입니다."}</span>
        </div>
        <div class="buy-actions">
          <button type="button" class="btn btn-line" data-action="add-detail" ${left ? "" : "disabled"}>장바구니 담기</button>
          <button type="button" class="btn btn-wine" data-action="buy-now" ${left ? "" : "disabled"}>바로 주문하기</button>
        </div>
        <p class="point-note">${member ? `${grade.name} 등급` : "회원으로 주문하면"} ${grade.pointRate}% 적립, 1개에 ${point(earnPoint(p.price, grade))}</p>
      </div>
    </div>`;
    return p.name;
  },

  cart() {
    const cart = getCart();
    if (!cart.length) {
      $("#cart-body").innerHTML = `<div class="empty"><p>아직 담은 커피가 없어요.</p><a class="btn btn-wine" href="#/products">커피 둘러보기</a></div>`;
      return "장바구니";
    }
    const rows = cart.map((item) => {
      const p = findProduct(item.productId);
      return `<li class="cart-item">
        <a href="#/product/${p.id}" tabindex="-1" aria-hidden="true"><img src="${p.image}" alt="" width="900" height="900"></a>
        <a class="card-name" href="#/product/${p.id}">${esc(p.name)}</a>
        <span class="line-price">${won(p.price * item.qty)}</span>
        <div class="cart-ctrl">
          ${stepperHtml(p, item.qty, stockLeft(p), "cart")}
          <button type="button" class="link-btn" data-action="remove" data-id="${p.id}" aria-label="${esc(p.name)} 삭제">삭제</button>
        </div>
      </li>`;
    }).join("");
    const total = sumItems(cart);
    $("#cart-body").innerHTML = `<div class="two-col">
      <ul>${rows}</ul>
      <aside class="summary" aria-label="합계">
        <h2>합계</h2>
        <dl class="totals">
          <dt>상품 금액</dt><dd>${won(total)}</dd>
          <dt>배송비</dt><dd>무료</dd>
          <dt class="grand">총 금액</dt><dd class="grand" id="cart-total">${won(total)}</dd>
        </dl>
        <a class="btn btn-wine btn-full" href="#/checkout">주문하기</a>
      </aside>
    </div>`;
    return "장바구니";
  },

  checkout(route) {
    const member = currentMember();
    if (!member) { needLogin(route); return "로그인"; }
    const items = checkoutItems(route);
    if (!items.length) { location.replace("#/cart"); return "장바구니"; }
    const form = $("#checkout-form");
    if (!form.receiver.value) form.receiver.value = member.name;
    form.usedPoint.value = 0;
    $("#co-items").innerHTML = items.map((i) => {
      const p = findProduct(i.productId);
      return `<li><span>${esc(p.name)} × ${i.qty}</span><span>${won(p.price * i.qty)}</span></li>`;
    }).join("");
    $("#checkout-error").textContent = "";
    renderTotals(route);
    return "체험 결제";
  },

  order(route) {
    const member = currentMember();
    const order = member && memberOrders(member.id).find((o) => o.id === Number(route.id));
    if (!order) { location.replace(member ? "#/mypage" : "#/login"); return ""; }
    $("#view-order").innerHTML = `<h1 class="page-title">주문 내역을 남겼어요</h1>
      <p class="notice">체험 결제라 실제로 돈이 나가거나 상품이 배송되지 않습니다.</p>
      <div class="order-box">
        <p><b>주문번호 ${order.orderNo}</b></p>
        ${orderDetailHtml(order)}
        <p>${esc(order.receiver)}, ${esc(order.phone)}<br>${esc(order.address)}</p>
      </div>
      <div class="order-actions">
        <a class="btn btn-line" href="#/products">커피 더 보기</a>
        <a class="btn btn-wine" href="#/mypage">주문 내역 보기</a>
      </div>`;
    return "주문 완료";
  },

  login() {
    if (currentMember()) { location.replace("#/mypage"); return ""; }
    return "로그인";
  },

  signup() {
    if (currentMember()) { location.replace("#/mypage"); return ""; }
    $("#signup-notice").textContent = `가입하면 바로 쓸 수 있는 ${point(SIGNUP_POINT)}를 드려요.`;
    return "회원가입";
  },

  mypage(route) {
    const member = currentMember();
    if (!member) { needLogin(route); return "로그인"; }
    const spent = totalSpent(member.id);
    const grade = gradeOf(spent);
    const next = GRADES.find((g) => g.minSpent > spent);
    const orders = memberOrders(member.id).reverse();
    const points = memberPoints(member.id).reverse();
    $("#view-mypage").innerHTML = `<h1 class="page-title">${esc(member.name)}님의 마이페이지</h1>
      <div class="my-top">
        <div class="my-grade">
          <p>회원 등급</p>
          <p class="big">${grade.name}</p>
          <progress max="100" value="${next ? Math.floor((spent - grade.minSpent) / (next.minSpent - grade.minSpent) * 100) : 100}" aria-label="다음 등급까지"></progress>
          <p>결제할 때마다 ${grade.pointRate}% 적립. ${next ? `${won(next.minSpent - spent)} 더 결제하면 ${next.name} 등급이 됩니다.` : "가장 높은 등급입니다."}</p>
        </div>
        <div class="my-point">
          <p>쓸 수 있는 포인트</p>
          <p class="big">${point(pointBalance(member.id))}</p>
          <p>1P는 1원처럼 체험 결제에서 쓸 수 있어요.</p>
        </div>
      </div>
      <div class="my-block"><h2>주문 내역</h2>${orders.length
        ? `<ul>${orders.map((o) => `<li class="order-item"><p class="order-head"><span>${dateText(o.createdAt)}</span><span>${o.status}</span></p><p class="muted">주문번호 ${o.orderNo}</p>${orderDetailHtml(o)}</li>`).join("")}</ul>`
        : `<div class="empty" style="margin-top:14px"><p>아직 주문한 커피가 없어요.</p><a class="btn btn-wine" href="#/products">커피 둘러보기</a></div>`}</div>
      <div class="my-block"><h2>포인트 내역</h2><ul class="ledger">${points.map((p) =>
        `<li><span>${esc(p.reason)}<br><span class="muted">${dateText(p.createdAt)}</span></span><b>${p.amount > 0 ? "+" : ""}${point(p.amount)}</b></li>`).join("")}</ul></div>
      <div class="my-block"><h2>회원 정보</h2><ul class="ledger">
        <li><span>이메일</span><span>${esc(member.email)}</span></li>
        <li><span>가입한 날</span><span>${dateText(member.joinedAt)}</span></li></ul>
        <button type="button" class="btn btn-line" data-action="logout">로그아웃</button></div>`;
    return "마이페이지";
  }
};

function stepperHtml(product, qty, max, place) {
  return `<div class="stepper" role="group" aria-label="${esc(product.name)} 수량">
    <button type="button" data-action="${place}-minus" data-id="${product.id}" aria-label="수량 줄이기"${qty <= 1 ? " disabled" : ""}>−</button>
    <output>${qty}</output>
    <button type="button" data-action="${place}-plus" data-id="${product.id}" aria-label="수량 늘리기"${qty >= max ? " disabled" : ""}>+</button>
  </div>`;
}

function orderDetailHtml(order) {
  return `<ul class="mini-list">${order.items.map((i) => `<li><span>${esc(i.name)} × ${i.qty}</span><span>${won(i.price * i.qty)}</span></li>`).join("")}</ul>
    <dl class="totals">
      <dt>포인트 사용</dt><dd>${order.usedPoint ? "-" : ""}${point(order.usedPoint)}</dd>
      <dt class="grand">결제 금액</dt><dd class="grand">${won(order.paid)}</dd>
      <dt>적립 포인트 (${order.gradeName} ${order.pointRate}%)</dt><dd>+${point(order.earnedPoint)}</dd>
    </dl>`;
}

/* ---------- 체험 결제 ---------- */
// "바로 주문하기"는 그 상품만, 아니면 장바구니 전체를 주문합니다.
function checkoutItems(route) {
  const p = findProduct(route.params.get("item"));
  if (!route.params.has("item")) return getCart();
  if (!p) return [];
  const qty = Math.min(Math.max(1, parseInt(route.params.get("qty"), 10) || 1), stockLeft(p));
  return qty > 0 ? [{ productId: p.id, qty }] : [];
}
function readUsedPoint(max) {
  const value = Math.floor(Number($("#co-point").value) || 0);
  return Math.min(Math.max(0, value), max);
}
function renderTotals(route) {
  const member = currentMember();
  const subtotal = sumItems(checkoutItems(route));
  const balance = pointBalance(member.id);
  const max = Math.min(balance, subtotal);
  const used = readUsedPoint(max);
  const grade = gradeOf(totalSpent(member.id));
  $("#co-point").max = max;
  $("#co-balance").textContent = `(보유 ${point(balance)})`;
  $("#co-totals").innerHTML = `<dt>상품 금액</dt><dd>${won(subtotal)}</dd>
    <dt>배송비</dt><dd>무료</dd>
    <dt>포인트 사용</dt><dd>${used ? "-" : ""}${point(used)}</dd>
    <dt class="grand">결제 금액</dt><dd class="grand">${won(subtotal - used)}</dd>
    <dt>적립 예정 (${grade.name} ${grade.pointRate}%)</dt><dd>+${point(earnPoint(subtotal - used, grade))}</dd>`;
}

function placeOrder(form, route) {
  const member = currentMember();
  const items = checkoutItems(route).map((i) => {
    const p = findProduct(i.productId);
    return { productId: p.id, name: p.name, price: p.price, qty: i.qty };
  });
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const usedPoint = readUsedPoint(Math.min(pointBalance(member.id), subtotal));
  const paid = subtotal - usedPoint;
  const grade = gradeOf(totalSpent(member.id));   // 이번 주문 전 등급으로 적립
  const orders = load("orders", []);
  const id = nextId(orders);
  const now = new Date();
  const day = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const order = {
    id, orderNo: `${day}-${String(id).padStart(4, "0")}`, memberId: member.id, items, subtotal, usedPoint, paid,
    gradeName: grade.name, pointRate: grade.pointRate, earnedPoint: earnPoint(paid, grade),
    receiver: form.receiver.value.trim(), phone: form.phone.value.trim(), address: form.address.value.trim(),
    status: "체험 결제 완료", createdAt: now.toISOString()
  };
  orders.push(order);
  save("orders", orders);
  if (usedPoint) addPoint(member.id, -usedPoint, `주문 ${order.orderNo} 사용`);
  if (order.earnedPoint) addPoint(member.id, order.earnedPoint, `주문 ${order.orderNo} 적립`);
  if (!route.params.has("item")) setCart([]);
  form.reset();
  location.replace(`#/order/${id}`);   // 뒤로 가기로 같은 주문이 반복되지 않게
}

/* ============================================================
   7. 화면 이동  (주소의 # 뒤를 읽어 알맞은 section 을 보여줍니다)
   ============================================================ */
let afterLogin = null;   // 로그인 뒤 돌아갈 화면
let shownHash = null;

function needLogin(route) {
  afterLogin = route.hash;
  toast("로그인하면 이어서 할 수 있어요.");
  location.replace("#/login");
}

function readRoute() {
  const hash = location.hash || "#/";
  const [path, query = ""] = hash.slice(1).split("?");
  const [, name = "", id = ""] = path.split("/");
  return { hash, name: name || "home", id, params: new URLSearchParams(query) };
}

function render() {
  const route = readRoute();
  if (!Object.hasOwn(views, route.name)) { location.replace("#/"); return; }
  const moved = shownHash !== route.hash;
  const first = shownHash === null;
  shownHash = route.hash;
  renderHeader(route);
  document.querySelectorAll(".view").forEach((v) => { v.hidden = v.id !== `view-${route.name}`; });
  const title = views[route.name](route);
  document.title = title ? `${title} | 카페 향긋` : "카페 향긋";
  if (moved) {
    $("#search-input").value = route.name === "products" ? route.params.get("q") || "" : "";
    window.scrollTo(0, 0);
    if (!first) $("#main").focus({ preventScroll: true });
  }
}

/* ============================================================
   8. 버튼과 양식
   ============================================================ */
function addAndTell(id, qty) {
  const added = addToCart(id, qty);
  renderHeader(readRoute());
  toast(added ? `장바구니에 ${added}개 담았어요. <a href="#/cart">장바구니 보기</a>` : `남은 수량을 이미 모두 담았어요. <a href="#/cart">장바구니 보기</a>`);
}

// 다시 그린 뒤에도 누르던 버튼에 초점을 되돌려 키보드로 계속 쓸 수 있게 합니다.
function refocus(action, id) {
  const target = document.querySelector(`[data-action="${action}"][data-id="${id}"]:not(:disabled)`)
    || document.querySelector(`.cart-item [data-action="remove"][data-id="${id}"]`);
  (target || $("#main")).focus({ preventScroll: true });
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, id } = button.dataset;
  const detail = button.closest(".detail");
  const detailQty = detail ? Number(detail.querySelector("output").textContent) : 1;

  if (action === "add") addAndTell(id, 1);
  if (action === "add-detail") addAndTell(detail.dataset.id, detailQty);
  if (action === "buy-now") go(`#/checkout?item=${detail.dataset.id}&qty=${detailQty}`);

  if (action === "detail-minus" || action === "detail-plus") {
    const product = findProduct(id);
    const max = stockLeft(product);
    const qty = Math.min(max, Math.max(1, detailQty + (action === "detail-plus" ? 1 : -1)));
    detail.querySelector(".stepper").outerHTML = stepperHtml(product, qty, max, "detail");
    refocus(action, id);
  }
  if (action === "cart-minus" || action === "cart-plus") {
    const cart = getCart();
    const item = cart.find((i) => i.productId === Number(id));
    if (item) {
      item.qty = Math.min(stockLeft(findProduct(id)), Math.max(1, item.qty + (action === "cart-plus" ? 1 : -1)));
      setCart(cart);
    }
    render();
    refocus(action, id);
  }
  if (action === "remove") {
    setCart(getCart().filter((i) => i.productId !== Number(id)));
    render();
    $("#main").focus({ preventScroll: true });
    toast("장바구니에서 삭제했어요.");
  }
  if (action === "logout") {
    save("session", null);
    afterLogin = null;
    $("#checkout-form").reset();
    toast("로그아웃했어요.");
    go("#/");
  }
});

$("#skip-link").addEventListener("click", (event) => { event.preventDefault(); $("#main").focus(); });

$("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const q = $("#search-input").value.trim();
  go(q ? `#/products?q=${encodeURIComponent(q)}` : "#/products");
});
$("#sort-select").addEventListener("change", render);

// 잘못 쓴 칸을 표시하고 첫 번째 칸으로 이동합니다.
function showErrors(form, errorBox, checks) {
  let first = null;
  checks.forEach(([name, ok, message]) => {
    const input = form.elements[name];
    input.setAttribute("aria-invalid", String(!ok));
    if (!ok && !first) first = { input, message };
  });
  errorBox.textContent = first ? first.message : "";
  if (first) first.input.focus();
  return !first;
}
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// 한 번 누르면 끝날 때까지 다시 눌리지 않게 합니다.
async function runOnce(form, errorBox, work) {
  const button = form.querySelector("[type=submit]");
  if (button.disabled) return;
  button.disabled = true;
  try { await work(); } catch (error) { errorBox.textContent = error.message; } finally { button.disabled = false; }
}

$("#signup-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const box = $("#signup-error");
  const f = form.elements;
  const name = f.name.value.trim();
  const email = f.email.value.trim().toLowerCase();
  const taken = () => load("members", []).some((m) => m.email === email);
  if (!showErrors(form, box, [
    ["name", name, "이름을 입력해 주세요."],
    ["email", isEmail(email) && !taken(), isEmail(email) ? "이미 가입한 이메일이에요. 로그인해 주세요." : "이메일을 name@example.com 형식으로 입력해 주세요."],
    ["password", f.password.value.length >= 8, "비밀번호를 8자 이상 입력해 주세요."],
    ["password2", f.password.value === f.password2.value, "비밀번호 확인이 서로 달라요."]
  ])) return;
  runOnce(form, box, async () => {
    const salt = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
    const passwordHash = await hashPassword(f.password.value, salt);
    const members = load("members", []);
    const member = { id: nextId(members), name, email, salt, passwordHash, joinedAt: new Date().toISOString() };
    members.push(member);
    save("members", members);
    addPoint(member.id, SIGNUP_POINT, "가입 축하");
    startSession(member);
    form.reset();
    toast(`가입 축하 ${point(SIGNUP_POINT)}를 드렸어요.`);
    const target = afterLogin || "#/mypage";
    afterLogin = null;
    location.replace(target);
  });
});

$("#login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const box = $("#login-error");
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;
  if (!showErrors(form, box, [
    ["email", isEmail(email), "이메일을 name@example.com 형식으로 입력해 주세요."],
    ["password", password, "비밀번호를 입력해 주세요."]
  ])) return;
  runOnce(form, box, async () => {
    const member = load("members", []).find((m) => m.email === email);
    const ok = member && (await hashPassword(password, member.salt)) === member.passwordHash;
    if (!ok) throw new Error("이메일 또는 비밀번호가 맞지 않아요.");
    startSession(member);
    form.reset();
    toast(`${esc(member.name)}님, 반가워요.`);
    const target = afterLogin || "#/";
    afterLogin = null;
    location.replace(target);
  });
});

$("#co-point").addEventListener("input", () => renderTotals(readRoute()));
$("#co-point").addEventListener("change", (event) => { event.target.value = readUsedPoint(Number(event.target.max)); });
$("#co-point-all").addEventListener("click", () => { $("#co-point").value = $("#co-point").max; renderTotals(readRoute()); });

$("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const route = readRoute();
  if (!currentMember() || !checkoutItems(route).length) { render(); return; }
  const f = form.elements;
  if (!showErrors(form, $("#checkout-error"), [
    ["receiver", f.receiver.value.trim(), "받는 분 이름을 입력해 주세요."],
    ["phone", /^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(f.phone.value.trim()), "연락처를 010-0000-0000 형식으로 입력해 주세요."],
    ["address", f.address.value.trim(), "주소를 입력해 주세요."]
  ])) return;
  placeOrder(form, route);
});

/* ============================================================
   9. 첫 화면 슬라이드  (6초마다 교차)
   ============================================================ */
const slides = [...document.querySelectorAll(".slide")];
let slideNow = 0;
let slideTimer = null;
let slidePaused = false;

$("#hero-dots").innerHTML = slides.map((_, i) => `<button type="button" data-slide="${i}" aria-label="${i + 1}번째 사진 보기"></button>`).join("");

function showSlide(index) {
  slideNow = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle("is-active", i === slideNow));
  document.querySelectorAll("#hero-dots button").forEach((d, i) => {
    if (i === slideNow) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
  });
}
function playSlides() {
  clearInterval(slideTimer);
  if (!slidePaused) slideTimer = setInterval(() => showSlide(slideNow + 1), SLIDE_SECONDS * 1000);
}
$("#hero-dots").addEventListener("click", (event) => {
  const dot = event.target.closest("[data-slide]");
  if (dot) { showSlide(Number(dot.dataset.slide)); playSlides(); }
});
$("#hero-toggle").addEventListener("click", (event) => {
  slidePaused = !slidePaused;
  event.target.textContent = slidePaused ? "재생" : "멈춤";
  playSlides();
});

/* ============================================================
   10. 시작
   ============================================================ */
window.addEventListener("hashchange", render);
window.addEventListener("storage", (event) => {   // 다른 탭에서 바뀐 내용 반영
  if (!event.key || event.key.startsWith(PREFIX)) render();
});
showSlide(0);
playSlides();
render();
