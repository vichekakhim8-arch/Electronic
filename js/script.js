const products = [
  { id: 1, name: "Gaming Laptop", category: "laptop", price: 1250, img: "https://i.pinimg.com/736x/7d/39/39/7d3939a449d49568723455058462e0c3.jpg", rating: 4.5 },
  { id: 2, name: "Wireless Headphones", category: "accessories", price: 199, img: "https://i.pinimg.com/736x/ba/b4/d9/bab4d90debea9d675b0da79657296de6.jpg", rating: 4 },
  { id: 3, name: "Smart Watch Pro", category: "accessories", price: 349, img: "https://i.pinimg.com/736x/65/84/17/6584175af17d1067d0259f42611d15aa.jpg", rating: 4.5 },
  { id: 4, name: "4K Monitor 27\"", category: "monitor", price: 499, img: "https://i.pinimg.com/1200x/db/06/6b/db066bcad085570aed74488d5fb4e98b.jpg", rating: 5 },
  { id: 5, name: "Mechanical Keyboard", category: "accessories", price: 149, img: "https://i.pinimg.com/1200x/bc/dc/3c/bcdc3c1f8254574ee3c0f10a294c94f7.jpg", rating: 4 },
  { id: 6, name: "Wireless Mouse", category: "accessories", price: 79, img: "https://i.pinimg.com/736x/34/bf/f8/34bff88f2b07f114700ccc6ec0851638.jpg", rating: 3.5 },
  { id: 7, name: "Tablet 10\"", category: "tablet", price: 599, img: "https://i.pinimg.com/736x/fa/52/dc/fa52dc2062616dfa7ef752a80668dd12.jpg", rating: 4 },
  { id: 8, name: "Bluetooth Speaker", category: "accessories", price: 89, img: "https://i.pinimg.com/736x/32/f6/26/32f62631b3ce154d6a18b6df557c3656.jpg", rating: 4 },
  { id: 9, name: "USB-C Hub", category: "accessories", price: 45, img: "https://i.pinimg.com/736x/ef/2a/84/ef2a8459cad0a4f72397575ea8381cde.jpg", rating: 3.5 },
  { id: 10, name: "Webcam HD", category: "accessories", price: 129, img: "https://i.pinimg.com/736x/ae/09/b4/ae09b4c74e830a33bfde7e4913e0a452.jpg", rating: 4 },
  { id: 11, name: "Gaming Chair", category: "accessories", price: 399, img: "https://i.pinimg.com/736x/cf/30/81/cf3081ae4cdc5aa8086507479d8c4eb7.jpg", rating: 4.5 },
  { id: 12, name: "External SSD 1TB", category: "accessories", price: 159, img: "https://i.pinimg.com/1200x/bc/da/54/bcda54a370f3f1260fd365e9d83bf20c.jpg", rating: 5 },
  { id: 13, name: "Smartphone Pro Max", category: "phone", price: 1099, img: "https://i.pinimg.com/1200x/3d/01/54/3d01543d02e1cf4a216ef99478cbbd4e.jpg", rating: 4.5 },
  { id: 14, name: "Laptop Stand", category: "accessories", price: 39, img: "https://i.pinimg.com/1200x/a9/8a/d7/a98ad7f3f3b67dae091d81ec372dc2d5.jpg", rating: 4 },
  { id: 15, name: "Monitor Light Bar", category: "accessories", price: 69, img: "https://i.pinimg.com/736x/a5/ff/90/a5ff90d622864bfc7e33b756ed7792ad.jpg", rating: 4 },
  { id: 16, name: "Desk Setup Bundle", category: "accessories", price: 249, img: "https://i.pinimg.com/736x/a6/74/27/a67427e26caed66f256fa12e27c483aa.jpg", rating: 4.5 },
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let filteredProducts = [...products];

// ===== Dark Mode =====
function initDarkMode() {
  const saved = localStorage.getItem("darkMode");
  const toggles = document.querySelectorAll("#darkModeToggle, #darkModeToggleDesktop");

  if (saved === "true") {
    document.body.classList.add("dark-mode");
    toggles.forEach(el => el.innerHTML = '<i class="bi bi-sun-fill"></i>');
  }

  toggles.forEach(toggle => {
    toggle.addEventListener("click", function () {
      const isDark = document.body.classList.toggle("dark-mode");
      localStorage.setItem("darkMode", isDark);
      const icon = isDark ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-fill"></i>';
      toggles.forEach(el => el.innerHTML = icon);
    });
  });
}

// ===== Stars =====
function getRatingStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars += '<i class="bi bi-star-fill text-warning"></i>';
    else if (rating >= i - 0.5) stars += '<i class="bi bi-star-half text-warning"></i>';
    else stars += '<i class="bi bi-star text-warning"></i>';
  }
  return stars;
}

