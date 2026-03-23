/**
 * HỆ THỐNG ĐIỀU HƯỚNG & ĐỒNG BỘ KHO NHC
 */

// 1. Chuyển trang có hiệu ứng và KIỂM TRA KHO SÁCH
function goToPage(page) {
    // Trước khi đi, kiểm tra xem có sách trong máy chưa
    const storageKeys = ['allBooksData', 'books', 'libraryBooks', 'danhSachSach'];
    let dataFound = false;
    for (let key of storageKeys) {
        if (localStorage.getItem(key)) {
            dataFound = true;
            break;
        }
    }

    if (page === 'muontra.html' && !dataFound) {
        console.warn("⚠️ Cảnh báo: Kho sách đang trống, trang mượn trả sẽ không tìm thấy gì!");
    }

    // Hiệu ứng chuyển cảnh chuyên nghiệp
    document.body.style.opacity = '0';
    document.body.style.transform = 'scale(0.98)';
    document.body.style.transition = 'all 0.3s ease-in-out';
    
    setTimeout(() => {
        window.location.href = page;
    }, 300);
}

// 2. Hiển thị thông tin người dùng
function showUser() {
    const name = localStorage.getItem("name");
    const userBox = document.getElementById("userBox");
    const loginBtn = document.querySelector(".login-btn-nav");
    
    if (name) {
        if (userBox) {
            userBox.innerHTML = `
                <div class="user-info-display" style="color: white; margin-right: 15px;">
                    <i class="fa-solid fa-circle-user"></i> Xin chào, <strong>${name}</strong>
                    <button onclick="logout()" class="logout-mini-btn" style="background:none; border:none; color:#ff4d4d; cursor:pointer; margin-left:10px;">
                        <i class="fa-solid fa-right-from-bracket"></i>
                    </button>
                </div>`;
            userBox.style.display = "block";
        }
        if (loginBtn) loginBtn.style.display = "none";
    }
}

// 3. Khởi tạo sự kiện khi load trang
document.addEventListener("DOMContentLoaded", () => {
    document.body.style.opacity = '1';
    showUser();

    // Xử lý click cho các thẻ Menu
    const cards = document.querySelectorAll('.menu-card');
    cards.forEach((card) => {
        card.addEventListener('click', function(e) {
            // Ngăn chặn sự kiện bị lặp lại
            e.preventDefault();
            
            const h3 = this.querySelector('h3');
            if (!h3) return;
            const title = h3.innerText;
            
            if (title.includes("Quản lý sách")) {
                goToPage('quanli.html');
            } else if (title.includes("Mượn / Trả")) {
                goToPage('muontra.html'); 
            } else if (title.includes("Người dùng")) {
                const user = localStorage.getItem("username");
                if (!user) {
                    if (confirm("Bạn cần đăng nhập để xem hồ sơ. Đi tới trang đăng nhập?")) {
                        goToPage("login.html");
                    }
                } else {
                    goToPage('nguoidung.html');
                }
            }
        });
    });
});

// 4. Đăng xuất
function logout() {
    if(confirm("Bạn có muốn đăng xuất?")) {
        localStorage.clear(); // Xóa sạch để đồng bộ lại từ đầu
        window.location.reload();
    }
}