// Get DOM elements
const loginForm = document.getElementById('loginForm');
const loginBox = document.querySelector('.login-box');
const dashboard = document.getElementById('dashboard');
const errorMessage = document.getElementById('error-message');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const testProtectedBtn = document.getElementById('testProtectedBtn');

// Check if user is already logged in
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
        const userData = JSON.parse(localStorage.getItem('user_data'));
        if (userData) {
            showDashboard(userData, token);
        }
    }
});

// Login form submission
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Show loading state
    setLoadingState(true);
    hideError();

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Login failed');
        }

        // Store token and user data
        localStorage.setItem('jwt_token', data.token);
        localStorage.setItem('user_data', JSON.stringify(data.user));

        // Show dashboard
        showDashboard(data.user, data.token);

    } catch (error) {
        showError(error.message);
    } finally {
        setLoadingState(false);
    }
});

// Logout functionality
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_data');

    // Reset form
    loginForm.reset();

    // Show login form
    dashboard.style.display = 'none';
    loginBox.style.display = 'block';

    // Clear protected response
    document.getElementById('protectedResponse').classList.remove('show');
});

// Test protected route
testProtectedBtn.addEventListener('click', async () => {
    const token = localStorage.getItem('jwt_token');
    const responseBox = document.getElementById('protectedResponse');

    try {
        const response = await fetch('/api/protected', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const data = await response.json();

        responseBox.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
        responseBox.classList.add('show');

        if (!response.ok) {
            responseBox.style.background = '#fee';
            responseBox.style.color = '#e74c3c';
        } else {
            responseBox.style.background = '#d4edda';
            responseBox.style.color = '#155724';
        }

    } catch (error) {
        responseBox.innerHTML = `<pre>Error: ${error.message}</pre>`;
        responseBox.style.background = '#fee';
        responseBox.style.color = '#e74c3c';
        responseBox.classList.add('show');
    }
});

// Helper functions
function showDashboard(user, token) {
    // Hide login form
    loginBox.style.display = 'none';

    // Show dashboard
    dashboard.style.display = 'block';

    // Populate user data
    document.getElementById('displayUsername').textContent = user.username;
    document.getElementById('displayEmail').textContent = user.email;
    document.getElementById('displayUserId').textContent = user.id;
    document.getElementById('tokenDisplay').value = token;
}

function setLoadingState(isLoading) {
    const btnText = document.querySelector('.btn-text');
    const loader = document.querySelector('.loader');

    if (isLoading) {
        btnText.style.display = 'none';
        loader.style.display = 'inline-block';
        loginBtn.disabled = true;
    } else {
        btnText.style.display = 'inline';
        loader.style.display = 'none';
        loginBtn.disabled = false;
    }
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
}

function hideError() {
    errorMessage.classList.remove('show');
}
