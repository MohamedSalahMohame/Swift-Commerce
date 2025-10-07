
        document.addEventListener("DOMContentLoaded", () => {
            const backendUrl = "https://localhost:7017/api";
    const imageBaseUrl = "https://localhost:7017/images/";
    const productContainer = document.getElementById("productContainer");
    const modal = document.getElementById("productModal");
    const closeBtn = modal.querySelector(".close");

    const urlParams = new URLSearchParams(location.search);
    const rawCategory = urlParams.get("category") || "Phone";

    // normalize category name for CSS
    const safeCategory = rawCategory.toLowerCase().trim();
    document.body.classList.remove("phone", "computer", "tablets");
    if (safeCategory.startsWith("phone")) document.body.classList.add("phone");
    else if (safeCategory.startsWith("computer")) document.body.classList.add("computer");
    else if (safeCategory.startsWith("tablet")) document.body.classList.add("tablets");

    // page title
    const categoryTitleEl = document.getElementById("categoryTitle");
    if (categoryTitleEl) {
        categoryTitleEl.textContent =
        rawCategory === "All"
            ? "All Products"
            : `${rawCategory} Products`;
            }

    const category = rawCategory; // for API

    // === Build API URL from filters ===
    function buildUrl(filters = { }) {
                const qs = new URLSearchParams();
    qs.set("category", category);
    if (filters.brand) qs.set("brand", filters.brand);
    if (filters.minPrice) qs.set("minPrice", filters.minPrice);
    if (filters.maxPrice) qs.set("maxPrice", filters.maxPrice);
    if (filters.features) qs.set("features", filters.features);
    if (filters.onOffer) qs.set("onOffer", "true");
    if (filters.specification) qs.set("type", filters.specification);
    if (filters.search) qs.set("search", filters.search);
    return `${backendUrl}/ProductFilter?${qs.toString()}`;
            }

    async function fetchJson(url) {
                const res = await fetch(url);
    if (!res.ok) throw new Error(await res.text());
    return res.json();
            }

    // === Render products ===
    function renderProducts(items) {
        productContainer.innerHTML = "";
    if (!items || !items.length) {
        productContainer.innerHTML = "<p>No products found.</p>";
    return;
                }
                items.forEach(p => {
                    const card = document.createElement("div");
    card.className = "device-card";
    const imgUrl = `${imageBaseUrl}${encodeURIComponent(p.title)}.jpg`;

    card.innerHTML = `
    <img src="${imgUrl}" alt="${p.title}" onerror="this.src='fallback.jpg'">
        <h4>${p.title}</h4>
        <p><strong>Brand:</strong> ${p.brand ?? ""}</p>
        <p><strong>Price:</strong> $${p.price}</p>
        <small>${p.description ?? ""}</small><br>
            <div><button class="view-btn" data-id="${p.id}">View Details</button></div>
            <br />
            <div><button class="add-btn" data-id="${p.id}">Add to Cart</button></div>
            `;
            productContainer.appendChild(card);
                });
            }

            // === Add to Cart (fixed) ===
            async function addToCart(productId) {
                try {
                    const token = localStorage.getItem("token");
            if (!token) {
                alert("⚠️ Please login first!");
            return;
                    }

            const res = await fetch(`${backendUrl}/Cart/add?productId=${productId}`, {
                method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
                        }
                    });

            if (res.ok) {
                alert("✅ Product added to cart!");
                    } else {
                        const msg = await res.text().catch(() => res.statusText);
            alert("❌ Failed to add: " + msg);
                    }
                } catch (err) {
                alert("❌ Error adding to cart: " + err.message);
                }
            }

            // === Open Product Modal ===
            async function openProductModal(productId) {
                try {
                    const detail = await fetchJson(`${backendUrl}/Products/${productId}`);

            document.getElementById("detailTitle").textContent = detail.title;
            document.getElementById("detailBrand").textContent = detail.brand;
            document.getElementById("detailPrice").textContent = detail.price;
            document.getElementById("detailType").textContent = detail.type ?? "";
            document.getElementById("detailDescription").textContent = detail.description ?? "";

            const offerEl = document.getElementById("detailOffer");
                    if (detail.offer && detail.offer > 0) {
                offerEl.textContent = `Offer: $${detail.offer}`;
            offerEl.style.display = "block";
                    } else {
                offerEl.style.display = "none";
                    }

            const imgEl = document.getElementById("detailImage");
            imgEl.src = `${imageBaseUrl}${encodeURIComponent(detail.title)}.jpg`;

            // modal Add to Cart
            const modalAddBtn = document.getElementById("detailAddToCart");
                    modalAddBtn.onclick = () => addToCart(detail.id);

            modal.style.display = "flex";
                } catch {
                alert("Failed to load product details");
                }
            }

            // === Modal close ===
            closeBtn.onclick = () => modal.style.display = "none";
            window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

            // === Event delegation for product buttons ===
            productContainer.addEventListener("click", async e => {
                const addBtn = e.target.closest(".add-btn");
            if (addBtn) return addToCart(addBtn.dataset.id);

            const viewBtn = e.target.closest(".view-btn");
            if (viewBtn) return openProductModal(viewBtn.dataset.id);
            });

            // === Filters ===
            document.querySelector(".apply-btn").addEventListener("click", async () => {
                const filters = {
                brand: document.getElementById("brand").value,
            minPrice: document.getElementById("min-price").value,
            maxPrice: document.getElementById("max-price").value,
            features: document.getElementById("features").value,
            onOffer: document.getElementById("on-offer").checked,
            specification: document.getElementById("specification").value,
            search: document.getElementById("searchInput").value
                };
            const url = buildUrl(filters);
            const data = await fetchJson(url);
            renderProducts(data);
            });

            // === Search ===
            document.getElementById("searchBtn").addEventListener("click", async () => {
                const filters = {search: document.getElementById("searchInput").value };
            const url = buildUrl(filters);
            const data = await fetchJson(url);
            renderProducts(data);
            });

            // === Initial load ===
            (async () => {
                const url = buildUrl();
            const data = await fetchJson(url);
            renderProducts(data);
            })();
        });
 