// ===== Render Products =====
function renderProducts(productsToRender) {
  const container = document.getElementById("productGrid");
  if (!container) return;
  container.innerHTML = "";

  if (productsToRender.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center py-5 empty-state">
        <i class="bi bi-emoji-frown display-1 text-muted"></i>
        <h3 class="mt-3">No products found</h3>
        <p class="text-muted">Try a different search or category.</p>
      </div>`;
    return;
  }

  productsToRender.forEach((product) => {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-4 col-xl-3 mb-4 scal-hover";

    col.innerHTML = `
      <div class="card h-100">
        <div class="overflow-hidden">
          <img src="${product.img}" class="card-img-top" alt="${product.name}" loading="lazy">
        </div>
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text text-muted small text-capitalize mb-2">${product.category}</p>
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="fw-bold fs-5" style="color:var(--primary)">$${product.price}</span>
            <span class="small">${getRatingStars(product.rating)}</span>
          </div>
          <button class="btn btn-outline-primary mt-auto w-100 add-to-cart" data-id="${product.id}">
            <i class="bi bi-cart-plus me-1"></i> Add to Cart
          </button>
        </div>
      </div>`;
    container.appendChild(col);
  });

  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", function () {
      const id = parseInt(this.dataset.id);
      addToCart(id);
    });
  });
}

// ===== Cart Functions =====
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
  showToast(`${product.name} added to cart!`, "success");
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
  renderCartModal();
}

function changeQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
  renderCartModal();
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartCount");
  if (badge) badge.textContent = count;
  const mobileBadge = document.getElementById("cartCountMobile");
  if (mobileBadge) mobileBadge.textContent = count;
}

function renderCartModal() {
  const container = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-4">
        <i class="bi bi-cart-x display-3 text-muted"></i>
        <p class="mt-2">Your cart is empty</p>
      </div>`;
    if (totalEl) totalEl.textContent = "$0";
    return;
  }

  let html = "";
  let total = 0;

  cart.forEach((item) => {
    const subtotal = item.price * item.qty;
    total += subtotal;
    html += `
      <div class="d-flex align-items-center gap-3 mb-3 pb-3" style="border-bottom:1px solid var(--border-color)">
        <img src="${item.img}" alt="${item.name}" style="width:70px;height:70px;object-fit:cover;border-radius:8px;">
        <div class="flex-grow-1">
          <h6 class="mb-0">${item.name}</h6>
          <small class="text-muted">$${item.price} each</small>
          <div class="d-flex align-items-center gap-2 mt-1">
            <button class="btn btn-sm btn-outline-secondary dec-qty" data-id="${item.id}">−</button>
            <span class="fw-bold">${item.qty}</span>
            <button class="btn btn-sm btn-outline-secondary inc-qty" data-id="${item.id}">+</button>
          </div>
        </div>
        <div class="text-end">
          <div class="fw-bold">$${subtotal}</div>
          <button class="btn btn-sm btn-outline-danger mt-1 remove-item" data-id="${item.id}">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>`;
  });

  container.innerHTML = html;
  if (totalEl) totalEl.textContent = `$${total}`;

  document.querySelectorAll(".inc-qty").forEach((btn) => {
    btn.addEventListener("click", function () {
      changeQty(parseInt(this.dataset.id), 1);
    });
  });

  document.querySelectorAll(".dec-qty").forEach((btn) => {
    btn.addEventListener("click", function () {
      changeQty(parseInt(this.dataset.id), -1);
    });
  });

  document.querySelectorAll(".remove-item").forEach((btn) => {
    btn.addEventListener("click", function () {
      removeFromCart(parseInt(this.dataset.id));
    });
  });
}

