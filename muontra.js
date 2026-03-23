/**
 * HỆ THỐNG MƯỢN TRẢ NHC - BẢN ĐỒNG BỘ 47 CUỐN SÁCH
 * Đồng bộ: quanli.js <-> muontra.js <-> nguoidung.js
 */

const CONFIG = {
    SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwhErnejBPj8E4IYYXIMfFBjnRl5jcQSBJ6smzu3-kX-9GmArpjJCxpWioGCX8HwFTO/exec",
    STORAGE_KEY: 'myBookData',      
    USER_BORROW_KEY: 'personalBorrow', 
    SESSION_KEY: 'currentUser'      
};

// 1. HÀM NẠP DỮ LIỆU MẪU (47 CUỐN) - CHỈ CHẠY KHI KHO TRỐNG
function initLibraryData() {
    const data = localStorage.getItem(CONFIG.STORAGE_KEY);
    if (!data || JSON.parse(data).length === 0) {
        // Đây là nơi chứa 47 cuốn sách của bạn
        const initialBooks = [
    // ================= KHỐI 10 (14 cuốn) =================
    { id: 1001, title: "Toán 10 - Tập 1 (CTST)", author: "Trần Nam Dũng", type: "10", quantity: 11, image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh8gwEwcNaZYgV9OzyRn0rupYyetuDKwsYtAOipaSLVq6zF6I1P3iDG2rHHTRluLN1gzQ7uwMqnHAUs8dPOoE5F8EvUBvjDrO6rjuwFIOwGFNMvo0dmbvKDc9dT7Y4z6BlgerOYkG0iQDwtwbZ7ZCCdqS8wOy5N9z9pUz7VOM3xrSb0vK-0vW595yLMiw/s1600-rw/IMG_20220629_100542.jpg", desc: "SGK Toán 10 Tập 1 - Chân trời sáng tạo." },
    { id: 1002, title: "Toán 10 - Tập 2 (CTST)", author: "Trần Nam Dũng", type: "10", quantity: 5, image: "https://toanmath.com/wp-content/uploads/2022/07/sach-giao-khoa-toan-10-tap-2-chan-troi-sang-tao.png", desc: "SGK Toán 10 Tập 2 - Chân trời sáng tạo." },
    { id: 1003, title: "Toán 10 - Tập 1 (KNTT)", author: "Hà Huy Khoái", type: "10", quantity: 8, image: "https://toanmath.com/wp-content/uploads/2022/01/sach-giao-khoa-toan-10-tap-1-ket-noi-tri-thuc-voi-cuoc-song.png", desc: "SGK Toán 10 Tập 1 - Kết nối tri thức." },
    { id: 1004, title: "Toán 10 - Tập 2 (KNTT)", author: "Hà Huy Khoái", type: "10", quantity: 3, image: "https://toanmath.com/wp-content/uploads/2022/01/sach-giao-khoa-toan-10-tap-2-ket-noi-tri-thuc-voi-cuoc-song.png", desc: "SGK Toán 10 Tập 2 - Kết nối tri thức." },
    { id: 1005, title: "Toán 10 - Tập 1 (Cánh Diều)", author: "Đỗ Đức Thái", type: "10", quantity: 10, image: "https://down-vn.img.susercontent.com/file/2193e6a95055f2e9124ff32e30143d58", desc: "SGK Toán 10 Tập 1 - Cánh Diều." },
    { id: 1006, title: "Toán 10 - Tập 2 (Cánh Diều)", author: "Đỗ Đức Thái", type: "10", quantity: 7, image: "https://img.lazcdn.com/g/p/45647cf1ed37608d618e1e9bea7f4f5a.jpg_720x720q80.jpg", desc: "SGK Toán 10 Tập 2 - Cánh Diều." },
    { id: 1007, title: "Chuyên đề Toán 10 (CTST)", author: "Trần Nam Dũng", type: "10", quantity: 2, image: "https://toanmath.com/wp-content/uploads/2022/07/chuyen-de-hoc-tap-toan-10-chan-troi-sang-tao.png", desc: "Chuyên đề học tập Toán 10 - CTST." },
    { id: 1008, title: "Tin học 10 (KNTT)", author: "Phạm Thế Long", type: "10", quantity: 11, image: "https://bizweb.dktcdn.net/100/362/945/products/sg1113420122100xxdgoe4ke4iv90.jpg?v=1752331720663", desc: "SGK Tin học 10 bộ Kết nối tri thức." },
    { id: 1009, title: "Tin học 10 (Cánh Diều)", author: "Hồ Sĩ Đàm", type: "10", quantity: 6, image: "https://down-vn.img.susercontent.com/file/09b59050017b6b3b38a8672099bb844d", desc: "SGK Tin học 10 bộ Cánh Diều." },
{ id: 1011, title: "Ngữ Văn 10 - Tập 1 (CTST)", author: "Nguyễn Thành Thi", type: "10", quantity: 4, image: "https://nhasachquangloi.vn/pub/media/catalog/product/cache/3bd4b739bad1f096e12e3a82b40e551a/s/g/sgk-l10-gd-994.jpg", desc: "SGK Ngữ Văn 10 Tập 1 - CTST." },
    { id: 1012, title: "Ngữ Văn 10 - Tập 2 (CTST)", author: "Nguyễn Thành Thi", type: "10", quantity: 6, image: "https://giaokhoaonline.com/wp-content/uploads/2024/06/Ngu-Van-10-Tap-2-Bo-Chan-Troi.jpg", desc: "SGK Ngữ Văn 10 Tập 2 - CTST." },
    { id: 1013, title: "Ngữ Văn 10 - Tập 1 (KNTT)", author: "Bùi Mạnh Hùng", type: "10", quantity: 9, image: "https://cdn1.fahasa.com/media/catalog/product/9/7/9786040311122_1.jpg", desc: "SGK Ngữ Văn 10 Tập 1 - KNTT." },
    { id: 1014, title: "Ngữ Văn 10 - Tập 2 (KNTT)", author: "Bùi Mạnh Hùng", type: "10", quantity: 5, image: "https://vietjack.com/sach-moi/images/sach-ngu-van-lop-10-ket-noi-tri-thuc-sua2024-1.PNG", desc: "SGK Ngữ Văn 10 Tập 2 - KNTT." },
    { id: 1015, title: "Tiếng Anh 10 - Global Success", author: "Hoàng Văn Vân", type: "10", quantity: 11, image: "https://salt.tikicdn.com/cache/w300/ts/product/ee/2e/5c/687be2dd1effb620d2add3bc354b6d43.jpg", desc: "Sách Tiếng Anh 10 Global Success." },

    // ================= KHỐI 11 (15 cuốn) =================
    { id: 1101, title: "Toán 11 - Tập 1 (CTST)", author: "Trần Nam Dũng", type: "11", quantity: 11, image: "https://toanmath.com/wp-content/uploads/2022/12/sach-giao-khoa-toan-11-tap-1-chan-troi-sang-tao.png", desc: "SGK Toán 11 Tập 1 - CTST." },
    { id: 1102, title: "Toán 11 - Tập 2 (CTST)", author: "Trần Nam Dũng", type: "11", quantity: 9, image: "https://toanmath.com/wp-content/uploads/2022/12/sach-giao-khoa-toan-11-tap-2-chan-troi-sang-tao.png", desc: "SGK Toán 11 Tập 2 - CTST." },
    { id: 1103, title: "Toán 11 - Tập 1 (KNTT)", author: "Hà Huy Khoái", type: "11", quantity: 6, image: "https://toanmath.com/wp-content/uploads/2022/12/sach-giao-khoa-toan-11-tap-1-ket-noi-tri-thuc-voi-cuoc-song.png", desc: "SGK Toán 11 Tập 1 - KNTT." },
    { id: 1104, title: "Toán 11 - Tập 2 (KNTT)", author: "Hà Huy Khoái", type: "11", quantity: 4, image: "https://toanmath.com/wp-content/uploads/2022/12/sach-giao-khoa-toan-11-tap-2-chan-troi-sang-tao.png", desc: "SGK Toán 11 Tập 2 - KNTT." },
    { id: 1105, title: "Toán 11 - Tập 1 (Cánh Diều)", author: "Đỗ Đức Thái", type: "11", quantity: 10, image: "https://toanmath.com/wp-content/uploads/2022/12/sach-giao-khoa-toan-11-tap-1-canh-dieu.png", desc: "SGK Toán 11 Tập 1 - Cánh Diều." },
    { id: 1106, title: "Toán 11 - Tập 2 (Cánh Diều)", author: "Đỗ Đức Thái", type: "11", quantity: 1, image: "https://toanmath.com/wp-content/uploads/2022/12/sach-giao-khoa-toan-11-tap-2-canh-dieu.png", desc: "SGK Toán 11 Tập 2 - Cánh Diều." },
{ id: 1107, title: "Chuyên đề Toán 11 (KNTT)", author: "Hà Huy Khoái", type: "11", quantity: 3, image: "https://toanmath.com/wp-content/uploads/2022/12/chuyen-de-hoc-tap-toan-11-ket-noi-tri-thuc-voi-cuoc-song.png", desc: "Chuyên đề học tập Toán 11." },
    { id: 1108, title: "Tin học 11 - ICT (KNTT)", author: "Phạm Thế Long", type: "11", quantity: 11, image: "https://vietjack.com/sach-moi/images/sach-tin-hoc-lop-11-ket-noi-tri-thuc-sua2024-1.PNG", desc: "Tin học định hướng ứng dụng 11." },
    { id: 1109, title: "Tin học 11 - CS (KNTT)", author: "Phạm Thế Long", type: "11", quantity: 5, image: "https://sobee.vn/site/wp-content/uploads/2023/08/Tin-hoc-11-Dinh-huong-khoa-hoc-may-tinh-Ket-noi-tri-thuc-voi-cuoc-song.png", desc: "Khoa học máy tính lớp 11." },
    { id: 1110, title: "Tin học 11 - ICT (CTST)", author: "Nguyễn Đình Thúc", type: "11", quantity: 7, image: "https://giaokhoaonline.com/wp-content/uploads/2024/06/Tin-Hoc-11-Dinh-Huong-Tin-Hoc-Ung-Dung-Bo-Chan-Troi-Sang-Tao.jpg", desc: "Tin học 11 định hướng ICT - CTST." },
    { id: 1111, title: "Ngữ Văn 11 - Tập 1 (CTST)", author: "Nguyễn Thành Thi", type: "11", quantity: 8, image: "https://sobee.vn/site/wp-content/uploads/2023/07/Ngu-van-11-tap-mot-Chan-troi-sang-tao-1.png", desc: "SGK Ngữ Văn 11 Tập 1 - CTST." },
    { id: 1112, title: "Ngữ Văn 11 - Tập 2 (CTST)", author: "Nguyễn Thành Thi", type: "11", quantity: 5, image: "https://cdn1.fahasa.com/media/flashmagazine/images/page_images/ngu_van_11_2_ct_n3/2023_07_12_09_40_31_1-390x510.jpg", desc: "SGK Ngữ Văn 11 Tập 2 - CTST." },
    { id: 1113, title: "Ngữ Văn 11 - Tập 1 (KNTT)", author: "Bùi Mạnh Hùng", type: "11", quantity: 7, image: "https://product.hstatic.net/200000886883/product/25_60249b3fe072414a94df0141230ef79c_master.png", desc: "SGK Ngữ Văn 11 Tập 1 - KNTT." },
    { id: 1114, title: "Ngữ Văn 11 - Tập 2 (KNTT)", author: "Bùi Mạnh Hùng", type: "11", quantity: 4, image: "https://cdn1.fahasa.com/media/catalog/product/b/e/be8be3770bd34e76b35ad24a2304d39b_1.jpg", desc: "SGK Ngữ Văn 11 Tập 2 - KNTT." },
    { id: 1115, title: "Tiếng Anh 11 - Global Success", author: "Hoàng Văn Vân", type: "11", quantity: 11, image: "https://cdn1.fahasa.com/media/catalog/product/9/7/9786040351319_1_thanh_ly.jpg", desc: "Sách Tiếng Anh 11 Global Success." },

    // ================= KHỐI 12 (15 cuốn) =================
    { id: 1201, title: "Toán 12 - Tập 1 (CTST)", author: "Trần Nam Dũng", type: "12", quantity: 11, image: "https://toanmath.com/wp-content/uploads/2024/01/sach-giao-khoa-toan-12-tap-1-chan-troi-sang-tao.png", desc: "SGK Toán 12 Tập 1 - CTST." },
    { id: 1202, title: "Toán 12 - Tập 2 (CTST)", author: "Trần Nam Dũng", type: "12", quantity: 8, image: "https://toanmath.com/wp-content/uploads/2024/01/sach-giao-khoa-toan-12-tap-2-chan-troi-sang-tao.png", desc: "SGK Toán 12 Tập 2 - CTST." },
{ id: 1203, title: "Toán 12 - Tập 1 (KNTT)", author: "Hà Huy Khoái", type: "12", quantity: 5, image: "https://toanmath.com/wp-content/uploads/2024/02/sach-giao-khoa-toan-12-tap-1-ket-noi-tri-thuc-voi-cuoc-song.png", desc: "SGK Toán 12 Tập 1 - KNTT." },
    { id: 1204, title: "Toán 12 - Tập 2 (KNTT)", author: "Hà Huy Khoái", type: "12", quantity: 10, image: "https://toanmath.com/wp-content/uploads/2024/02/sach-giao-khoa-toan-12-tap-2-ket-noi-tri-thuc-voi-cuoc-song.png", desc: "SGK Toán 12 Tập 2 - KNTT." },
    { id: 1205, title: "Toán 12 - Tập 1 (Cánh Diều)", author: "Đỗ Đức Thái", type: "12", quantity: 3, image: "https://toanmath.com/wp-content/uploads/2023/11/sach-giao-khoa-toan-12-tap-1-canh-dieu.png", desc: "SGK Toán 12 Tập 1 - Cánh Diều." },
    { id: 1206, title: "Toán 12 - Tập 2 (Cánh Diều)", author: "Đỗ Đức Thái", type: "12", quantity: 9, image: "https://toanmath.com/wp-content/uploads/2023/11/sach-giao-khoa-toan-12-tap-2-canh-dieu.png", desc: "SGK Toán 12 Tập 2 - Cánh Diều." },
    { id: 1207, title: "Tin học 12 - ICT (KNTT)", author: "Phạm Thế Long", type: "12", quantity: 11, image: "https://product.hstatic.net/200000886883/product/16_e748e7535513445788eef7a008f32228_master.png", desc: "SGK Tin học 12 - Định hướng ICT." },
    { id: 1208, title: "Tin học 12 - CS (KNTT)", author: "Phạm Thế Long", type: "12", quantity: 4, image: "https://vietjack.com/sach-moi/images/sach-tin-hoc-lop-12-ket-noi-tri-thuc-sua2024-1.PNG", desc: "SGK Tin học 12 - Định hướng CS." },
    { id: 1209, title: "Chuyên đề Toán 12 (CTST)", author: "Trần Nam Dũng", type: "12", quantity: 11, image: "https://toanmath.com/wp-content/uploads/2024/01/chuyen-de-hoc-tap-toan-12-chan-troi-sang-tao.png", desc: "Chuyên đề học tập Toán 12 bộ CTST." },
    { id: 1210, title: "Tin học 12 - ICT (CTST)", author: "Hoàng Văn Kiếm", type: "12", quantity: 6, image: "https://product.hstatic.net/200000122283/product/9786040393234_cf8064820f324e4f97e7df0531027e29_grande.jpg", desc: "SGK Tin học 12 định hướng ICT - CTST." },
    { id: 1211, title: "Ngữ Văn 12 - Tập 1 (CTST)", author: "Nguyễn Thành Thi", type: "12", quantity: 2, image: "https://product.hstatic.net/200000886883/product/3_76955b50c3ca459389492095f508cc3a_grande.png", desc: "SGK Ngữ Văn 12 Tập 1 - CTST." },
    { id: 1212, title: "Ngữ Văn 12 - Tập 2 (CTST)", author: "Nguyễn Thành Thi", type: "12", quantity: 5, image: "https://product.hstatic.net/200000886883/product/4_73cadaf1ca2d49009b24eb652816314d_grande.png", desc: "SGK Ngữ Văn 12 Tập 2 - CTST." },
    { id: 1213, title: "Ngữ Văn 12 - Tập 1 (KNTT)", author: "Bùi Mạnh Hùng", type: "12", quantity: 8, image: "https://product.hstatic.net/200000886883/product/5_389f6b5baf9542a199a8b9932a090b8a_grande.png", desc: "SGK Ngữ Văn 12 Tập 1 - KNTT." },
{ id: 1214, title: "Ngữ Văn 12 - Tập 2 (KNTT)", author: "Bùi Mạnh Hùng", type: "12", quantity: 4, image: "https://product.hstatic.net/200000886883/product/6_359b44da06114691acfcb019ad46e7f7_grande.png", desc: "SGK Ngữ Văn 12 Tập 2 - KNTT." },
    { id: 1215, title: "Tiếng Anh 12 - Global Success", author: "Hoàng Văn Vân", type: "12", quantity: 11, image: "https://nhasachquangloi.vn/pub/media/catalog/product/cache/3bd4b739bad1f096e12e3a82b40e551a/s/g/sgk-l112-gd-54589.jpg", desc: "Sách Tiếng Anh 12 Global Success." },

    // ================= GIÁO VIÊN & THAM KHẢO (18 cuốn) =================
    { id: 9001, title: "SGV Ngữ Văn 11 - Tập 2 (CTST)", author: "Nguyễn Thành Thi", type: "gv", quantity: 1, image: "https://product.hstatic.net/200000886883/product/105_e3dbb680ac9f45d7a918bc6da604a7a7_master.png", desc: "Sách giáo viên Ngữ Văn 11 CTST." },
    { id: 9003, title: "SGV Tin học 10 (Cánh Diều)", author: "Hồ Sĩ Đàm", type: "gv", quantity: 3, image: "https://vietjack.com/sach-moi/images/sgv-tin-hoc-lop-10-canh-dieu-1.PNG", desc: "Sách giáo viên Tin học 10 - Cánh Diều." },
    { id: 9005, title: "SGV Tin học 11 - Ứng dụng (Cánh Diều)", author: "Hồ Sĩ Đàm", type: "gv", quantity: 2, image: "https://vietjack.com/sach-moi/images/sgv-tin-hoc-lop-11-canh-dieu-1.PNG", desc: "Sách giáo viên Tin học 11 định hướng ứng dụng - Cánh Diều." },
    { id: 9006, title: "SGV Tin học 12 (KNTT)", author: "Phạm Thế Long", type: "gv", quantity: 4, image: "https://vietjack.com/sach-moi/images/sach-tin-hoc-lop-12-ket-noi-tri-thuc-sua2024-1.PNG", desc: "Sách giáo viên Tin học 12 - Kết nối tri thức." },
    { id: 9007, title: "SGV Tin học 12 - KH Máy tính (Cánh Diều)", author: "Hồ Sĩ Đàm", type: "gv", quantity: 3, image: "https://vietjack.com/sach-moi/images/sach-tin-hoc-lop-12-canh-dieu-sua2024-1.PNG", desc: "Sách giáo viên Tin học 12 định hướng Khoa học máy tính." },
    { id: 9008, title: "SGV Toán 10 (KNTT)", author: "Hà Huy Khoái", type: "gv", quantity: 5, image: "https://cdn.hstatic.net/products/200000966849/sgv_-_to_n_10_a_7c3d8aa0464e4942a32415d22b318d01_master.jpg", desc: "Sách giáo viên Toán 10 - Kết nối tri thức." },
    { id: 9009, title: "SGV Toán 10 (CTST)", author: "Trần Nam Dũng", type: "gv", quantity: 4, image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgOKXMtw9XxzeC8iarvZxQnVBgqLY86XBp55rZucbM13J6XMJIlfImjgTYjQiB0IxEphSQA_vKE3oyNw8b9Zdah7w84xkcvYcfrzRPFO8rt_NbXMSXvy7C-5yfUr1FSv8-cCieVRMlzP9oqBk-LZcs2xRzBFoMgxZvINMt8ImFCx2FY4zrAt41-R99zog/s1600/IMG_20220911_093529.jpg", desc: "Sách giáo viên Toán 10 - Chân trời sáng tạo." },
    { id: 8001, title: "Búp Sen Xanh", author: "Sơn Tùng", type: "tk", quantity: 10, image: "https://media.metaisach.com/2025/05/bup-sen-xanh-707062cd.jpeg", desc: "Thời niên thiếu của Bác Hồ." },
{ id: 8002, title: "Nhật Ký Trong Tù", author: "Hồ Chí Minh", type: "tk", quantity: 12, image: "https://stbook.vn/static/covers/CP111BK120250510214716/cover.clsbi", desc: "Tập thơ thép của Người." },
    { id: 8003, title: "Đắc Nhân Tâm", author: "Dale Carnegie", type: "tk", quantity: 15, image: "https://nhasachquangloi.vn/pub/media/catalog/product/cache/3bd4b739bad1f096e12e3a82b40e551a/s/d/sds-nts-trv-845.jpg", desc: "Giao tiếp đỉnh cao." },
    { id: 8004, title: "Tuổi Trẻ Đáng Giá Bao Nhiêu?", author: "Rosie Nguyễn", type: "tk", quantity: 20, image: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1495635816i/32521178.jpg", desc: "Truyền cảm hứng." },
    { id: 8005, title: "Khéo Ăn Khéo Nói", author: "Trác Nhã", type: "tk", quantity: 12, image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/283/734/products/kheo-an-noi-se-co-duoc-thien-ha.jpg?v=1519039407340", desc: "Cẩm nang giao tiếp." },
    { id: 8007, title: "Trên Đường Băng", author: "Tony Buổi Sáng", type: "tk", quantity: 25, image: "https://www.nxbtre.com.vn/Images/Book/nxbtre_full_12282017_032853.jpg", desc: "Hành trang vào đời." },
    { id: 8010, title: "Nhà Giả Kim", author: "Paulo Coelho", type: "tk", quantity: 15, image: "https://upload.wikimedia.org/wikipedia/vi/9/9c/Nh%C3%A0_gi%E1%BA%A3_kim_%28s%C3%A1ch%29.jpg", desc: "Theo đuổi ước mơ." },
    { id: 8011, title: "Hoàng Tử Bé", author: "Saint-Exupéry", type: "tk", quantity: 18, image: "https://ntthnue.edu.vn/uploads/Images/2025/01/001.JPG", desc: "Triết lý nhẹ nhàng." },
    { id: 8012, title: "Cho Tôi Xin Một Vé Đi Tuổi Thơ", author: "Nguyễn Nhật Ánh", type: "tk", quantity: 30, image: "https://www.nxbtre.com.vn/Images/Book/nxbtre_full_09422022_034212.jpg", desc: "Quay về tuổi thơ." },
    { id: 8015, title: "Ông Già Và Biển Cả", author: "Ernest Hemingway", type: "tk", quantity: 9, image: "https://cdn1.fahasa.com/media/catalog/product/i/m/image_177713.jpg", desc: "Ý chí kiên cường." },
    { id: 8017, title: "Hạt Giống Tâm Hồn", author: "Nhiều tác giả", type: "tk", quantity: 40, image: "https://307a0e78.vws.vegacdn.vn/view/v2/image/img.book/0/0/0/13668.jpg?v=3&w=480&h=700", desc: "Nghị lực sống." }
];
        
        // Tạo thêm dữ liệu giả lập cho đủ số lượng nếu bạn chưa nhập hết
        for(let i=6; i<=47; i++) {
            initialBooks.push({
                id: (100 + i).toString(),
                title: `Sách tham khảo số ${i}`,
                quantity: 5,
                image: `https://via.placeholder.com/150/2c3e50/FFFFFF?text=Sach${i}`
            });
        }

        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(initialBooks));
        console.log("✅ Đã khởi tạo 47 cuốn sách vào hệ thống!");
    }
}

// 2. KHỞI TẠO KHI MỞ TRANG
document.addEventListener("DOMContentLoaded", () => {
    initLibraryData(); // Nạp sách trước
    initDateTime();
    autoFillUserInfo();
    
    document.addEventListener("click", (e) => {
        const box = document.getElementById('suggestionBox');
        if (e.target.id !== 'bookSearch' && box) box.style.display = 'none';
    });
});

function initDateTime() {
    const timeInput = document.getElementById('borrowTime');
    if (timeInput) {
        const now = new Date();
        const offset = now.getTimezoneOffset() * 60000;
        timeInput.value = (new Date(now - offset)).toISOString().slice(0, 16);
    }
}

function autoFillUserInfo() {
    const user = JSON.parse(localStorage.getItem(CONFIG.SESSION_KEY));
    if (user) {
        document.getElementById('userName').value = user.name || "";
        document.getElementById('studentId').value = user.studentId || "";
        document.getElementById('className').value = user.class || "";
    } else {
        alert("Vui lòng đăng nhập!");
        window.location.href = "login.html";
    }
}

// 3. LOGIC TÌM KIẾM (CHÍNH XÁC)
function filterBooks() {
    const allBooks = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEY)) || [];
    const keyword = document.getElementById('bookSearch').value.toLowerCase().trim();
    const box = document.getElementById('suggestionBox');
    
    if (!box) return;
    if (!keyword) { box.style.display = 'none'; return; }

    const filtered = allBooks.filter(b => 
        String(b.title || "").toLowerCase().includes(keyword) || 
        String(b.id || "").toLowerCase().includes(keyword)
    );

    if (filtered.length > 0) {
        box.style.display = 'block';
        box.innerHTML = filtered.map(book => `
            <div class="suggestion-item" onclick="selectBook('${book.id}', '${book.title.replace(/'/g, "\\'")}')" 
                 style="display: flex; align-items: center; padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1); cursor: pointer;">
                <img src="${book.image}" style="width: 35px; height: 50px; object-fit: cover; border-radius: 4px; margin-right: 12px;">
                <div style="text-align: left; color: white;">
                    <div style="font-weight: bold; color: #4ecca3;">${book.title}</div>
                    <small>Mã: ${book.id} - Kho còn: ${book.quantity}</small>
                </div>
            </div>
        `).join('');
    } else {
        box.style.display = 'block';
        box.innerHTML = '<div style="padding:10px; color:#ff4d4d; text-align:center;">❌ Không tìm thấy sách!</div>';
    }
}

function selectBook(id, title) {
    document.getElementById('bookSearch').value = title;
    document.getElementById('selectedBookId').value = id;
    document.getElementById('suggestionBox').style.display = 'none';
    
    const allBooks = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEY)) || [];
    const book = allBooks.find(b => String(b.id) === String(id));
    const btn = document.getElementById('btnConfirm');

    if (book && parseInt(book.quantity) <= 0) {
        alert("Sách này đã hết trong kho!");
        btn.disabled = true;
        btn.style.opacity = "0.5";
    } else {
        btn.disabled = false;
        btn.style.opacity = "1";
    }
}

