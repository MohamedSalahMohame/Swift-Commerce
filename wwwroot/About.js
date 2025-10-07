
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
 