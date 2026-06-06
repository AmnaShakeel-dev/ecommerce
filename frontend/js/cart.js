const API = 'http://localhost:5000/api';

// ===== TOAST =====
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => toast.className = 'toast', 3000);
}

// ===== UPDATE CART COUNT =====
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

// ===== LOAD CART =====
function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');

    if (cart.length === 0) {
        cartItems.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-cart-shopping"></i>
        <h3>Your cart is empty!</h3>
        <p>Add some products to get started</p>
        <a href="index.html" class="btn-primary" 
           style="display:inline-block; margin-top:20px; padding:12px 30px">
          <i class="fas fa-shopping-bag"></i> Start Shopping
        </a>
      </div>`;
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }

    // Render cart items
    cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image || 'https://via.placeholder.com/80?text=No+Image'}" 
           alt="${item.name}"
           onerror="this.src='https://via.placeholder.com/80?text=No+Image'">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p style="color:#667eea; font-weight:bold">Rs. ${item.price}</p>
        <div class="cart-item-controls">
          <button onclick="changeQuantity('${item.id}', -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity('${item.id}', 1)">+</button>
          <button class="remove-btn" onclick="removeItem('${item.id}')">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </div>
      <div style="text-align:right">
        <p style="font-weight:bold; font-size:16px">
          Rs. ${item.price * item.quantity}
        </p>
      </div>
    </div>
  `).join('');

    // Calculate totals
    const itemsTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingPrice = itemsTotal > 2000 ? 0 : 200;
    const totalAmount = itemsTotal + shippingPrice;

    // Update summary
    document.getElementById('itemsTotal').textContent = `Rs. ${itemsTotal}`;
    document.getElementById('shippingCost').textContent =
        shippingPrice === 0 ? 'FREE' : `Rs. ${shippingPrice}`;
    document.getElementById('totalAmount').textContent = `Rs. ${totalAmount}`;

    const freeShippingMsg = document.getElementById('freeShippingMsg');
    if (itemsTotal > 2000) {
        freeShippingMsg.style.display = 'flex';
    }

    if (cartSummary) cartSummary.style.display = 'flex';
}

// ===== CHANGE QUANTITY =====
function changeQuantity(id, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === id);

    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

// ===== REMOVE ITEM =====
function removeItem(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
    showToast('Item removed from cart!', 'error');
}

// ===== PROCEED TO CHECKOUT =====
function proceedToCheckout() {
    const token = localStorage.getItem('token');
    if (!token) {
        showToast('Please login first to checkout!', 'error');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }
    document.getElementById('checkoutModal').style.display = 'flex';
}

// ===== CLOSE MODAL =====
function closeModal() {
    document.getElementById('checkoutModal').style.display = 'none';
}

// ===== PLACE ORDER =====
async function placeOrder() {
    const token = localStorage.getItem('token');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    const street = document.getElementById('street').value.trim();
    const city = document.getElementById('city').value.trim();
    const province = document.getElementById('province').value.trim();
    const postalCode = document.getElementById('postalCode').value.trim();
    const paymentMethod = document.getElementById('paymentMethod').value;

    // Validation
    if (!street || !city || !province || !postalCode) {
        return showToast('Please fill all shipping details!', 'error');
    }

    const itemsTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingPrice = itemsTotal > 2000 ? 0 : 200;

    const orderData = {
        items: cart.map(item => ({
            product: item.id,
            quantity: item.quantity
        })),
        shippingAddress: { street, city, province, postalCode, country: 'Pakistan' },
        paymentMethod,
        itemsPrice: itemsTotal,
        shippingPrice,
        totalPrice: itemsTotal + shippingPrice
    };

    try {
        const res = await fetch(`${API}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(orderData)
        });

        const data = await res.json();

        if (data.success) {
            // Clear cart
            localStorage.removeItem('cart');
            updateCartCount();
            closeModal();
            showToast('Order placed successfully! 🎉', 'success');
            setTimeout(() => window.location.href = 'index.html', 2000);
        } else {
            showToast(data.message || 'Order failed!', 'error');
        }

    } catch (error) {
        showToast('Server error! Please try again.', 'error');
    }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    updateCartCount();
    loadCart();
});