// 1. Kiểm tra trạng thái khi load trang
window.onload = function () {
    let users = JSON.parse(localStorage.getItem("allUsers")) || [];
    // Nếu máy đã có dữ liệu người dùng, mặc định hiện Form Đăng nhập cho nhanh
    if (users.length > 0) {
        toggleForm(true); 
    }
};

// 2. Hàm chuyển đổi giữa Đăng ký và Đăng nhập
function toggleForm(isLogin) {
    const regArea = document.getElementById('regArea');
    const loginArea = document.getElementById('loginArea');
    const title = document.getElementById('title');
    const message = document.getElementById('message');

    if (isLogin) {
        title.innerText = "Đăng nhập";
        regArea.style.display = "none";
        loginArea.style.display = "block";
    } else {
        title.innerText = "Đăng ký tài khoản";
        regArea.style.display = "block";
        loginArea.style.display = "none";
    }
    message.innerText = ""; // Xóa thông báo cũ
}

// 3. HÀM ĐĂNG KÝ (Cập nhật 5 trường thông tin)
function register() {
    const name = document.getElementById("regName").value;
    const lop = document.getElementById("regClass").value;
    const ms = document.getElementById("regId").value;
    const email = document.getElementById("regEmail").value; // Dùng Gmail làm tài khoản
    const pass = document.getElementById("regPass").value;

    const msg = document.getElementById("message");

    // Kiểm tra nhập liệu
    if (!name || !lop || !ms || !email || !pass) {
        msg.style.color = "red";
        msg.innerText = "⚠️ Vui lòng nhập đầy đủ 5 thông tin!";
        return;
    }

    // Kiểm tra định dạng Gmail cơ bản
    if (!email.includes("@gmail.com")) {
        msg.style.color = "red";
        msg.innerText = "⚠️ Tài khoản phải là Gmail (@gmail.com)!";
        return;
    }

    // Lấy danh sách người dùng cũ hoặc tạo mới
    let users = JSON.parse(localStorage.getItem("allUsers")) || [];

    // Kiểm tra Gmail đã tồn tại chưa
    if (users.find(u => u.email === email)) {
        msg.style.color = "red";
        msg.innerText = "❌ Gmail này đã được đăng ký!";
        return;
    }

    // Lưu thông tin người dùng mới
    const newUser = {
        name: name,
        class: lop,
        studentId: ms,
        email: email,
        password: pass
    };

    users.push(newUser);
    localStorage.setItem("allUsers", JSON.stringify(users));

    msg.style.color = "#4ecca3";
    msg.innerText = "🎉 Đăng ký thành công!";
    
    // Tự động chuyển sang form đăng nhập sau 1.2s
    setTimeout(() => toggleForm(true), 1200);
}

// 4. HÀM ĐĂNG NHẬP (Bằng Gmail)
function login() {
    const emailInput = document.getElementById("loginEmail").value;
    const passInput = document.getElementById("loginPass").value;
    const msg = document.getElementById("message");

    // Lấy danh sách người dùng từ máy
    let users = JSON.parse(localStorage.getItem("allUsers")) || [];

    // Tìm người dùng khớp cả Email và Mật khẩu
    const foundUser = users.find(u => u.email === emailInput && u.password === passInput);

    if (foundUser) {
        // 👉 ĐỒNG BỘ: Lưu người dùng hiện tại vào Session
        localStorage.setItem("currentUser", JSON.stringify(foundUser));

        alert("✅ Chào mừng " + foundUser.name + " quay trở lại!");
        window.location.href = "nguoidung.html"; 
    } else {
        msg.style.color = "red";
        msg.innerText = "❌ Sai Gmail hoặc mật khẩu!";
    }
}