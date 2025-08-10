document.addEventListener("DOMContentLoaded", function () {
    if (localStorage.getItem("loggedInUser")) {
        window.location.href = "dashboard.html"; // Redirect to dashboard if already logged in
    }
});

// Show Login / Signup Form
function showLogin() {
    document.getElementById("login-container").classList.remove("hidden");
    document.getElementById("signup-container").classList.add("hidden");
}

function showSignup() {
    document.getElementById("signup-container").classList.remove("hidden");
    document.getElementById("login-container").classList.add("hidden");
}

// Signup Function
function signup() {
    let username = document.getElementById("signup-username").value;
    let password = document.getElementById("signup-password").value;

    if (!username || !password) {
        alert("Please enter all details!");
        return;
    }

    if (localStorage.getItem(username)) {
        alert("User already exists! Try logging in.");
        return;
    }

    localStorage.setItem(username, password); // Store user credentials
    alert("Signup successful! You can now log in.");
    showLogin();
}

// Login Function
function login() {
    let username = document.getElementById("login-username").value;
    let password = document.getElementById("login-password").value;

    let storedPassword = localStorage.getItem(username);

    if (storedPassword && storedPassword === password) {
        localStorage.setItem("loggedInUser", username);
        window.location.href = "dashboard.html"; // Redirect to dashboard
    } else {
        alert("Invalid login credentials!");
    }
}

// Logout Function
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html"; // Redirect to login page
}