// ===== Toast =====
function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const bgMap = { success: "var(--toast-bg)", error: "#ef4444", warning: "#f59e0b" };
  const iconMap = { success: "bi-check-circle", error: "bi-x-circle", warning: "bi-exclamation-triangle" };

  const toast = document.createElement("div");
  toast.className = "toast align-items-center border-0 show";
  toast.style.background = bgMap[type] || bgMap.success;
  toast.style.color = "#fff";
  toast.setAttribute("role", "alert");

  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body"><i class="bi ${iconMap[type] || iconMap.success} me-2"></i>${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>`;
  container.appendChild(toast);

  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 3000);
}

// ===== Filter & Search =====
function filterByCategory(category) {
  document.querySelectorAll(".category-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === category);
  });

  filteredProducts = category === "all" ? [...products] : products.filter((p) => p.category === category);
  renderProducts(filteredProducts);
}

function searchProducts(query) {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) searchInput.value = query;

  const term = query.toLowerCase().trim();
  filteredProducts = products.filter(
    (p) => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)
  );
  renderProducts(filteredProducts);

  document.querySelectorAll(".category-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === "all");
  });

  const modalEl = document.getElementById("searchModal");
  const modal = bootstrap.Modal.getInstance(modalEl);
  if (modal) modal.hide();
}

// ===== Password Toggle =====
function initPasswordToggles() {
  document.querySelectorAll(".toggle-password").forEach((btn) => {
    btn.addEventListener("click", function () {
      const input = this.closest(".input-group").querySelector(".password-input");
      if (!input) return;
      const isPassword = input.type === "password";
      input.type = isPassword ? "text" : "password";
      this.querySelector("i").className = isPassword ? "bi bi-eye-slash" : "bi bi-eye";
    });
  });
}

// ===== Form Validation =====
function initAuthForms() {
  const forms = document.querySelectorAll("#loginForm, #registerForm");
  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!this.checkValidity()) {
        e.stopPropagation();
        this.classList.add("was-validated");
        return;
      }
      const isLogin = this.id === "loginForm";
      showToast(isLogin ? "Welcome back! Redirecting..." : "Account created successfully!", "success");
      this.reset();
      this.classList.remove("was-validated");
      const modal = bootstrap.Modal.getInstance(document.getElementById("login"));
      if (modal) modal.hide();
    });
  });

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    const password = registerForm.querySelector('input[type="password"]');
    const confirm = registerForm.querySelectorAll('input[type="password"]')[1];
    if (password && confirm) {
      confirm.addEventListener("input", function () {
        if (this.value !== password.value) {
          this.setCustomValidity("Passwords do not match");
        } else {
          this.setCustomValidity("");
        }
      });
      password.addEventListener("input", function () {
        if (confirm.value && this.value !== confirm.value) {
          confirm.setCustomValidity("Passwords do not match");
        } else {
          confirm.setCustomValidity("");
        }
      });
    }
  }
}

// ===== Init =====
document.addEventListener("DOMContentLoaded", function () {
  initDarkMode();
  renderProducts(products);
  updateCartUI();
  initPasswordToggles();
  initAuthForms();

  const searchForm = document.getElementById("searchForm");
  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const input = document.getElementById("searchInput");
      if (input) searchProducts(input.value);
    });
  }

  document.querySelectorAll(".category-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      filterByCategory(this.dataset.category);
    });
  });

  document.querySelectorAll(".search-trigger").forEach((btn) => {
    btn.addEventListener("click", function () {
      const input = document.getElementById("searchInput");
      if (input) searchProducts(input.value);
    });
  });

  const cartModalEl = document.getElementById("cartModal");
  if (cartModalEl) {
    cartModalEl.addEventListener("show.bs.modal", renderCartModal);
  }

  const checkoutBtn = document.getElementById("checkoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {
      if (cart.length === 0) {
        showToast("Your cart is empty!", "warning");
        return;
      }
      const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      showToast(`Order placed! Total: $${total}`, "success");
      cart = [];
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartUI();
      renderCartModal();
      const modal = bootstrap.Modal.getInstance(document.getElementById("cartModal"));
      if (modal) modal.hide();
    });
  }
});
