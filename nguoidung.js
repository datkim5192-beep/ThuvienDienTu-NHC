/**
 * HỆ THỐNG NGƯỜI DÙNG NHC - BẢN TỐI ƯU ĐỒNG BỘ 3 CHIỀU
 * Kết nối: nguoidung.js <-> muontra.js <-> quanli.js
 */

const CONFIG = {
    SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwhErnejBPj8E4IYYXIMfFBjnRl5jcQSBJ6smzu3-kX-9GmArpjJCxpWioGCX8HwFTO/exec",
    ADMIN_DATA_KEY: 'myBookData',     // Kho Admin (Để cộng lại sách khi trả)
    USER_BORROW_KEY: 'personalBorrow', // Kho mượn cá nhân (Từ muontra.js)
    SESSION_KEY: 'currentUser'       // User đang đăng nhập
};

document.addEventListener('DOMContentLoaded', () => {
    checkLogin();
    loadUserData();
    renderUserBooks();
});

// 1. KIỂM TRA ĐĂNG NHẬP
function checkLogin() {
    if (!localStorage.getItem(CONFIG.SESSION_KEY)) {
        window.location.href = 'login.html'; 
    }
}

// 2. HIỂN THỊ THÔNG TIN NGƯỜI DÙNG
function loadUserData() {
    const user = JSON.parse(localStorage.getItem(CONFIG.SESSION_KEY));
    if (!user) return;

    // Khớp với các ID trong HTML của bạn
    const elements = {
        name: document.getElementById('displayUserName'),
        id: document.getElementById('displayStudentId'), // Đã thêm ID này vào HTML ở bước trước
        class: document.getElementById('displayClass')
    };

    if (elements.name) elements.name.innerText = user.name || "N/A";
    if (elements.id) elements.id.innerText = user.studentId || "---";
    if (elements.class) {
        elements.class.innerText = user.class ? "Lớp " + user.class : "Thành viên NHC";
    }
}

// 3. HIỂN THỊ DANH SÁCH SÁCH ĐANG GIỮ (ĐỒNG BỘ ẢNH TỪ MUONTRA.JS)
function renderUserBooks() {
    const user = JSON.parse(localStorage.getItem(CONFIG.SESSION_KEY));
    if (!user) return;

    const userId = user.studentId; // Đồng bộ dùng StudentId làm khóa chính
    const allBorrows = JSON.parse(localStorage.getItem(CONFIG.USER_BORROW_KEY)) || [];
    
    // LỌC: Lấy đúng sách của người này
    const myBooks = allBorrows.filter(b => String(b.studentId) === String(userId));
    
    const grid = document.getElementById('borrowedGrid');
    const countLabel = document.getElementById('borrowCount');

    if (countLabel) countLabel.innerText = myBooks.length;
    if (!grid) return;

    grid.innerHTML = '';

    if (myBooks.length === 0) {
        grid.innerHTML = `
            <div style="text-align:center; padding:30px; opacity:0.6; font-size:0.9rem; color:#fff; width: 100%;">
                <i class="fas fa-ghost" style="display:block; font-size:2.5rem; margin-bottom:15px;"></i>
                Bạn chưa mượn cuốn sách nào.
            </div>`;
        return;
    }
    
    myBooks.forEach((book) => {
        const item = document.createElement('div');
        item.className = 'book-item';
        // Style đồng bộ với giao diện Glassmorphism
        item.style = "background: rgba(255,255,255,0.1); padding: 12px; border-radius: 12px; margin-bottom: 12px; display: flex; align-items: center; border: 1px solid rgba(255,255,255,0.1); justify-content: space-between;";
        
        item.innerHTML = `
            <div style="display: flex; align-items: center; gap: 15px;">
                <img src="${book.image || 'https://via.placeholder.com/40x60'}" style="width: 45px; height: 60px; object-fit: cover; border-radius: 4px; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">
                <div>
                    <span style="display:block; font-weight:bold; color: #4ecca3; font-size: 0.95rem;">${book.title}</span>
                    <small style="color: rgba(255,255,255,0.6);">ID: ${book.id} | SL: ${book.quantity}</small><br>
                    <small style="color: #ffb86c; font-size: 0.75rem;"><i class="fas fa-calendar-alt"></i> ${book.date}</small>
                </div>
            </div>
            <button class="btn-return-small" 
                    style="background:#ff4d4d; color:white; border:none; padding:8px 12px; border-radius:8px; cursor:pointer; font-weight:bold; font-size: 0.8rem; transition: 0.3s;"
                    onclick="openReturnModal('${book.id}', '${book.title.replace(/'/g, "\\'")}', ${book.quantity})">
                <i class="fas fa-undo"></i> TRẢ
            </button>
        `;
        grid.appendChild(item);
    });
}

