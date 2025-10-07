const backendUrl = "https://localhost:7017/api";
const categoryContainer = document.getElementById("categoryContainer");
const productContainer = document.getElementById("productContainer");

const categories = [
    "Phone", "Computer", "Laptop", "Headphone", "Screens",
    "Tablets", "Cameras", "Smart Home Devices", "Networking", "Wearable Technology", "TVs", "Drones", "Radio", "Portable", "Printer", "Projector"
];

// ====================== CATEGORY LOADING ======================
function loadCategories() {
    if (!categoryContainer) return;
    categoryContainer.innerHTML = "";
    categories.forEach(cat => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="https://localhost:7017/images/${cat}.jpg" alt="${cat}">
            <h4>${cat}</h4>
        `;
        card.addEventListener("click", () => {
            window.location.href = `products.html?category=${encodeURIComponent(cat)}`;
        });
        categoryContainer.appendChild(card);
    });
}

// ====================== PRODUCT LOADING ======================
function loadProducts(category) {
    fetch(`${backendUrl}/ProductFilter?category=${encodeURIComponent(category)}`)
        .then(res => res.json())
        .then(data => {
            if (!productContainer) return;
            productContainer.innerHTML = "";
            data.forEach(p => {
                const card = document.createElement("div");
                card.className = "card";
                card.innerHTML = `
                    <img src="https://localhost:7017/images/${p.imageUrl}.jpg" alt="${p.title}">
                    <h4>${p.title}</h4>
                    <p>${p.price} EGP</p>
                    <small>${p.description}</small>
                `;
                productContainer.appendChild(card);
            });
        })
        .catch(err => console.error("Error loading products:", err));
}

const homeLink = document.getElementById("homeLink");
if (homeLink) homeLink.addEventListener("click", loadCategories);
loadCategories();

// ====================== MODALS ======================
const registerBtn = document.getElementById("sign-in-text");
const registerModal = document.getElementById("register-modal");
const closeRegister = document.getElementById("close-register");

const loginBtn = document.getElementById("login-text");
const loginModal = document.getElementById("login-modal");
const closeLogin = document.getElementById("close-login");

registerBtn?.addEventListener("click", () => {
    if (!localStorage.getItem("token")) {
        registerModal.style.display = "flex";
    }
});

closeRegister?.addEventListener("click", () => {
    registerModal.style.display = "none";
});

loginBtn?.addEventListener("click", () => {
    if (loginBtn.textContent === "Login") {
        loginModal.style.display = "flex";
    } else {
        // Logout
        localStorage.clear();
        location.reload();
    }
});

closeLogin?.addEventListener("click", () => {
    loginModal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === registerModal) registerModal.style.display = "none";
    if (e.target === loginModal) loginModal.style.display = "none";
});

// ====================== REGISTER ======================
document.getElementById("register-form")?.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("reg-name").value;
    const email = document.getElementById("reg-email").value;
    const password = document.getElementById("reg-password").value;

    try {
        const response = await fetch(`${backendUrl}/Auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            alert("Register failed: " + (data.message || response.statusText));
            return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("userName", name);

        alert("Registration successful!");
        registerModal.style.display = "none";
        updateUI();
    } catch (error) {
        console.error("Error:", error);
        alert("An error occurred while registering.");
    }
});

// ====================== LOGIN ======================
document.getElementById("login-form")?.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("login-name").value;
    const password = document.getElementById("login-password").value;

    try {
        const response = await fetch(`${backendUrl}/Auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, password })
        });

        const data = await response.json();

        if (!response.ok) {
            alert("Login failed: " + (data.message || response.statusText));
            return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("userName", name);

        alert("Login successful!");
        loginModal.style.display = "none";
        updateUI();
    } catch (error) {
        console.error("Error:", error);
        alert("An error occurred while logging in.");
    }
});

// ====================== AUTH UI UPDATE ======================
function updateUI() {
    const token = localStorage.getItem("token");
    const userName = localStorage.getItem("userName");

    if (token && userName) {
        registerBtn.textContent = `Hello ${userName}`;
        registerBtn.style.cursor = "default"; // not clickable
        loginBtn.textContent = "Logout";
    } else {
        registerBtn.textContent = "Register";
        registerBtn.style.cursor = "pointer";
        loginBtn.textContent = "Login";
    }
}
document.addEventListener("DOMContentLoaded", () => {
    const categorySelect = document.getElementById("categorySelect");
    const searchInput = document.getElementById("searchInput");

    // Check if there's a category in the URL (for products.html)
    const params = new URLSearchParams(window.location.search);
    const category = params.get("category");

    if (category) {
        // Set dropdown and input to the selected category
        categorySelect.value = category;
        //    searchInput.value = category;
    }

    // When user changes category from dropdown
    categorySelect.addEventListener("change", () => {
        const selected = categorySelect.value;

        if (selected && selected !== "All") {
            // Redirect to products page with category filter
            window.location.href = `products.html?category=${encodeURIComponent(selected)}`;
        } else {
            // Go to products page without filter
            window.location.href = "index.html";
        }
    });
});

// Run on load
updateUI();






