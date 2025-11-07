// Admin Authentication JavaScript

class AdminAuth {
    constructor() {
        this.init();
    }

    init() {
        // Check if already authenticated
        this.checkExistingAuth();
        
        // Setup event listeners
        this.setupEventListeners();
    }

    checkExistingAuth() {
        const isAuthenticated = sessionStorage.getItem('adminAuthenticated');
        const loginTime = parseInt(sessionStorage.getItem('adminLoginTime'));
        const currentTime = Date.now();
        const sessionDuration = 24 * 60 * 60 * 1000; // 24 hours

        if (isAuthenticated && (currentTime - loginTime < sessionDuration)) {
            // Already authenticated and session is valid
            window.location.href = 'admin-dashboard.html';
        }
    }

    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Show/hide password toggle
        const togglePassword = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('password');
        
        if (togglePassword && passwordInput) {
            togglePassword.addEventListener('click', () => {
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                
                const icon = togglePassword.querySelector('i');
                if (type === 'password') {
                    icon.classList.remove('fa-eye-slash');
                    icon.classList.add('fa-eye');
                } else {
                    icon.classList.remove('fa-eye');
                    icon.classList.add('fa-eye-slash');
                }
            });
        }

        // Enter key support
        document.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const loginBtn = document.getElementById('loginBtn');
                if (loginBtn && !loginBtn.disabled) {
                    loginBtn.click();
                }
            }
        });
    }

    handleLogin() {
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const loginBtn = document.getElementById('loginBtn');
        const errorMessage = document.getElementById('errorMessage');

        // Clear previous error
        this.hideError();

        // Validate input
        if (!username || !password) {
            this.showError('Please enter both username and password.');
            return;
        }

        // Show loading state
        this.setLoadingState(true);

        // Simulate authentication delay (for better UX)
        setTimeout(() => {
            if (this.authenticate(username, password)) {
                // Success
                this.setLoadingState(false);
                this.showSuccess('Login successful! Redirecting...');
                
                // Set authentication
                sessionStorage.setItem('adminAuthenticated', 'true');
                sessionStorage.setItem('adminLoginTime', Date.now().toString());
                sessionStorage.setItem('adminUsername', username);

                // Redirect after short delay
                setTimeout(() => {
                    window.location.href = 'admin-dashboard.html';
                }, 1000);
            } else {
                // Failed
                this.setLoadingState(false);
                this.showError('Invalid username or password. Please try again.');
                
                // Clear password field
                document.getElementById('password').value = '';
                document.getElementById('password').focus();
            }
        }, 1000);
    }

    authenticate(username, password) {
        // Default credentials plus new admins
        const validCredentials = [
            { username: 'admin', password: 'admin123' },
            { username: 'administrator', password: 'admin123' },
            { username: 'root', password: 'admin123' },
            { username: 'adnil@sponty.com.ph', password: 'adnil111' },
            { username: 'jesie@sponty.com.ph', password: 'jesie111' },
            { username: 'jamaica@sponty.com.ph', password: 'jamaica111' },
            { username: 'cyrille@sponty.com.ph', password: 'cyrille111' }
        ];

        return validCredentials.some(cred => 
            cred.username === username && cred.password === password
        );
    }

    setLoadingState(loading) {
        const loginBtn = document.getElementById('loginBtn');
        const btnText = document.getElementById('btnText');
        const btnSpinner = document.getElementById('btnSpinner');
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');

        if (loading) {
            loginBtn.disabled = true;
            loginBtn.classList.add('opacity-75', 'cursor-not-allowed');
            btnText.textContent = 'Signing In...';
            btnSpinner.classList.remove('hidden');
            usernameInput.disabled = true;
            passwordInput.disabled = true;
        } else {
            loginBtn.disabled = false;
            loginBtn.classList.remove('opacity-75', 'cursor-not-allowed');
            btnText.textContent = 'Sign In';
            btnSpinner.classList.add('hidden');
            usernameInput.disabled = false;
            passwordInput.disabled = false;
        }
    }

    showError(message) {
        const errorMessage = document.getElementById('errorMessage');
        const errorText = document.getElementById('errorText');
        
        errorText.textContent = message;
        errorMessage.classList.remove('hidden');
        
        // Add shake animation
        errorMessage.classList.add('animate-shake');
        setTimeout(() => {
            errorMessage.classList.remove('animate-shake');
        }, 500);
    }

    hideError() {
        const errorMessage = document.getElementById('errorMessage');
        errorMessage.classList.add('hidden');
    }

    showSuccess(message) {
        const successMessage = document.getElementById('successMessage');
        const successText = document.getElementById('successText');
        
        if (successMessage && successText) {
            successText.textContent = message;
            successMessage.classList.remove('hidden');
        } else {
            // Create success message if it doesn't exist
            const successDiv = document.createElement('div');
            successDiv.id = 'successMessage';
            successDiv.className = 'mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center';
            successDiv.innerHTML = `
                <i class="fas fa-check-circle mr-2"></i>
                <span id="successText">${message}</span>
            `;
            
            const form = document.getElementById('loginForm');
            form.parentNode.insertBefore(successDiv, form);
        }
    }
}

// Initialize authentication when page loads
document.addEventListener('DOMContentLoaded', () => {
    new AdminAuth();
});

// Add shake animation CSS if not already present
if (!document.querySelector('#shake-animation-style')) {
    const style = document.createElement('style');
    style.id = 'shake-animation-style';
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-shake {
            animation: shake 0.5s ease-in-out;
        }
    `;
    document.head.appendChild(style);
}
