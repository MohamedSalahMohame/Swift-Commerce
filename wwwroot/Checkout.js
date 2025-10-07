
        async function loadOrderSummary() {
            const token = localStorage.getItem("token");
            try {
                const res = await fetch("https://localhost:7017/api/Cart/user", {
                    headers: { "Authorization": `Bearer ${token}` }
                });

                if (!res.ok) {
                    document.getElementById("orderSummary").innerHTML =
                        "<p style='color:red;'>Failed to load order summary. Please login.</p>";
                    return;
                }

                const items = await res.json();
                let subtotal = 0;

                items.forEach(item => {
                    subtotal += item.price * item.quantity;
                });

                const shipping = 50;
                const taxes = subtotal * 0.1;
                const grandTotal = subtotal + shipping + taxes;

                document.getElementById("subtotal").innerText = subtotal.toFixed(2);
                document.getElementById("shipping").innerText = shipping;
                document.getElementById("taxes").innerText = taxes.toFixed(2);
                document.getElementById("grandTotal").innerText = grandTotal.toFixed(2);

            } catch (err) {
                console.error(err);
            }
        }



        async function placeOrder() {
            const fullname = document.getElementById("fullname").value;
            const address = document.getElementById("address").value;
            const phone = document.getElementById("phone").value;

            if (!fullname || !address || !phone) {
                alert("⚠️ Please fill all shipping details.");
                return;
            }

            const token = localStorage.getItem("token");
            if (!token) {
                alert("⚠️ Please login first to place an order.");
                return;
            }

            try {
                const response = await fetch("https://localhost:7017/api/Order/create-order", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        fullName: fullname,
                        address: address,
                        phone: phone
                    })
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    alert("❌ Failed to create order: " + errorText);
                    return;
                }

                const data = await response.json();
                alert(`✅ Order placed successfully!\nOrder ID: ${data.orderId}\nTotal Amount: ${data.totalAmount} EGP`);

                window.location.href = "index.html";

            } catch (error) {
                console.error(error);
                alert("❌ An error occurred while placing the order.");
            }
        }


        window.onload = loadOrderSummary;




 

 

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
