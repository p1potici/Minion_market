
const CONFIG = {
  SIGNUP_BONUS: 100
};

const STORAGE = {
  USERS: "mm_users",
  SESSION: "mm_session"
};

const gallery = document.getElementById("gallery");
const basketItems = document.getElementById("basketItems");
const basketTotal = document.getElementById("basketTotal");
const userName = document.getElementById("userName");
const userPoints = document.getElementById("userPoints");

const PRODUCTS = [
  { id: "img-001", title: "AI Art #1", price: 1 },
  { id: "img-002", title: "AI Art #2", price: 2 },
  { id: "img-003", title: "AI Art #3", price: 3 },
  { id: "img-004", title: "AI Art #4", price: 4 },
  { id: "img-005", title: "AI Art #5", price: 5 },
  { id: "img-006", title: "AI Art #6", price: 50 }
];

function getUsers() {
  return JSON.parse(localStorage.getItem(STORAGE.USERS) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(STORAGE.USERS, JSON.stringify(users));
}

function setSession(email) {
  localStorage.setItem(STORAGE.SESSION, email);
}

function clearSession() {
  localStorage.removeItem(STORAGE.SESSION);
}

function getCurrentUser() {
  const email = localStorage.getItem(STORAGE.SESSION);
  if (!email) return null;
  return getUsers().find(u => u.email === email) || null;
}

function updateCurrentUser(updatedUser) {
  const users = getUsers();
  const index = users.findIndex(u => u.email === updatedUser.email);
  if (index === -1) return;
  users[index] = updatedUser;
  saveUsers(users);
}

function setMessage(text) {
  const msg = document.getElementById("message");
  if (msg) msg.innerText = text;
}

function renderNavbarAuth() {
  const area = document.getElementById("navAuthArea");
  if (!area) return;

  area.innerHTML = "";
  const user = getCurrentUser();

  if (!user) {
    const a = document.createElement("a");
    a.href = "auth.html";
    a.className = "nav-pill";
    a.innerText = "Login / Sign up";
    area.appendChild(a);
    return;
  }

  const userLink = document.createElement("a");
  userLink.href = "user.html";
  userLink.className = "nav-pill";
  userLink.innerText = `User: ${user.name}`;

  const logoutBtn = document.createElement("button");
  logoutBtn.className = "nav-pill nav-pill-ghost";
  logoutBtn.innerText = "Logout";
  logoutBtn.onclick = logout;

  area.appendChild(userLink);
  area.appendChild(logoutBtn);
}

function handleSignup() {
  const name = document.getElementById("su_name").value.trim();
  const email = document.getElementById("su_email").value.trim().toLowerCase();
  const password = document.getElementById("su_password").value;

  if (!name || !email || !password) {
    setMessage("Please fill in all fields.");
    return;
  }

  const users = getUsers();
  if (users.some(u => u.email === email)) {
    setMessage("Email already registered. Please log in.");
    return;
  }

  users.push({
    name,
    email,
    password,
    points: CONFIG.SIGNUP_BONUS,
    basket: []
  });

  saveUsers(users);
  setSession(email);
  window.location.href = "user.html";
}

function handleLogin() {
  const email = document.getElementById("li_email").value.trim().toLowerCase();
  const password = document.getElementById("li_password").value;

  const user = getUsers().find(u => u.email === email);

  if (!user || user.password !== password) {
    setMessage("Invalid email or password.");
    return;
  }

  setSession(email);
  window.location.href = "user.html";
}

function logout() {
  clearSession();
  window.location.href = "index.html";
}

function loadUserPage() {
  const user = getCurrentUser();

  if (!user && location.pathname.endsWith("user.html")) {
    location.href = "auth.html";
    return;
  }

  if (userName) userName.innerText = user.name;
  if (userPoints) userPoints.innerText = user.points;
}

function loadGallery() {
  if (!gallery) return;

  gallery.innerHTML = "";
  const user = getCurrentUser();

  PRODUCTS.forEach(product => {
    const card = document.createElement("div");
    card.className = "gallery-item";

    card.innerHTML = `
      <div class="img-placeholder">Image</div>
      <h3>${product.title}</h3>
      <p class="muted">Price: ${product.price} Minion Point</p>
      <button class="btn-primary">Buy</button>
    `;

    const btn = card.querySelector("button");

    if (!user) {
      btn.disabled = true;
      btn.title = "Login to buy items";
    } else {
      btn.onclick = () => buyItem(product);
    }

    gallery.appendChild(card);
  });
}

function buyItem(product) {
  const user = getCurrentUser();
  if (!user) return;

  if (user.points < product.price) {
    setMessage("Not enough points.");
    return;
  }

  user.points -= product.price;
  user.basket.push(product);

  updateCurrentUser(user);
  setMessage("Item added to basket.");
  loadUserPage();
}

function loadBasket() {
  if (!basketItems) return;

  const user = getCurrentUser();
  basketItems.innerHTML = "";

  if (!user || user.basket.length === 0) {
    basketItems.innerText = "Your basket is empty.";
    if (basketTotal) basketTotal.innerText = "0";
    return;
  }

  let total = 0;

  user.basket.forEach((item, index) => {
    total += item.price;

    const row = document.createElement("div");
    row.className = "basket-row card";

    row.innerHTML = `
      <div class="basket-left">
        <strong>${item.title}</strong>
        <div class="muted">Cost: ${item.price} Point</div>
      </div>
      <button class="btn-secondary">Remove</button>
    `;

    row.querySelector("button").onclick = () => {
      user.points += item.price;
      user.basket.splice(index, 1);
      updateCurrentUser(user);
      loadBasket();
      loadUserPage();
    };

    basketItems.appendChild(row);
  });

  if (basketTotal) basketTotal.innerText = total;
}

function clearBasket() {
  const user = getCurrentUser();
  if (!user || user.basket.length === 0) return;

  user.basket.forEach(item => {
    user.points += item.price;
  });

  user.basket = [];
  updateCurrentUser(user);

  setMessage("Basket cleared.");
  loadBasket();
  loadUserPage();
}

document.addEventListener("DOMContentLoaded", () => {
  renderNavbarAuth();
  loadUserPage();
  loadGallery();
  loadBasket();
});

window.handleSignup = handleSignup;
window.handleLogin = handleLogin;
window.logout = logout;
window.clearBasket = clearBasket;