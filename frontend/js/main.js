const API = 'http://localhost:5000/api';


function getCategoryIcon(category) {
    const icons = {
        'electronics': '📱', 'clothing': '👕',
        'food': '🛒', 'books': '📚', 'other': '💄'
    };
    return icons[category] || '🛍️';
}

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => toast.className = 'toast', 3000);
}

// ===== CART COUNT =====
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    if (badge) badge.textContent = total;
}

// ===== LOGOUT =====
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

// ===== CHECK AUTH =====
function checkAuth() {
    const token = localStorage.getItem('token');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    if (token) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'block';
    }
}

// ===== LOAD PRODUCTS =====
async function loadProducts(filters = {}) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> Loading products...</div>';

    try {
        let url = `${API}/products?`;
        if (filters.category) url += `category=${filters.category}&`;
        if (filters.sort) url += `sort=${filters.sort}&`;
        if (filters.minPrice) url += `minPrice=${filters.minPrice}&`;
        if (filters.maxPrice) url += `maxPrice=${filters.maxPrice}&`;
        if (filters.search) url += `search=${filters.search}&`;

        const res = await fetch(url);
        const data = await res.json();

        if (!data.products || data.products.length === 0) {
            grid.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-box-open"></i>
          <h3>No Products Found</h3>
          <p>Try changing your filters</p>
        </div>`;
            return;
        }

        grid.innerHTML = data.products.map(product => `
      <div class="product-card" onclick="window.location.href='product.html?id=${product._id}'">
       <img src="${product.image}" 
     alt="${product.name}"
     style="width:100%;height:220px;object-fit:cover;"
     onerror="this.src='http://127.0.0.1:5500/frontend/images/default.jpg'">
        <div class="product-card-body">
          <span class="product-category">${product.category}</span>
          <h3>${product.name}</h3>
          <div class="product-rating">
            ${'★'.repeat(Math.round(product.ratings))}${'☆'.repeat(5 - Math.round(product.ratings))}
            (${product.numReviews} reviews)
          </div>
          <div>
            <span class="product-price">Rs. ${product.price}</span>
            ${product.discountPrice > 0 ?
                `<span class="product-discount">Rs. ${product.discountPrice}</span>` : ''}
          </div>
          <p class="product-stock ${product.stock > 0 ? 'in-stock' : 'out-stock'}">
            ${product.stock > 0 ? `✓ In Stock (${product.stock})` : '✗ Out of Stock'}
          </p>
          <div class="card-buttons">
            <button class="btn-primary" 
              onclick="event.stopPropagation(); addToCart('${product._id}', '${product.name}', ${product.price}, '${product.image}')">
              <i class="fas fa-cart-plus"></i> Add to Cart
            </button>
          </div>
        </div>
      </div>
    `).join('');

    } catch (error) {
        grid.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-exclamation-triangle"></i>
        <h3>Failed to load products</h3>
        <p>Make sure server is running</p>
      </div>`;
    }
}

// ===== FILTER PRODUCTS =====
function filterProducts() {
    const filters = {
        category: document.getElementById('categoryFilter')?.value,
        sort: document.getElementById('sortFilter')?.value,
        minPrice: document.getElementById('minPrice')?.value,
        maxPrice: document.getElementById('maxPrice')?.value,
    };
    loadProducts(filters);
}

// ===== SEARCH PRODUCTS =====
function searchProducts() {
    const search = document.getElementById('searchInput')?.value;
    loadProducts({ search });
}

