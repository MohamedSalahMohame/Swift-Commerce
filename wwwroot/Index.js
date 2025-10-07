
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
