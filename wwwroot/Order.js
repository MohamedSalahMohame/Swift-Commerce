
    async function loadOrders() {
            try {
                const token = localStorage.getItem("token");
    if (!token) {
        document.getElementById("orders-list").innerHTML =
        "<p style='color:red; text-align:center;'>❌ You must login to see your orders.</p>";
    return;
                }

    const response = await fetch("https://localhost:7017/api/Order/user", {
        method: "GET",
    headers: {"Authorization": `Bearer ${token}`, "Content-Type": "application/json" }
                });

    if (!response.ok) throw new Error("Failed to fetch orders");
    const orders = await response.json();
    const ordersList = document.getElementById("orders-list");
    ordersList.innerHTML = "";

    if (orders.length === 0) {
        ordersList.innerHTML = "<p style='text-align:center; color:gray;'>No orders found.</p>";
    return;
                }

                orders.forEach(order => {
                    const orderCard = document.createElement("div");
    orderCard.classList.add("order-card");

    orderCard.innerHTML = `
    <div class="order-header">
        <span>Order ID: ${order.id}</span>
        <span class="status ${order.status}">${order.status}</span>
    </div>
    <div class="order-items">
        <div class="order-date"><strong>Date:</strong> ${new Date(order.orderDate).toLocaleDateString()}</div>
        ${order.items.map(item => `
                                <div class="order-item">
                                  <div class="item-info">${item.productName} (x${item.quantity})</div>
                                  <span>$${(item.unitPrice * item.quantity).toFixed(2)}</span>
                                </div>
                              `).join("")}
    </div>


    <div class="order-footer">
        <div class="order-total">💰 Total: $${order.totalAmount.toFixed(2)}</div>
        ${order.status === "Pending" ? `
         <div class="order-actions">
           <button class="cancel-btn" onclick="cancelOrder(${order.id})">Cancel Order</button>
           <button class="paypal-btn" onclick="payWithPayPal(${order.id})">Pay with PayPal</button>
         </div>
       ` : ""}
    </div>

    `;
    ordersList.appendChild(orderCard);
                });
            } catch (error) {
        console.error("Error:", error);
    document.getElementById("orders-list").innerHTML =
    "<p style='color:red; text-align:center;'>❌ Failed to load orders.</p>";
            }
        }

    async function cancelOrder(orderId) {
            if (!confirm("Are you sure you want to cancel this order?")) return;
    try {
                const token = localStorage.getItem("token");
    const response = await fetch(`https://localhost:7017/api/Order/${orderId}/cancel`, {
        method: "PUT",
    headers: {"Authorization": `Bearer ${token}`, "Content-Type": "application/json" }
                });

    if (!response.ok) {
                    const err = await response.json();
    throw new Error(err.message || "Failed to cancel order");
                }

    alert("✅ Order cancelled successfully!");
    loadOrders();
            } catch (error) {
        console.error("Cancel Error:", error);
    alert("❌ " + error.message);
            }
        }

    // 🟢 PayPal Payment
    async function payWithPayPal(orderId) {
            try {
                const response = await fetch(`https://localhost:7017/api/Payment/create-paypal-order?orderId=${orderId}`, {
        method: "POST"
                });

    if (!response.ok) throw new Error("Failed to create PayPal order");
    const data = await response.json();

    if (data.approvalUrl) {
        //    window.location.href = data.approvalUrl; // Redirect to PayPal
        window.open(data.approvalUrl, "_blank");

                } else {
        alert("❌ PayPal approval URL not received.");
                }
            } catch (error) {
        console.error("PayPal Error:", error);
    alert("❌ Something went wrong while processing PayPal payment.");
            }
        }

    document.addEventListener("DOMContentLoaded", loadOrders);








const response = await fetch("https://localhost:7017/api/Order/user", {
    method: "GET",
    headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" }
});

if (!response.ok) throw new Error("Failed to fetch orders");
const orders = await response.json();
const ordersList = document.getElementById("orders-list");
ordersList.innerHTML = "";

if (orders.length === 0) {
    ordersList.innerHTML = "<p style='text-align:center; color:gray;'>No orders found.</p>";
    return;
}




orders.forEach(order => {
    const orderCard = document.createElement("div");
    orderCard.classList.add("order-card");

    orderCard.innerHTML = `
                                                        <div class="order-header">
                                                          <span>Order ID: ${order.id}</span>
                                                          <span class="status ${order.status}">${order.status}</span>
                                                        </div>
                                                        <div class="order-items">
                                                          <div class="order-date"><strong>Date:</strong> ${new Date(order.orderDate).toLocaleDateString()}</div>
                                                          ${order.items.map(item => `
                                                            <div class="order-item">
                                                              <div class="item-info">${item.productName} (x${item.quantity})</div>
                                                              <span>$${(item.unitPrice * item.quantity).toFixed(2)}</span>
                                                            </div>
                                                          `).join("")}
                                                        </div>


                                                       <div class="order-footer">
                                                        <div class="order-total">💰 Total: $${order.totalAmount.toFixed(2)}</div>
                                                        ${order.status === "Pending" ? `<button class="cancel-btn" onclick="cancelOrder(${order.id})">Cancel Order</button>` : ""}
                                                       </div>
                                                      `;
    ordersList.appendChild(orderCard);
});
            } catch (error) {
    console.error("Error:", error);
    document.getElementById("orders-list").innerHTML =
        "<p style='color:red; text-align:center;'>❌ Failed to load orders.</p>";
}
        }


async function cancelOrder(orderId) {
    if (!confirm("Are you sure you want to cancel this order?")) return;
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`https://localhost:7017/api/Order/${orderId}/cancel`, {
            method: "PUT",
            headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" }
        });

        if (!response.ok) {
            const err = await response.json();
            throw new Error(err.message || "Failed to cancel order");
        }

        alert("✅ Order cancelled successfully!");
        loadOrders();
    } catch (error) {
        console.error("Cancel Error:", error);
        alert("❌ " + error.message);
    }
}

loadOrders();
    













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
    
