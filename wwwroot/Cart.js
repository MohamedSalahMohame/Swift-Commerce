 async function loadCart() {
            const token = localStorage.getItem("token");
            const container = document.getElementById("cartContainer");
            const summary = document.getElementById("cartSummary");

            container.innerHTML = "<p>Loading cart...</p>";

            try {
                const res = await fetch("https://localhost:7017/api/Cart/user", {
                    headers: { "Authorization": `Bearer ${token}` }
                });

                if (!res.ok) {
                    container.innerHTML = "<p style='color:red;'>Failed to load cart. Please login.</p>";
                    return;
                }

                const items = await res.json();
                if (items.length === 0) {
                    container.innerHTML = "<p>Your cart is empty.</p>";
                    summary.innerHTML = "";
                    return;
                }

                container.innerHTML = "";
                let grandTotal = 0;

                items.forEach(item => {
                    const total = item.price * item.quantity;
                    grandTotal += total;

                    const div = document.createElement("div");
                    div.className = "cart-item";
                    div.innerHTML = `
                                                        <div class="cart-item-left">
                                                            <img src="/images/${item.title}.jpg" alt="${item.title}">
                                                            <div>
                                                                <h4>${item.title}</h4>
                                                                <p>Price: $${item.price}</p>
                                                                <p>
                                                                  Quantity:
                                                                  <input type="number" id="qty-${item.productId}" value="${item.quantity}" min="1"
                                                                         style="width:60px; padding:4px;">
                                                                </p>
                                                                <p><strong>Total: $${total}</strong></p>
                                                            </div>
                                                        </div>
                                                        <div class="cart-actions">
                                                            <button class="update-btn" onclick="updateQuantity(${item.productId})">Update</button>
                                                            <button class="remove-btn" onclick="removeFromCart(${item.productId})">Remove</button>
                                                        </div>
                                                    `;
                    container.appendChild(div);
                });

                summary.innerHTML = `
                                                    <h3>Grand Total: $${grandTotal} </h3>
                                                    <button class="checkout-btn" onclick="location.href='checkout.html'">Proceed to Checkout</button>

                                                `;

            } catch (err) {
                console.error(err);
                container.innerHTML = "<p style='color:red;'>Error loading cart.</p>";
            }
        }

        // Update quantity in backend                        //    <button href="checkout.html" class="checkout-btn">Proceed to Checkout</button>

    async function updateQuantity(productId) {
            const token = localStorage.getItem("token");
    const newQty = document.getElementById(`qty-${productId}`).value;

    try {
                const res = await fetch(`https://localhost:7017/api/Cart/update?productId=${productId}&quantity=${newQty}`, {
        method: "PUT",
    headers: {"Authorization": `Bearer ${token}` }
                });

    if (res.ok) {
        loadCart();
                } else {
        alert("Failed to update quantity.");
                }
            } catch (err) {
        console.error(err);
    alert("Error updating quantity.");
            }
        }

    // Remove product permanently
    async function removeFromCart(productId) {
            const token = localStorage.getItem("token");

    try {
                const res = await fetch(`https://localhost:7017/api/Cart/remove?productId=${productId}`, {
        method: "DELETE",
    headers: {"Authorization": `Bearer ${token}` }
                });

    if (res.ok) {
        loadCart(); // refresh cart after deletion
                } else {
        alert("Failed to remove item.");
                }
            } catch (err) {
        console.error(err);
    alert("Error removing item.");
            }
        }

    window.onload = loadCart;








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

