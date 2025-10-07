
        document.addEventListener("DOMContentLoaded", () => {
            const backendUrl = "https://localhost:7017/api";
            const imageBaseUrl = "https://localhost:7017/images/";
            const productContainer = document.getElementById("productContainer");

            // Modal elements
            const modal = document.getElementById("productModal");
            const closeBtn = document.querySelector(".close");
            const detailImage = document.getElementById("detailImage");
            const detailTitle = document.getElementById("detailTitle");
            const detailBrand = document.getElementById("detailBrand");
            const detailPrice = document.getElementById("detailPrice");
            const detailType = document.getElementById("detailType");
            const detailDescription = document.getElementById("detailDescription");
            const detailOffer = document.getElementById("detailOffer");
            const modalAddToCart = document.getElementById("modalAddToCart");
            let currentProductId = null;

            async function loadOffers() {
                productContainer.innerHTML = "<p>Loading offers…</p>";
                try {
                    const res = await fetch(`${backendUrl}/ProductFilter?onOffer=true`);
                    const items = await res.json();

                    productContainer.innerHTML = "";
                    if (!items || items.length === 0) {
                        productContainer.innerHTML = "<p>No offers available.</p>";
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
                                                         
                                                           <p><strong>Price:</strong>$${p.price} </p>
                                                           <p><strong>Offer:</strong>$${p.offer} </p>
                                                          <div class="btn-container">
                                                            <button class="view-btn">View Details</button>
                                                            <button class="add-btn" data-id="${p.id}">Add to Cart</button>
                                                          </div>
                                                        `;
                        productContainer.appendChild(card);

                        // View details event
                        card.querySelector(".view-btn").addEventListener("click", () => {
                            currentProductId = p.id;
                            detailImage.src = imgUrl;
                            detailTitle.textContent = p.title;
                            detailBrand.textContent = p.brand ?? "";
                            detailPrice.textContent = p.price;
                            detailType.textContent = p.type ?? "N/A";
                            detailDescription.textContent = p.description ?? "No description available.";
                            //detailOffer.textContent = p.offer ? `${p.offer}% OFF` : "";
        detailOffer.textContent = p.offer ? `Special Offer: $${p.offer}` : "";
        modal.style.display = "flex";
                        });

                        // Add to cart button in card
                        card.querySelector(".add-btn").addEventListener("click", async () => {
            await addToCart(p.id);
                        });
                    });
                } catch (err) {
            console.error("Error loading offers:", err);
        productContainer.innerHTML = "<p>Error loading offers.</p>";
                }
            }

        async function addToCart(productId) {
                const token = localStorage.getItem("token");
        if (!token) {
            alert("Please login first!");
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
            alert("Added to cart!");
                } else {
                    const err = await res.text();
        alert("Failed to add: " + err);
                }
            }

            // Modal add to cart
            modalAddToCart.addEventListener("click", async () => {
                if (currentProductId) {
            await addToCart(currentProductId);
                }
            });

            // Close modal
            closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
            });
            window.addEventListener("click", (e) => {
                if (e.target === modal) modal.style.display = "none";
            });

        loadOffers();
        });










        const openBtn = document.getElementById("openSidebar");
        const closeBtn = document.getElementById("closeSidebar");
        const sidebar = document.getElementById("sidebar");
        const overlay = document.getElementById("sidebarOverlay");

        function openSidebar() {
            sidebar.classList.add("open");
        overlay.classList.add("active");
        document.body.style.overflow = "hidden"; // 🚫 منع الاسكرول
        }

        function closeSidebar() {
            sidebar.classList.remove("open");
        overlay.classList.remove("active");
        document.body.style.overflow = ""; // ✅ رجوع الاسكرول الطبيعي
        }

        openBtn.addEventListener("click", openSidebar);
        closeBtn.addEventListener("click", closeSidebar);
        overlay.addEventListener("click", closeSidebar);












        const seeAllBtn = document.getElementById("seeAllBtn");
        const extraCategories = document.querySelectorAll(".extra-category");

        seeAllBtn.addEventListener("click", (e) => {
            e.preventDefault();

            // اظهار / اخفاء العناصر الإضافية
            extraCategories.forEach(item => {
                if (item.style.display === "none" || item.style.display === "") {
            item.style.display = "block";
        seeAllBtn.textContent = "See Less"; // غير النص
                } else {
            item.style.display = "none";
        seeAllBtn.textContent = "See All"; // رجع النص تاني
                }
            });
        });