// 4. MODAL TRẢ SÁCH
function openReturnModal(id, title, qty) {
    const modal = document.getElementById('returnModal');
    if (modal) {
        document.getElementById('returnTitle').value = title;
        document.getElementById('returnId').value = id;
        // Lưu số lượng vào một input ẩn để xử lý
        const hiddenQty = document.getElementById('returnQty') || document.createElement('input');
        hiddenQty.type = 'hidden';
        hiddenQty.id = 'returnQty';
        hiddenQty.value = qty;
        if (!document.getElementById('returnQty')) modal.appendChild(hiddenQty);

        modal.style.display = 'flex';
    }
}

function closeModal() {
    const modal = document.getElementById('returnModal');
    if (modal) modal.style.display = 'none';
}

// 5. XỬ LÝ XÁC NHẬN TRẢ (ĐỒNG BỘ SHEET & KHO ADMIN)
const confirmBtn = document.getElementById('confirmReturn');
if (confirmBtn) {
    confirmBtn.onclick = async function() {
        const selectedBookId = document.getElementById('returnId').value;
        const qtyToReturn = parseInt(document.getElementById('returnQty').value) || 1;
        const user = JSON.parse(localStorage.getItem(CONFIG.SESSION_KEY));
        
        let adminBooks = JSON.parse(localStorage.getItem(CONFIG.ADMIN_DATA_KEY)) || [];
        let allBorrows = JSON.parse(localStorage.getItem(CONFIG.USER_BORROW_KEY)) || [];

        // Tìm vị trí sách trong kho cá nhân
        const borrowIdx = allBorrows.findIndex(b => String(b.id) === String(selectedBookId) && String(b.studentId) === String(user.studentId));
        if (borrowIdx === -1) return alert("Lỗi: Không tìm thấy dữ liệu mượn!");

        confirmBtn.innerText = "⏳ ĐANG XỬ LÝ...";
        confirmBtn.disabled = true;

        const payload = {
            time: new Date().toLocaleString('vi-VN'),
            name: user.name,
            ms: user.studentId,
            class: user.class,
            book: document.getElementById('returnTitle').value,
            id: selectedBookId,
            action: "TRA", // Gửi lệnh "TRA" lên Google Sheet
            quantity: qtyToReturn
        };

        try {
            // A. Gửi Google Sheets (Cột G sẽ ghi là TRA)
            await fetch(CONFIG.SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                body: JSON.stringify(payload)
            });

            // B. Cập nhật lại kho Admin (Cộng lại sách vào kho)
            const adminIdx = adminBooks.findIndex(b => String(b.id) === String(selectedBookId));
            if (adminIdx !== -1) {
                adminBooks[adminIdx].quantity = (parseInt(adminBooks[adminIdx].quantity) || 0) + qtyToReturn;
                localStorage.setItem(CONFIG.ADMIN_DATA_KEY, JSON.stringify(adminBooks));
            }

            // C. Xóa khỏi danh sách cá nhân
            allBorrows.splice(borrowIdx, 1);
            localStorage.setItem(CONFIG.USER_BORROW_KEY, JSON.stringify(allBorrows));

            alert(`✅ Trả sách thành công!\nSách đã được cộng lại vào kho thư viện.`);
            closeModal();
            renderUserBooks();

        } catch (err) {
            alert("❌ Lỗi kết nối: " + err);
        } finally {
            confirmBtn.innerText = "XÁC NHẬN TRẢ";
            confirmBtn.disabled = false;
        }
    };
}
// --- TỰ ĐỘNG THÊM NÚT VỀ TRANG CHỦ (CHÈN VÀO DÒNG 180) ---
document.addEventListener('DOMContentLoaded', () => {
    const homeBtn = document.createElement('a');
    homeBtn.href = "index.html"; // Đường dẫn về trang chủ của bạn
    homeBtn.innerHTML = '<i class="fas fa-home"></i>'; // Icon ngôi nhà FontAwesome
    homeBtn.style = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        background: #4ecca3;
        color: white;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
        box-shadow: 0 4px 15px rgba(0,0,0,0.4);
        z-index: 1000;
        transition: 0.3s;
        font-size: 1.5rem;
    `;
    
    // Hiệu ứng di chuột cho sinh động
    homeBtn.onmouseover = () => homeBtn.style.transform = "scale(1.1)";
    homeBtn.onmouseout = () => homeBtn.style.transform = "scale(1)";
    
    document.body.appendChild(homeBtn);
});
function logout() {
    if (confirm("Bạn có chắc chắn muốn đăng xuất?")) {
        localStorage.removeItem(CONFIG.SESSION_KEY); 
        window.location.href = 'login.html';
    }
}