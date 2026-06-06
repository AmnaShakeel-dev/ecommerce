const API = 'http://localhost:5000/api';

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => toast.className = 'toast', 3000);
}

// ===== TOGGLE FORM =====
function toggleForm() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    loginForm.style.display = loginForm.style.display === 'none' ? 'block' : 'none';
    registerForm.style.display = registerForm.style.display === 'none' ? 'block' : 'none';
}

// ===== LOGIN =====
async function login() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    // Validation
    if (!email || !password) {
        return showToast('Please fill all fields!', 'error');
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
        return showToast('Please enter a valid email!', 'error');
    }

    try {
        const res = await fetch(`${API}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (data.success) {
            // Save token and user info
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            showToast(`Welcome back, ${data.user.name}! 👋`, 'success');
            setTimeout(() => window.location.href = 'index.html', 1500);
        } else {
            showToast(data.message || 'Login failed!', 'error');
        }

    } catch (error) {
        showToast('Server error! Make sure backend is running.', 'error');
    }
}

// ===== REGISTER =====
async function register() {
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value.trim();

    // Validation
    if (!name || !email || !password) {
        return showToast('Please fill all fields!', 'error');
    }

    if (name.length < 3) {
        return showToast('Name must be at least 3 characters!', 'error');
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
        return showToast('Please enter a valid email!', 'error');
    }

    if (password.length < 6) {
        return showToast('Password must be at least 6 characters!', 'error');
    }

    try {
        const res = await fetch(`${API}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const data = await res.json();

        if (data.success) {
            // Save token and user info
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            showToast(`Welcome, ${data.user.name}! Account created 🎉`, 'success');
            setTimeout(() => window.location.href = 'index.html', 1500);
        } else {
            showToast(data.message || 'Registration failed!', 'error');
        }

    } catch (error) {
        showToast('Server error! Make sure backend is running.', 'error');
    }
}

// ===== LOGOUT =====
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

// ===== CHECK IF ALREADY LOGGED IN =====
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    if (token) {
        window.location.href = 'index.html';
    }
});