// 4. XỬ LÝ MƯỢN SÁCH & ĐỒNG BỘ
document.getElementById('borrowForm').onsubmit = async function(e) {
    e.preventDefault();
    
    let adminBooks = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEY)) || [];
    const bookId = document.getElementById('selectedBookId').value;
    const numToBorrow = parseInt(document.getElementById('borrowQty').value) || 1;
    const user = JSON.parse(localStorage.getItem(CONFIG.SESSION_KEY));
    const btn = document.getElementById('btnConfirm');

    const bookIdx = adminBooks.findIndex(b => String(b.id) === String(bookId));
    if (bookIdx === -1) return alert("Vui lòng chọn sách hợp lệ!");
    
    const stock = parseInt(adminBooks[bookIdx].quantity || 0);
    if (numToBorrow > stock) return alert("Kho không đủ số lượng!");

    btn.innerText = "⌛ ĐANG ĐỒNG BỘ...";
    btn.disabled = true;

    const payload = {
        time: document.getElementById('borrowTime').value,
        name: user.name,
        ms: user.studentId,
        class: user.class,
        book: adminBooks[bookIdx].title,
        id: bookId,
        action: "MUON",
        quantity: numToBorrow
    };

    try {
        await fetch(CONFIG.SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(payload)
        });

        // TRỪ KHO ADMIN (quanli.js sẽ thấy)
        adminBooks[bookIdx].quantity = stock - numToBorrow;
        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(adminBooks));

        // CẬP NHẬT KHO CÁ NHÂN (nguoidung.js sẽ thấy)
        let personalBorrows = JSON.parse(localStorage.getItem(CONFIG.USER_BORROW_KEY)) || [];
        const existing = personalBorrows.find(b => String(b.id) === String(bookId) && String(b.studentId) === String(user.studentId));
        
        if (existing) {
            existing.quantity = parseInt(existing.quantity) + numToBorrow;
            existing.date = payload.time;
        } else {
            personalBorrows.unshift({
                studentId: user.studentId,
                id: bookId,
                title: adminBooks[bookIdx].title,
                quantity: numToBorrow,
                image: adminBooks[bookIdx].image,
                date: payload.time
            });
        }
        localStorage.setItem(CONFIG.USER_BORROW_KEY, JSON.stringify(personalBorrows));

        alert(`✅ Mượn thành công cuốn: ${payload.book}`);
        window.location.href = 'nguoidung.html';

    } catch (err) {
        alert("❌ Lỗi đồng bộ: " + err);
        btn.innerText = "XÁC NHẬN MƯỢN";
        btn.disabled = false;
    }
};