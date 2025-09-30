/**
 * Heritage Travel Assistant - Authentication Module
 * Handles user authentication including Gmail login/signup
 */

// User authentication state
let currentUser = null;

// Check if user is already logged in (from localStorage)
document.addEventListener('DOMContentLoaded', function() {
    // Try to get user data from localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUIForLoggedInUser();
    }
    
    // Initialize auth forms if they exist on the page
    initializeAuthForms();
    
    // Initialize Google Sign-In
    initializeGoogleAuth();
    
    // Update navigation based on auth state
    updateNavigation();
});

/**
 * Initialize authentication forms
 */
function initializeAuthForms() {
    // Login form handling
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simple validation
            if (!email || !password) {
                showMessage('Please fill in all fields', 'error');
                return;
            }
            
            // Simulate login (in a real app, this would call an API)
            loginUser(email, password);
        });
    }
    
    // Signup form handling
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const termsAccepted = document.getElementById('terms').checked;
            
            // Simple validation
            if (!firstName || !lastName || !email || !password) {
                showMessage('Please fill in all fields', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showMessage('Passwords do not match', 'error');
                return;
            }
            
            if (!termsAccepted) {
                showMessage('You must accept the terms and conditions', 'error');
                return;
            }
            
            // Simulate signup (in a real app, this would call an API)
            registerUser({
                firstName,
                lastName,
                email,
                password
            });
        });
    }
    
    // Google auth buttons
    const googleLoginBtn = document.getElementById('googleLogin');
    if (googleLoginBtn) {
        googleLoginBtn.addEventListener('click', function() {
            signInWithGoogle();
        });
    }
    
    const googleSignupBtn = document.getElementById('googleSignup');
    if (googleSignupBtn) {
        googleSignupBtn.addEventListener('click', function() {
            signInWithGoogle();
        });
    }
}

/**
 * Initialize Google Authentication
 * Note: In a real implementation, you would need to include the Google Sign-In API
 * and configure it with your client ID
 */
function initializeGoogleAuth() {
    // This is a simulation of Google Auth initialization
    // In a real app, you would load the Google Sign-In API and initialize it
    console.log('Google Auth initialized');
    
    // Add a script tag for Google Sign-In API (commented out for simulation)
    /*
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
    
    script.onload = function() {
        // Initialize Google Sign-In
        google.accounts.id.initialize({
            client_id: 'YOUR_GOOGLE_CLIENT_ID',
            callback: handleGoogleSignIn
        });
    };
    */
}

/**
 * Sign in with Google (simulation)
 * In a real app, this would trigger the Google Sign-In flow
 */
