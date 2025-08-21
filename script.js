document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const loginTab = document.getElementById('login-tab');
    const registerTab = document.getElementById('register-tab');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const loginMessage = document.getElementById('login-message');
    const registerMessage = document.getElementById('register-message');
    const themeToggle = document.getElementById('theme-toggle');
    const passwordToggles = document.querySelectorAll('.toggle-password');
    const passwordField = document.getElementById('register-password');
    
    // Tab Switching
    function switchTab(tab) {
         const loginHeader = document.getElementById('login-header');
         const registerHeader = document.getElementById('register-header');
    
    if (tab === 'login') {
        // Show login header/form
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
        loginHeader.style.display = 'block';
        registerHeader.style.display = 'none';
        
    } else {
        // Show register header/form
        loginTab.classList.remove('active');
        registerTab.classList.add('active');
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
        loginHeader.style.display = 'none';
        registerHeader.style.display = 'block';
    }
        // Clear messages when switching tabs
        loginMessage.textContent = '';
        loginMessage.className = 'message';
        registerMessage.textContent = '';
        registerMessage.className = 'message';
    }

    loginTab.addEventListener('click', () => switchTab('login'));
    registerTab.addEventListener('click', () => switchTab('register'));

    // Toggle Password Visibility
    passwordToggles.forEach((toggle, index) => {
        toggle.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    });

    // Dark/Light Mode Toggle
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const icon = this.querySelector('i');
        
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun');
        } else {
            localStorage.setItem('theme', 'light');
            icon.classList.replace('fa-sun', 'fa-moon');
        }
    });

    // Check for saved theme preference
    if (localStorage.getItem('theme') === 'dark' || 
        (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches && !localStorage.getItem('theme'))) {
        document.body.classList.add('dark-mode');
        themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
    }

    // Form Validation and Submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        
        // Simple validation - in a real app, this would be an API call
        if (email && password) {
            loginMessage.textContent = 'Login successful! Redirecting...';
            loginMessage.className = 'message success';
            
            // Show success message with animation
            setTimeout(() => {
                loginMessage.style.opacity = 0;
                setTimeout(() => {
                    // In a real app, you would redirect to the dashboard
                    window.location.href = '#';
                }, 300);
            }, 2000);
        } else {
            loginMessage.textContent = 'Please enter both email and password.';
            loginMessage.className = 'message error';
        }
    });

    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        // Validation
        if (!name || !email || !password || !confirmPassword) {
            registerMessage.textContent = 'Please fill in all fields.';
            registerMessage.className = 'message error';
            return;
        }
        
        if (password !== confirmPassword) {
            registerMessage.textContent = 'Passwords do not match.';
            registerMessage.className = 'message error';
            return;
        }
        
        // Simple password strength check
        const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (!passwordRegex.test(password)) {
            registerMessage.textContent = 'Password must be at least 8 characters with 1 uppercase and 1 number.';
            registerMessage.className = 'message error';
            return;
        }
        
        // In a real app, this would be an API call
        registerMessage.textContent = 'Registration successful! Please login.';
        registerMessage.className = 'message success';
        
        // Auto-switch to login tab after successful registration
        setTimeout(() => {
            switchTab('login');
            document.getElementById('login-email').value = email;
            registerForm.reset();
        }, 2000);
    });

    // Password strength indicator
    passwordField?.addEventListener('input', function() {
        const password = this.value;
        if (!password) return;
        
        // You could add visual feedback for password strength here
        // This is left as an enhancement
    });

    // Social Login Buttons - in a real app these would link to OAuth providers
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // In a real app, this would redirect to the social login provider
            loginMessage.textContent = 'Social login would redirect to provider';
            loginMessage.className = 'message';
        });
    });
});