// 1. CẤU HÌNH & DỮ LIỆU GỐC (Đủ 47 cuốn)
const ADMIN_PASS = "14122008"; 
let isEditing = null;
const STORAGE_KEY = 'myBookData'; 

const allBooksData = [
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

// --- HÀM XỬ LÝ ẢNH THÔNG MINH ---
function getSafeImageUrl(url) {
    if (!url || url.trim() === "") return "https://via.placeholder.com/200x300?text=No+Image";
    if (url.includes('weserv.nl')) return url;
    let cleanUrl = url.replace(/\/s\d+(-rw)?\//, '/s400/');
    return `https://images.weserv.nl/?url=${encodeURIComponent(cleanUrl)}&default=https://via.placeholder.com/200x300?text=Anh+Loi&v=2`;
}

// 2. KHỞI TẠO DỮ LIỆU (Giữ 47 cuốn gốc + Cập nhật số lượng từ máy người dùng)
let books = [];
const localData = localStorage.getItem(STORAGE_KEY);

function initData() {
    if (!localData) {
        // Lần đầu chạy: Dùng 47 cuốn gốc
books = allBooksData.map(b => ({ ...b, image: getSafeImageUrl(b.image) }));
    } else {
        const savedBooks = JSON.parse(localData);
        // Hợp nhất: Ưu tiên danh sách allBooksData để đảm bảo đủ 47 cuốn, 
        // nhưng lấy quantity/image đã sửa từ savedBooks nếu có trùng ID
        books = allBooksData.map(sourceBook => {
            const found = savedBooks.find(sb => sb.id === sourceBook.id);
            return found ? { ...sourceBook, ...found } : sourceBook;
        });

        // Thêm cả những cuốn sách "tự tạo thêm" không nằm trong 47 cuốn gốc
        savedBooks.forEach(sb => {
            if (!allBooksData.some(ab => ab.id === sb.id)) {
                books.push(sb);
            }
        });
    }
    // Chuẩn hóa ảnh và lưu lại
    books = books.map(b => ({ ...b, image: getSafeImageUrl(b.image) }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

initData();

// 3. HÀM HIỂN THỊ DANH SÁCH
function renderBooks(filterType = 'all', keyword = '') {
    const grid = document.getElementById('bookGrid');
    if (!grid) return;
    grid.innerHTML = ''; 

    const filtered = books.filter(b => {
        const matchesType = (filterType === 'all' || b.type === filterType);
        const matchesSearch = b.title.toLowerCase().includes(keyword.toLowerCase()) || 
                             b.author.toLowerCase().includes(keyword.toLowerCase());
        return matchesType && matchesSearch;
    });

    filtered.forEach(book => {
        const card = document.createElement('div');
        card.className = `book-card type-${book.type}`;
        card.innerHTML = `
            <div onclick="showDetails(${book.id})" style="cursor:zoom-in; position: relative;">
                <img src="${book.image}" onerror="this.src='https://via.placeholder.com/200x300?text=Anh+Loi'" style="width: 100%; height: 210px; object-fit: cover; border-radius: 8px 8px 0 0;">
                <div class="quantity-badge" style="position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.7); color: white; padding: 3px 10px; border-radius: 15px; font-size: 0.8em; font-weight: bold;">
                    Còn: ${book.quantity || 0}
                </div>
                <div class="book-info" style="padding: 12px;">
                    <h3 style="margin: 0 0 5px 0; font-size: 1.05em; height: 2.6em; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${book.title}</h3>
                    <p style="margin: 0; color: #666; font-size: 0.85em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">TG: ${book.author}</p>
                    <div style="margin-top: 8px; font-size: 0.8em; color: #aaa;">Mã: ${book.id}</div>
                </div>
            </div>
            <div class="actions" style="padding: 8px 12px 12px; display: flex; gap: 5px;">
<button class="btn-edit" onclick="editBook(${book.id})" style="flex:1"><i class="fa-solid fa-pen"></i> Sửa</button>
                <button class="btn-delete" onclick="deleteBook(${book.id})" style="width: 40px"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// =========================================================
// 4. HIỂN THỊ CHI TIẾT MODAL (Đã cập nhật khớp ID HTML)
// =========================================================
function showDetails(id) {
    const b = books.find(x => x.id === id);
    if (!b) return;

    const modal = document.getElementById("bookDetailModal");
    
    // Đổ dữ liệu vào đúng các ID trong file HTML của bạn
    if(document.getElementById("modalTitle")) document.getElementById("modalTitle").innerText = b.title;
    if(document.getElementById("modalAuthor")) document.getElementById("modalAuthor").innerText = b.author;
    if(document.getElementById("modalType")) document.getElementById("modalType").innerText = b.type; // Khớp ID modalType
    if(document.getElementById("modalImg")) document.getElementById("modalImg").src = b.image;
    if(document.getElementById("modalDesc")) document.getElementById("modalDesc").innerText = b.desc || "Sách này hiện chưa có mô tả chi tiết.";
    
    if(modal) {
        modal.style.display = "flex"; // Dùng flex để căn giữa nếu CSS có hỗ trợ
        document.body.style.overflow = "hidden"; // Chặn cuộn trang khi xem chi tiết
    }
}

// =========================================================
// 5. CÁC HÀM QUẢN TRỊ (Giữ nguyên logic cũ của bạn)
// =========================================================
function saveToLocalStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

// --- 1. THAY THẾ HÀM CHECKADMIN (Dòng 183 - 187) ---
function checkAdmin(callback) {
    const modal = document.getElementById('adminModal');
    const input = document.getElementById('adminPassInput');
    const confirmBtn = document.getElementById('confirmAdminBtn');
    const cancelBtn = document.getElementById('cancelAdminBtn');

    if (!modal) {
        const pass = prompt("Nhập mật khẩu quản lý:");
        if (pass === ADMIN_PASS) callback();
        return;
    }

    modal.style.display = "flex";
    input.value = ""; 
    input.focus();

    confirmBtn.onclick = function() {
        if (input.value === ADMIN_PASS) {
            modal.style.display = "none";
            callback(); 
        } else {
            alert("Mật khẩu không chính xác!");
            input.value = "";
            input.focus();
        }
    };

    cancelBtn.onclick = function() { modal.style.display = "none"; };
    input.onkeydown = (e) => { if (e.key === "Enter") confirmBtn.click(); };
}

// --- 2. PHẦN ADD BUTTON (Dòng 189 - 201) ---
const addBtn = document.getElementById('addBtn');
if(addBtn) {
    addBtn.onclick = function() {
        const title = document.getElementById('titleInput').value.trim();
        const author = document.getElementById('authorInput').value.trim();
        const type = document.getElementById('typeInput').value.trim();
        const image = document.getElementById('imageInput').value.trim();
        const desc = document.getElementById('descInput')?.value.trim();
        const quantity = parseInt(document.getElementById('quantityInput')?.value) || 0;

        if (!title || !author) return alert("Vui lòng nhập Tên sách và Tác giả!");

        // Gọi hàm checkAdmin mới để mở Modal nhập pass ẩn
        checkAdmin(() => {
            const finalImg = getSafeImageUrl(image);
            if (isEditing !== null) {
                const idx = books.findIndex(b => b.id === isEditing);
if(idx !== -1) books[idx] = { ...books[idx], title, author, type, image: finalImg, quantity, desc };
                isEditing = null;
                addBtn.innerText = "Lưu sách vào hệ thống";
            } else {
                books.unshift({ id: Date.now(), title, author, type, image: finalImg, quantity, desc });
            }
            saveToLocalStorage();
            renderBooks();
            // Xóa form sau khi lưu
            ['titleInput', 'authorInput', 'typeInput', 'imageInput', 'descInput'].forEach(id => {
                if(document.getElementById(id)) document.getElementById(id).value = '';
            });
        });
    };
}

function editBook(id) {
    const b = books.find(x => x.id === id);
    if (!b) return;
    document.getElementById('titleInput').value = b.title;
    document.getElementById('authorInput').value = b.author;
    document.getElementById('typeInput').value = b.type;
    document.getElementById('imageInput').value = b.image;
    if(document.getElementById('descInput')) document.getElementById('descInput').value = b.desc || "";
    isEditing = id;
    if(addBtn) addBtn.innerText = "XÁC NHẬN CẬP NHẬT";
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteBook(id) {
    checkAdmin(() => {
        if (confirm("Xóa cuốn sách này?")) {
            books = books.filter(b => b.id !== id);
            saveToLocalStorage();
            renderBooks();
        }
    });
}

// =========================================================
// 6. TÌM KIẾM, BỘ LỌC & ĐÓNG MODAL (SỬA LỖI TẠI ĐÂY)
// =========================================================

// Hàm đóng modal dùng chung
function closeBookModal() {
    const modal = document.getElementById("bookDetailModal");
    if(modal) {
        modal.style.display = "none";
        document.body.style.overflow = "auto"; // Mở lại cuộn trang
    }
}

// Gán sự kiện cho nút X (Dùng class .close-detail cho khớp HTML)
const closeBtn = document.querySelector('.close-detail');
if(closeBtn) {
    closeBtn.onclick = closeBookModal;
}

// Click ra ngoài vùng Modal để đóng
window.onclick = function(event) {
    const modal = document.getElementById("bookDetailModal");
    if (event.target == modal) {
        closeBookModal();
    }
};

// Xử lý tìm kiếm
if(document.getElementById('searchInput')) {
    document.getElementById('searchInput').oninput = (e) => {
        const activeFilter = document.querySelector('.btn-filter.active')?.getAttribute('data-type') || 'all';
        renderBooks(activeFilter, e.target.value);
    };
}

// Xử lý bộ lọc khối lớp
document.querySelectorAll('.btn-filter').forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll('.btn-filter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const keyword = document.getElementById('searchInput')?.value || '';
renderBooks(btn.getAttribute('data-type'), keyword);
    }
});
// =========================================================
// 7. XỬ LÝ RIÊNG CHO FORM MƯỢN TRẢ (ĐỒNG BỘ VỚI QUAN LI)
// =========================================================

/**
 * Hàm này dùng để tìm sách và tự điền tên vào Form mượn
 * Gọi hàm này trong HTML: <input oninput="handleSearchForBorrow(this)">
 */
function handleSearchForBorrow(inputElement) {
    const keyword = inputElement.value.trim().toLowerCase();
    const errorMsg = document.getElementById('errorBorrow'); // ID của thẻ báo lỗi đỏ (nếu có)
    const bookNameInput = document.getElementById('bookNameInput'); // ID ô input hiện tên sách

    if (!keyword) {
        if(errorMsg) errorMsg.style.display = 'none';
        if(bookNameInput) bookNameInput.value = '';
        return;
    }

    // Tìm kiếm trong mảng 'books' đã được initData ở trên
    const found = books.find(b => 
        b.id.toString() === keyword || 
        b.title.toLowerCase().includes(keyword)
    );

    if (found) {
        // Nếu thấy sách
        if(errorMsg) errorMsg.style.display = 'none';
        if(bookNameInput) {
            bookNameInput.value = found.title;
            // Thêm hiệu ứng xanh cho chuyên nghiệp
            bookNameInput.style.backgroundColor = "#e8fdf0"; 
            bookNameInput.style.borderColor = "#2ecc71";
        }
    } else {
        // Nếu không thấy
        if(errorMsg) {
            errorMsg.style.display = 'block';
            errorMsg.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Không tìm thấy sách này!';
        }
        if(bookNameInput) {
            bookNameInput.value = '';
            bookNameInput.style.backgroundColor = "#fff5f5";
            bookNameInput.style.borderColor = "#ff4d4d";
        }
    }
}
// KHỞI CHẠY LẦN ĐẦU
window.onload = () => { 
    renderBooks(); 
};