function signInWithGoogle() {
    // Simulate Google sign-in process
    console.log('Signing in with Google...');
    
    // For demo purposes, create a mock Google user
    setTimeout(() => {
        const googleUser = {
            id: 'google_' + Math.random().toString(36).substr(2, 9),
            firstName: 'Google',
            lastName: 'User',
            email: 'user@gmail.com',
            profilePicture: 'https://lh3.googleusercontent.com/a/default-user',
            authProvider: 'google'
        };
        
        // Set as current user
        setCurrentUser(googleUser);
        
        // Show success message
        showMessage('Successfully signed in with Google!', 'success');
        
        // Redirect to home page after short delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 1000);
}

/**
 * Handle Google Sign-In callback
 * This would be called by the Google Sign-In API in a real implementation
 */
function handleGoogleSignIn(response) {
    // This is a simulation
    console.log('Google Sign-In response received', response);
    
    // In a real app, you would verify the ID token with your backend
    // and create or retrieve the user account
}

/**
 * Login user with email and password
 */
function loginUser(email, password) {
    // Simulate API call to authenticate user
    console.log(`Logging in user: ${email}`);
    
    // For demo purposes, simulate successful login after delay
    setTimeout(() => {
        // In a real app, this would verify credentials against a backend
        
        // Create a mock user object
        const user = {
            id: 'user_' + Math.random().toString(36).substr(2, 9),
            firstName: 'Demo',
            lastName: 'User',
            email: email,
            authProvider: 'email'
        };
        
        // Set as current user
        setCurrentUser(user);
        
        // Show success message
        showMessage('Login successful!', 'success');
        
        // Redirect to home page after short delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 1000);
}

/**
 * Register a new user
 */
function registerUser(userData) {
    // Simulate API call to register user
    console.log('Registering new user:', userData);
    
    // For demo purposes, simulate successful registration after delay
    setTimeout(() => {
        // In a real app, this would create a new user in the backend
        
        // Create a user object
        const user = {
            id: 'user_' + Math.random().toString(36).substr(2, 9),
            firstName: userData.firstName,
            lastName: userData.lastName,
            email: userData.email,
            authProvider: 'email'
        };
        
        // Set as current user
        setCurrentUser(user);
        
        // Show success message
        showMessage('Registration successful!', 'success');
        
        // Redirect to home page after short delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 1000);
}

/**
 * Set current user and save to localStorage
 */
function setCurrentUser(user) {
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    updateUIForLoggedInUser();
    updateNavigation();
}

/**
 * Log out the current user
 */
function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUIForLoggedInUser();
    updateNavigation();
    
    // Redirect to home page
    window.location.href = 'index.html';
}

/**
 * Update UI elements for logged-in user
 */
function updateUIForLoggedInUser() {
    // This function would update any UI elements that should change when a user is logged in
    // For example, showing the user's name, profile picture, etc.
    
    if (!currentUser) return;
    
    // Update user-specific elements if they exist
    const userNameElements = document.querySelectorAll('.user-name');
    userNameElements.forEach(el => {
        el.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
    });
    
    // Update profile picture if it exists
    const profilePicElements = document.querySelectorAll('.user-profile-pic');
    profilePicElements.forEach(el => {
        if (currentUser.profilePicture) {
            el.src = currentUser.profilePicture;
            el.style.display = 'block';
        }
    });
}

/**
 * Update navigation based on authentication state
 */
function updateNavigation() {
    // Get navigation elements
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    // Check if auth links already exist
    const existingAuthLinks = navLinks.querySelector('.auth-links');
    if (existingAuthLinks) {
        navLinks.removeChild(existingAuthLinks);
    }
    
    // Create auth links container
    const authLinks = document.createElement('div');
    authLinks.className = 'auth-links';
    
    if (currentUser) {
        // User is logged in - show profile and logout
        const profileLink = document.createElement('li');
        profileLink.innerHTML = `<a href="profile.html">My Profile</a>`;
        
        const logoutLink = document.createElement('li');
        logoutLink.innerHTML = `<a href="#" id="logoutBtn">Logout</a>`;
        
        navLinks.appendChild(profileLink);
        navLinks.appendChild(logoutLink);
        
        // Add logout event listener
        document.getElementById('logoutBtn').addEventListener('click', function(e) {
            e.preventDefault();
            logoutUser();
        });
    } else {
        // User is not logged in - show login and signup
        const loginLink = document.createElement('li');
        loginLink.innerHTML = `<a href="login.html">Login</a>`;
        
        const signupLink = document.createElement('li');
        signupLink.innerHTML = `<a href="signup.html">Sign Up</a>`;
        
        navLinks.appendChild(loginLink);
        navLinks.appendChild(signupLink);
    }
}

/**
 * Show a message to the user
 */
function showMessage(message, type = 'info') {
    // Check if a message container already exists
    let messageContainer = document.querySelector('.auth-message');
    
    // If not, create one
    if (!messageContainer) {
        messageContainer = document.createElement('div');
        messageContainer.className = 'auth-message';
        
        // Add styles
        messageContainer.style.position = 'fixed';
        messageContainer.style.top = '20px';
        messageContainer.style.right = '20px';
        messageContainer.style.padding = '15px 20px';
        messageContainer.style.borderRadius = '5px';
        messageContainer.style.boxShadow = '0 3px 10px rgba(0,0,0,0.2)';
        messageContainer.style.zIndex = '1000';
        messageContainer.style.transition = 'all 0.3s ease';
        
        document.body.appendChild(messageContainer);
    }
    
    // Set message content and style based on type
    messageContainer.textContent = message;
    
    // Set color based on message type
    if (type === 'error') {
        messageContainer.style.backgroundColor = '#f8d7da';
        messageContainer.style.color = '#721c24';
        messageContainer.style.borderLeft = '4px solid #f5c6cb';
    } else if (type === 'success') {
        messageContainer.style.backgroundColor = '#d4edda';
        messageContainer.style.color = '#155724';
        messageContainer.style.borderLeft = '4px solid #c3e6cb';
    } else {
        messageContainer.style.backgroundColor = '#cce5ff';
        messageContainer.style.color = '#004085';
        messageContainer.style.borderLeft = '4px solid #b8daff';
    }
    
    // Show the message
    messageContainer.style.display = 'block';
    
    // Hide after 3 seconds
    setTimeout(() => {
        messageContainer.style.opacity = '0';
        setTimeout(() => {
            messageContainer.style.display = 'none';
            messageContainer.style.opacity = '1';
        }, 300);
    }, 3000);
}

// Export functions for external use
window.HeritageTravelAuth = {
    loginUser,
    registerUser,
    logoutUser,
    signInWithGoogle,
    getCurrentUser: () => currentUser
};