// ===== ADD TO CART =====
function addToCart(id, name, price, image) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id, name, price, image, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${name} added to cart! 🛒`, 'success');
}

// ===== LOAD PRODUCT DETAIL =====
async function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    if (!productId) return;

    const container = document.getElementById('productDetail');
    if (!container) return;

    try {
        const res = await fetch(`${API}/products/${productId}`);
        const data = await res.json();
        const p = data.product;

        container.innerHTML = `
      <div class="product-detail">
        <img src="${p.image || 'https://via.placeholder.com/400?text=No+Image'}" 
             alt="${p.name}"
             onerror="this.style.background = 'linear-gradient(135deg, #667ba2, #764ba2)'; this.style.display='flex';">
        <div class="product-detail-info">
          <span class="product-category">${p.category}</span>
          <h1>${p.name}</h1>
          <div class="product-rating">
            ${'★'.repeat(Math.round(p.ratings))}${'☆'.repeat(5 - Math.round(p.ratings))}
            <span>(${p.numReviews} reviews)</span>
          </div>
          <div style="margin: 15px 0">
            <span class="product-price">Rs. ${p.price}</span>
            ${p.discountPrice > 0 ?
                `<span class="product-discount">Rs. ${p.discountPrice}</span>` : ''}
          </div>
          <p style="color:#666; line-height:1.6; margin-bottom:20px">${p.description}</p>
          <p class="product-stock ${p.stock > 0 ? 'in-stock' : 'out-stock'}" style="margin-bottom:20px">
            ${p.stock > 0 ? `✓ In Stock (${p.stock} available)` : '✗ Out of Stock'}
          </p>
          <div class="quantity-control">
            <button onclick="changeQty(-1)">−</button>
            <span id="qty">1</span>
            <button onclick="changeQty(1)">+</button>
          </div>
          <button class="btn-primary" 
            onclick="addToCartDetail('${p._id}', '${p.name}', ${p.price}, '${p.image}')"
            ${p.stock === 0 ? 'disabled style="opacity:0.5"' : ''}>
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
        </div>
      </div>`;

        // Load reviews
        loadReviews(p);

    } catch (error) {
        container.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-exclamation-triangle"></i>
        <h3>Product not found</h3>
      </div>`;
    }
}

// ===== QUANTITY CONTROL =====
function changeQty(change) {
    const qtyEl = document.getElementById('qty');
    let qty = parseInt(qtyEl.textContent) + change;
    if (qty < 1) qty = 1;
    qtyEl.textContent = qty;
}

function addToCartDetail(id, name, price, image) {
    const qty = parseInt(document.getElementById('qty').textContent);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({ id, name, price, image, quantity: qty });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${name} (x${qty}) added to cart! 🛒`, 'success');
}

// ===== LOAD REVIEWS =====
function loadReviews(product) {
    const section = document.getElementById('reviewsSection');
    const list = document.getElementById('reviewsList');
    if (!section || !list) return;

    section.style.display = 'block';

    if (product.reviews.length === 0) {
        list.innerHTML = '<p style="color:#999">No reviews yet. Be the first to review!</p>';
    } else {
        list.innerHTML = product.reviews.map(r => `
      <div class="review-card">
        <strong>${r.name || 'User'}</strong>
        <span style="color:#ffa502; margin-left:10px">
          ${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}
        </span>
        <p style="color:#666; margin-top:8px">${r.comment}</p>
      </div>
    `).join('');
    }

    // Show review form if logged in
    const token = localStorage.getItem('token');
    const reviewForm = document.getElementById('addReviewForm');
    if (token && reviewForm) reviewForm.style.display = 'block';
}

// ===== RATING =====
let selectedRating = 0;
function setRating(rating) {
    selectedRating = rating;
    const stars = document.querySelectorAll('.star-rating span');
    stars.forEach((star, index) => {
        star.classList.toggle('active', index < rating);
    });
}

// ===== SUBMIT REVIEW =====
async function submitReview() {
    const token = localStorage.getItem('token');
    if (!token) return showToast('Please login first!', 'error');

    const comment = document.getElementById('reviewComment').value;
    if (!selectedRating) return showToast('Please select a rating!', 'error');
    if (!comment) return showToast('Please write a comment!', 'error');

    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    try {
        const res = await fetch(`${API}/products/${productId}/review`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ rating: selectedRating, comment })
        });

        const data = await res.json();
        if (data.success) {
            showToast('Review submitted successfully!', 'success');
            setTimeout(() => location.reload(), 1500);
        } else {
            showToast(data.message, 'error');
        }
    } catch (error) {
        showToast('Failed to submit review', 'error');
    }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    updateCartCount();

    // Load products on home page
    if (document.getElementById('productsGrid')) loadProducts();

    // Load product detail
    if (document.getElementById('productDetail')) loadProductDetail();

    // Search on Enter key
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchProducts();
        });
    }
});