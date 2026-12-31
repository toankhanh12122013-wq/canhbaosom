// Điểm thi học kì 1 (CK) khối 12, năm học 2026–2027, trích từ file thầy gửi ngày 31/12/2026
// (bang_diem_hoc_ky_2026_2027__5.xls, sheet Diem, bảng điểm kiểm tra học kỳ khối 12).
// Toàn khối 12A1–12A11: 408 học viên, 2.747 ô điểm thi HK1 từng môn (chưa có TX1–TX5/GK).
// Còn thiếu: Địa lí của 12A1/12A2/12A4 (chưa có trong file), Vật lí của 1 em 12A6.
// Đối chiếu khớp 408/408 theo thứ tự danh sách chuẩn + lớp + họ tên.
// Khóa là id học viên trong danh sách chuẩn.
export const HK1_CK_VERSION = "hk1-ck-toan-khoi-2026-12-31";
export const HK1_CK: Record<number, Record<string, number>> = {
  // 12A1
  1: { "Toán học": 5.5, "Vật lí": 4.8, "Sinh học": 4.1, "Ngữ văn": 7, "Lịch sử": 7.8, "Công nghệ": 8 }, // Võ Đặng Thị Diễm
  2: { "Toán học": 2.5, "Vật lí": 3.7, "Sinh học": 3.5, "Ngữ văn": 4.5, "Lịch sử": 6, "Công nghệ": 6.8 }, // Nguyễn Đức Duy
  3: { "Toán học": 2.5, "Vật lí": 3.5, "Sinh học": 3.6, "Ngữ văn": 4.8, "Lịch sử": 6.5, "Công nghệ": 6.8 }, // Nguyễn Nhật Duy
  4: { "Toán học": 4.8, "Vật lí": 4, "Sinh học": 3.9, "Ngữ văn": 7.3, "Lịch sử": 8, "Công nghệ": 7.8 }, // Nguyễn Quốc Duy
  5: { "Toán học": 6.8, "Vật lí": 7.3, "Sinh học": 5.4, "Ngữ văn": 5, "Lịch sử": 8.8, "Công nghệ": 9.8 }, // Phạm Nguyễn Nhựt Duy
  6: { "Toán học": 3.3, "Vật lí": 3.9, "Sinh học": 4.6, "Ngữ văn": 6, "Lịch sử": 8.3, "Công nghệ": 6 }, // Huỳnh Thùy Dương
  7: { "Toán học": 4.5, "Vật lí": 4.4, "Sinh học": 3, "Ngữ văn": 5.8, "Lịch sử": 9.3, "Công nghệ": 7.5 }, // Cù Thanh Đăng
  8: { "Toán học": 3.4, "Vật lí": 3, "Sinh học": 3, "Ngữ văn": 6, "Lịch sử": 6.3, "Công nghệ": 7.5 }, // Nguyễn Minh Đăng
  9: { "Toán học": 2.3, "Vật lí": 2.3, "Sinh học": 4.6, "Ngữ văn": 4, "Lịch sử": 8.3, "Công nghệ": 6.8 }, // Huỳnh Quang Huy
  10: { "Toán học": 5.8, "Vật lí": 5.3, "Sinh học": 4.1, "Ngữ văn": 6, "Lịch sử": 9, "Công nghệ": 8.8 }, // Huỳnh Duy Khang
  11: { "Toán học": 6.8, "Vật lí": 5.4, "Sinh học": 4.7, "Ngữ văn": 5.8, "Lịch sử": 8.8, "Công nghệ": 9.5 }, // Nguyễn Duy Khang
  12: { "Toán học": 4.3, "Vật lí": 5, "Sinh học": 2.1, "Ngữ văn": 6.3, "Lịch sử": 6.5, "Công nghệ": 7.8 }, // Nguyễn Duy Khánh
  13: { "Toán học": 4.5, "Vật lí": 5, "Sinh học": 4, "Ngữ văn": 5.8, "Lịch sử": 7.3, "Công nghệ": 9.3 }, // Phan Nguyễn Anh Khôi
  14: { "Toán học": 3, "Vật lí": 1.6, "Sinh học": 3.4, "Ngữ văn": 5, "Lịch sử": 5, "Công nghệ": 7.8 }, // Ngô Nguyễn Minh Luân
  15: { "Toán học": 3.5, "Vật lí": 4, "Sinh học": 4.2, "Ngữ văn": 7.3, "Lịch sử": 8, "Công nghệ": 8.5 }, // Nguyễn Học Luật
  16: { "Toán học": 4.5, "Vật lí": 3.4, "Sinh học": 3.5, "Ngữ văn": 5.5, "Lịch sử": 8.5, "Công nghệ": 8 }, // Hồ Thị Cẩm Ly
  17: { "Toán học": 3.9, "Vật lí": 2.8, "Sinh học": 4.1, "Ngữ văn": 7.5, "Lịch sử": 8, "Công nghệ": 7.5 }, // Nguyễn Thanh Ngân
  18: { "Toán học": 4, "Vật lí": 2.9, "Sinh học": 3.2, "Ngữ văn": 5.8, "Lịch sử": 7.5, "Công nghệ": 8 }, // La Quỳnh Như
  19: { "Toán học": 4.3, "Vật lí": 3.9, "Sinh học": 2.7, "Ngữ văn": 3.5, "Lịch sử": 6, "Công nghệ": 8 }, // Nguyễn Trọng Phúc
  20: { "Toán học": 1.7, "Vật lí": 4.5, "Sinh học": 2.6, "Ngữ văn": 4, "Lịch sử": 3.8, "Công nghệ": 5.3 }, // Huỳnh Ngọc Phượng
  21: { "Toán học": 2.5, "Vật lí": 4.1, "Sinh học": 7.5, "Ngữ văn": 5, "Lịch sử": 4.5, "Công nghệ": 6.3 }, // Hồ Khổng Hữu Tài
  22: { "Toán học": 3.3, "Vật lí": 4.5, "Sinh học": 6, "Ngữ văn": 5.5, "Lịch sử": 6.3, "Công nghệ": 8.8 }, // Vi Bá Tài
  23: { "Toán học": 3.8, "Vật lí": 4.1, "Sinh học": 3.4, "Ngữ văn": 5.3, "Lịch sử": 6, "Công nghệ": 7.8 }, // Hồ Nhựt Tân
  24: { "Toán học": 6.5, "Vật lí": 2.7, "Sinh học": 2, "Ngữ văn": 5.3, "Lịch sử": 8, "Công nghệ": 9.8 }, // Lê Văn Thái
  25: { "Toán học": 3.3, "Vật lí": 2.1, "Sinh học": 2.4, "Ngữ văn": 1.3, "Lịch sử": 4.5, "Công nghệ": 5.5 }, // Nguyễn Ngọc Anh Thư
  26: { "Toán học": 2.5, "Vật lí": 3.8, "Sinh học": 2.6, "Ngữ văn": 6, "Lịch sử": 4.8, "Công nghệ": 5.5 }, // Nguyễn Thị Mộng Tiền
  27: { "Toán học": 2, "Vật lí": 3.5, "Sinh học": 1.5, "Ngữ văn": 2.8, "Lịch sử": 5, "Công nghệ": 6 }, // Nguyễn Thị Bé Trân
  28: { "Toán học": 3.3, "Vật lí": 4.6, "Sinh học": 2.4, "Ngữ văn": 4.5, "Lịch sử": 5.8, "Công nghệ": 8 }, // Trần Thanh Hải Trí
  29: { "Toán học": 3.1, "Vật lí": 4.9, "Sinh học": 2.5, "Ngữ văn": 5.8, "Lịch sử": 7, "Công nghệ": 7.3 }, // Nguyễn Thành Triệu
  30: { "Toán học": 1.9, "Vật lí": 3.5, "Sinh học": 2, "Ngữ văn": 4.8, "Lịch sử": 4.8, "Công nghệ": 5 }, // Nguyễn Phúc Vinh
  31: { "Toán học": 6.8, "Vật lí": 5.3, "Sinh học": 5.9, "Ngữ văn": 7, "Lịch sử": 9.3, "Công nghệ": 9.5 }, // Trần Thị Tường Vy
  32: { "Toán học": 4.1, "Vật lí": 3.8, "Sinh học": 4.5, "Ngữ văn": 5.5, "Lịch sử": 6.8, "Công nghệ": 7.8 }, // Trương Triệu Vy
  33: { "Toán học": 4.8, "Vật lí": 3.8, "Sinh học": 3.9, "Ngữ văn": 4.5, "Lịch sử": 7.5, "Công nghệ": 7 }, // Nguyễn Ngọc Như Ý
  // 12A2
  34: { "Toán học": 4, "Vật lí": 3.3, "Sinh học": 3.3, "Ngữ văn": 5.8, "Lịch sử": 7.8, "Công nghệ": 6.3 }, // Trương Thị Hoài An
  35: { "Toán học": 5.8, "Vật lí": 3.6, "Sinh học": 2.6, "Ngữ văn": 5, "Lịch sử": 5.8, "Công nghệ": 6.5 }, // Nguyễn Minh Anh
  36: { "Toán học": 3.2, "Vật lí": 3.6, "Sinh học": 2.6, "Ngữ văn": 7.5, "Lịch sử": 9.3, "Công nghệ": 6.3 }, // Cao Thiên Bảo
  37: { "Toán học": 6.3, "Vật lí": 4.4, "Sinh học": 4, "Ngữ văn": 6.8, "Lịch sử": 7.5, "Công nghệ": 8.3 }, // Nguyễn Thị Cẩm Châu
  38: { "Toán học": 5.3, "Vật lí": 4.6, "Sinh học": 3.9, "Ngữ văn": 7.3, "Lịch sử": 9, "Công nghệ": 8 }, // Võ Văn Được
  39: { "Toán học": 4.3, "Vật lí": 4, "Sinh học": 3.9, "Ngữ văn": 7.3, "Lịch sử": 6, "Công nghệ": 8 }, // Mai Trường Giang
  40: { "Toán học": 4.8, "Vật lí": 1.9, "Sinh học": 2.2, "Ngữ văn": 3.5, "Lịch sử": 8, "Công nghệ": 8.5 }, // Nguyễn Văn Hạnh
  41: { "Toán học": 4.5, "Vật lí": 4, "Sinh học": 4, "Ngữ văn": 6.3, "Lịch sử": 7, "Công nghệ": 7.5 }, // Lê Thị Ngọc Hân
  42: { "Toán học": 3.6, "Vật lí": 3.5, "Sinh học": 2.7, "Ngữ văn": 5, "Lịch sử": 7, "Công nghệ": 7 }, // Nguyễn Minh Hậu
  43: { "Toán học": 5.8, "Vật lí": 4, "Sinh học": 2.1, "Ngữ văn": 7, "Lịch sử": 8.8, "Công nghệ": 7 }, // Hạ Chí Hùng
  44: { "Toán học": 3.9, "Vật lí": 4.8, "Sinh học": 2.5, "Ngữ văn": 6.5, "Lịch sử": 6.5, "Công nghệ": 7.3 }, // Nguyễn Thị Ngọc Hương
  45: { "Toán học": 5.5, "Vật lí": 5.6, "Sinh học": 3.5, "Ngữ văn": 6.8, "Lịch sử": 7.3, "Công nghệ": 8 }, // Trần Nguyễn Kha
  46: { "Toán học": 3.5, "Vật lí": 3.3, "Sinh học": 2.4, "Ngữ văn": 5.8, "Lịch sử": 7.5, "Công nghệ": 6.8 }, // Lê Minh Khang
  47: { "Toán học": 6.4, "Vật lí": 5.3, "Sinh học": 2.9, "Ngữ văn": 7.3, "Lịch sử": 9.5, "Công nghệ": 8.8 }, // Lê Tính Trọng Khang
  48: { "Toán học": 5.5, "Vật lí": 4.6, "Sinh học": 3.5, "Ngữ văn": 3.8, "Lịch sử": 9.3, "Công nghệ": 7.8 }, // Nguyễn Phúc Khang
  49: { "Toán học": 3.5, "Vật lí": 4.3, "Sinh học": 2.7, "Ngữ văn": 3.8, "Lịch sử": 5.3, "Công nghệ": 8 }, // Lê Đăng Khoa
  50: { "Toán học": 3.4, "Vật lí": 2.6, "Sinh học": 1.6, "Ngữ văn": 4.3, "Lịch sử": 7.3, "Công nghệ": 7.3 }, // Nguyễn Thị Bé Khoa
  51: { "Toán học": 5, "Vật lí": 6.8, "Sinh học": 4.8, "Ngữ văn": 6.5, "Lịch sử": 9.3, "Công nghệ": 9.3 }, // Trần Minh Khoa
  52: { "Toán học": 4, "Vật lí": 3.6, "Sinh học": 1.9, "Ngữ văn": 5.5, "Lịch sử": 5.3, "Công nghệ": 9.5 }, // Trần Thị Thảo Khương
  53: { "Toán học": 4.8, "Vật lí": 5.3, "Sinh học": 3.3, "Ngữ văn": 5.5, "Lịch sử": 6.8, "Công nghệ": 8 }, // Nguyễn Phan Anh Kiệt
  54: { "Toán học": 4.5, "Vật lí": 3.4, "Sinh học": 2.9, "Ngữ văn": 5.3, "Lịch sử": 5.3, "Công nghệ": 5.3 }, // Lê Nguyễn Trúc Liên
  55: { "Toán học": 2.5, "Vật lí": 3.1, "Sinh học": 2.3, "Ngữ văn": 7, "Lịch sử": 6.8, "Công nghệ": 6 }, // Từ Thị Mi Na
  56: { "Toán học": 2.9, "Vật lí": 6.5, "Sinh học": 3, "Ngữ văn": 3, "Lịch sử": 6, "Công nghệ": 5.8 }, // Nguyễn Hoàng Nam
  57: { "Toán học": 3.3, "Vật lí": 2.8, "Sinh học": 1.1, "Ngữ văn": 4, "Lịch sử": 5.5, "Công nghệ": 6.5 }, // Lê Thị Kim Ngân
  58: { "Toán học": 4.3, "Vật lí": 2.9, "Sinh học": 3.1, "Ngữ văn": 7.3, "Lịch sử": 7.8, "Công nghệ": 7.5 }, // Đặng Thị Bảo Ngọc
  59: { "Toán học": 3.9, "Vật lí": 4.3, "Sinh học": 3.6, "Ngữ văn": 8, "Lịch sử": 8.3, "Công nghệ": 7.3 }, // Phạm Huỳnh Nguyên
  60: { "Toán học": 4.4, "Vật lí": 3, "Sinh học": 2.6, "Ngữ văn": 3.8, "Lịch sử": 7.8, "Công nghệ": 8 }, // Ngô Thiện Nhân
  61: { "Toán học": 6.8, "Vật lí": 5.5, "Sinh học": 3.3, "Ngữ văn": 5, "Lịch sử": 7, "Công nghệ": 7.5 }, // Phạm Trọng Nhân
  62: { "Toán học": 4.3, "Vật lí": 3.8, "Sinh học": 2.6, "Ngữ văn": 5, "Lịch sử": 6, "Công nghệ": 5.8 }, // Đỗ Ngọc Gia Như
  63: { "Toán học": 6.3, "Vật lí": 6, "Sinh học": 4.4, "Ngữ văn": 9, "Lịch sử": 10, "Công nghệ": 10 }, // Lê Thảo Như
  64: { "Toán học": 3.9, "Vật lí": 3.9, "Sinh học": 2.5, "Ngữ văn": 3.3, "Lịch sử": 4.8, "Công nghệ": 4.5 }, // Nguyễn Hồ Quỳnh Như
  65: { "Toán học": 4.9, "Vật lí": 4, "Sinh học": 1.9, "Ngữ văn": 7, "Lịch sử": 6.5, "Công nghệ": 6.3 }, // Nguyễn Thị Quỳnh Như
  66: { "Toán học": 4.5, "Vật lí": 4.5, "Sinh học": 3.3, "Ngữ văn": 6.5, "Lịch sử": 6.5, "Công nghệ": 8 }, // Lê Thành Phát
  67: { "Toán học": 2.8, "Vật lí": 2.5, "Sinh học": 2.5, "Ngữ văn": 2.8, "Lịch sử": 7.3, "Công nghệ": 7 }, // Nguyễn Minh Pho
  68: { "Toán học": 6.8, "Vật lí": 8, "Sinh học": 3.3, "Ngữ văn": 7, "Lịch sử": 8.5, "Công nghệ": 9.5 }, // Nguyễn Hoài Phong
  69: { "Toán học": 3.8, "Vật lí": 4.5, "Sinh học": 2.9, "Ngữ văn": 6.8, "Lịch sử": 7.3, "Công nghệ": 7.5 }, // Trương Thị Minh Phương
  70: { "Toán học": 3.5, "Vật lí": 3.6, "Sinh học": 2.8, "Ngữ văn": 5, "Lịch sử": 4.8, "Công nghệ": 6.3 }, // Bùi Thị Bích Quyền
  71: { "Toán học": 5, "Vật lí": 5.8, "Sinh học": 4.3, "Ngữ văn": 5, "Lịch sử": 7.3, "Công nghệ": 9.3 }, // Nguyễn Trịnh Công Sơn
  72: { "Toán học": 0, "Vật lí": 3.5, "Sinh học": 3.1, "Ngữ văn": 7, "Lịch sử": 7.8, "Công nghệ": 8.3 }, // Nguyễn Quốc Thịnh
  73: { "Toán học": 4.8, "Vật lí": 6, "Sinh học": 4.2, "Ngữ văn": 7.8, "Lịch sử": 8.8, "Công nghệ": 9.3 }, // Đặng Nguyễn Anh Thơ
  74: { "Toán học": 3.6, "Vật lí": 3.8, "Sinh học": 1.9, "Ngữ văn": 1.5, "Lịch sử": 7, "Công nghệ": 6 }, // Nguyễn Thị Thảo Trâm
  75: { "Toán học": 5.1, "Vật lí": 3.2, "Sinh học": 3.5, "Ngữ văn": 4.5, "Lịch sử": 8.5, "Công nghệ": 7.3 }, // Nguyễn Thị Thùy Trâm
  76: { "Toán học": 4.3, "Vật lí": 4.8, "Sinh học": 2.9, "Ngữ văn": 6.3, "Lịch sử": 7, "Công nghệ": 6.8 }, // Nguyễn Thị Bé Trân
  77: { "Toán học": 3.4, "Vật lí": 3.9, "Sinh học": 4.5, "Ngữ văn": 5.3, "Lịch sử": 6.8, "Công nghệ": 5 }, // Bùi Võ Quan Vinh
  // 12A3
  78: { "Toán học": 5, "Vật lí": 5, "Sinh học": 2.5, "Ngữ văn": 5.5, "Lịch sử": 9.3, "Địa lí": 6.5, "Công nghệ": 7.5 }, // Trương Trọng Ân
  79: { "Toán học": 7.3, "Vật lí": 6.3, "Sinh học": 4.5, "Ngữ văn": 7.8, "Lịch sử": 8.8, "Địa lí": 6.8, "Công nghệ": 8.5 }, // Phan Đình Duy
  80: { "Toán học": 3, "Vật lí": 4.3, "Sinh học": 2.6, "Ngữ văn": 5, "Lịch sử": 6.5, "Địa lí": 5, "Công nghệ": 6.3 }, // Khổng Khánh Dương
  81: { "Toán học": 6.3, "Vật lí": 5.8, "Sinh học": 4.1, "Ngữ văn": 3, "Lịch sử": 9.3, "Địa lí": 7.3, "Công nghệ": 8.3 }, // Huỳnh Hữu Đạt
  82: { "Toán học": 5.3, "Vật lí": 7.5, "Sinh học": 3.7, "Ngữ văn": 7.5, "Lịch sử": 9.3, "Địa lí": 7.5, "Công nghệ": 9.3 }, // Phạm Ngọc Giàu
  83: { "Toán học": 4.8, "Vật lí": 3.8, "Sinh học": 2.9, "Ngữ văn": 2.5, "Lịch sử": 9, "Địa lí": 5, "Công nghệ": 6.8 }, // Trần Khánh Hà
  84: { "Toán học": 3.5, "Vật lí": 3.9, "Sinh học": 1.5, "Ngữ văn": 5, "Lịch sử": 5.8, "Địa lí": 4.1, "Công nghệ": 7.8 }, // Nguyễn Thị Mỹ Huyền
  85: { "Toán học": 4.8, "Vật lí": 4, "Sinh học": 2.7, "Ngữ văn": 3.8, "Lịch sử": 8, "Địa lí": 3.6, "Công nghệ": 8.3 }, // Trần Duy Khang
  86: { "Toán học": 3.8, "Vật lí": 4.1, "Sinh học": 3.3, "Ngữ văn": 4, "Lịch sử": 8, "Địa lí": 6.8, "Công nghệ": 8 }, // Nguyễn Quốc Khánh
  87: { "Toán học": 4.1, "Vật lí": 2.7, "Sinh học": 2.9, "Ngữ văn": 5.8, "Lịch sử": 5.3, "Địa lí": 6.3, "Công nghệ": 5.5 }, // Tô Đình Khôi
  88: { "Toán học": 4.8, "Vật lí": 4.6, "Sinh học": 2.5, "Ngữ văn": 6, "Lịch sử": 9, "Địa lí": 6.5, "Công nghệ": 9.3 }, // Phạm Tấn Lộc
  89: { "Toán học": 3.4, "Vật lí": 4.5, "Sinh học": 2.6, "Ngữ văn": 3.3, "Lịch sử": 5.8, "Địa lí": 6.5, "Công nghệ": 6 }, // Võ Phúc Lộc
  90: { "Toán học": 5.3, "Vật lí": 4, "Sinh học": 3.1, "Ngữ văn": 5.5, "Lịch sử": 8.5, "Địa lí": 7, "Công nghệ": 7 }, // Huỳnh Hữu Lợi
  91: { "Toán học": 4.8, "Vật lí": 4.1, "Sinh học": 3.6, "Ngữ văn": 7, "Lịch sử": 6.8, "Địa lí": 6.3, "Công nghệ": 6 }, // Huỳnh Thị Yến Mi
  92: { "Toán học": 3.5, "Vật lí": 2.2, "Sinh học": 3.4, "Ngữ văn": 4, "Lịch sử": 5.3, "Địa lí": 4.8, "Công nghệ": 6 }, // Lê Bùi Thúy My
  93: { "Toán học": 5.9, "Vật lí": 3.3, "Sinh học": 3.3, "Ngữ văn": 5.3, "Lịch sử": 5.3, "Địa lí": 4.8, "Công nghệ": 6.5 }, // Lê Thị Kim Ngân
  94: { "Toán học": 6, "Vật lí": 4.3, "Sinh học": 2.6, "Ngữ văn": 4.8, "Lịch sử": 7.8, "Địa lí": 7.5, "Công nghệ": 7.3 }, // Nguyễn Thị Kim Ngân
  95: { "Toán học": 6.5, "Vật lí": 4.9, "Sinh học": 3.4, "Ngữ văn": 4.3, "Lịch sử": 7.3, "Địa lí": 3.6, "Công nghệ": 7 }, // Nguyễn Thị Ngọc Ngân
  96: { "Toán học": 4.6, "Vật lí": 5.6, "Sinh học": 3.4, "Ngữ văn": 6.8, "Lịch sử": 9, "Địa lí": 6.1, "Công nghệ": 9.3 }, // Phạm Thị Kim Ngân
  97: { "Toán học": 3.7, "Vật lí": 3.4, "Sinh học": 2.8, "Ngữ văn": 4.5, "Lịch sử": 4.8, "Địa lí": 3.8, "Công nghệ": 6 }, // Phạm Trần Bảo Nghi
  98: { "Toán học": 4.6, "Vật lí": 3.7, "Sinh học": 1.4, "Ngữ văn": 4.5, "Lịch sử": 7.8, "Địa lí": 7, "Công nghệ": 6.8 }, // Nguyễn Tuyết Ngọc
  99: { "Toán học": 5.8, "Vật lí": 6.8, "Sinh học": 3.6, "Ngữ văn": 7, "Lịch sử": 8.5, "Địa lí": 7.5, "Công nghệ": 8.8 }, // Nguyễn Trọng Nhân
  100: { "Toán học": 5.5, "Vật lí": 4.9, "Sinh học": 3.1, "Ngữ văn": 4.5, "Lịch sử": 9.8, "Địa lí": 5.6, "Công nghệ": 8.8 }, // Võ Hồ Minh Nhật
  101: { "Toán học": 3.3, "Vật lí": 4, "Sinh học": 2.6, "Ngữ văn": 3.5, "Lịch sử": 6.3, "Địa lí": 4.4, "Công nghệ": 7 }, // Trương Thị Yến Nhi
  102: { "Toán học": 6.8, "Vật lí": 6.3, "Sinh học": 4.1, "Ngữ văn": 7.3, "Lịch sử": 9, "Địa lí": 7.8, "Công nghệ": 8.5 }, // Nguyễn Thị Huỳnh Như
  103: { "Toán học": 5.5, "Vật lí": 5.3, "Sinh học": 2.4, "Ngữ văn": 5.3, "Lịch sử": 6.8, "Địa lí": 4.5, "Công nghệ": 8.3 }, // Cao Thị Kim Oanh
  104: { "Toán học": 5.8, "Vật lí": 5.3, "Sinh học": 4, "Ngữ văn": 4.8, "Lịch sử": 9, "Địa lí": 6.6, "Công nghệ": 8.5 }, // Huỳnh Trọng Phát
  105: { "Toán học": 4, "Vật lí": 5.3, "Sinh học": 3, "Ngữ văn": 6.8, "Lịch sử": 8.5, "Địa lí": 8.3, "Công nghệ": 7.8 }, // Trương Hoài Phát
  106: { "Toán học": 4, "Vật lí": 5, "Sinh học": 3.4, "Ngữ văn": 6, "Lịch sử": 7.3, "Địa lí": 8.3, "Công nghệ": 6.8 }, // Lê Hữu Tài
  107: { "Toán học": 4, "Vật lí": 3.6, "Sinh học": 5.3, "Ngữ văn": 5.5, "Lịch sử": 7.3, "Địa lí": 5, "Công nghệ": 6.3 }, // Nguyễn Ngọc Tâm
  108: { "Toán học": 4, "Vật lí": 3.2, "Sinh học": 2.4, "Ngữ văn": 5.8, "Lịch sử": 6.8, "Địa lí": 3.8, "Công nghệ": 7.8 }, // Phan Phương Thảo
  109: { "Toán học": 3.7, "Vật lí": 4.4, "Sinh học": 2.4, "Ngữ văn": 3, "Lịch sử": 5.8, "Địa lí": 4, "Công nghệ": 6 }, // Mai Thị Bảo Thi
  110: { "Toán học": 4, "Vật lí": 5.1, "Sinh học": 3.3, "Ngữ văn": 7.3, "Lịch sử": 8.8, "Địa lí": 6.8, "Công nghệ": 8.5 }, // Phạm Công Thiện
  111: { "Toán học": 3.3, "Vật lí": 2, "Sinh học": 5, "Ngữ văn": 5.3, "Lịch sử": 7, "Địa lí": 4.8, "Công nghệ": 7.5 }, // Mai Thái Toàn
  112: { "Toán học": 5.5, "Vật lí": 4.1, "Sinh học": 3.5, "Ngữ văn": 5, "Lịch sử": 8.8, "Địa lí": 5.5, "Công nghệ": 8.5 }, // Châu Cát Triệu
  113: { "Toán học": 3.3, "Vật lí": 3.8, "Sinh học": 2.6, "Ngữ văn": 1.3, "Lịch sử": 6.3, "Địa lí": 3.3, "Công nghệ": 6.8 }, // Huỳnh Thanh Trọng
  114: { "Toán học": 3.5, "Vật lí": 4.5, "Sinh học": 3.6, "Ngữ văn": 4, "Lịch sử": 6, "Địa lí": 4.8, "Công nghệ": 5.3 }, // Nguyễn Thành Tuấn
  115: { "Toán học": 3.4, "Vật lí": 4, "Sinh học": 4.1, "Ngữ văn": 5.3, "Lịch sử": 7.3, "Địa lí": 6.5, "Công nghệ": 6 }, // Lê Minh Vạn
  116: { "Toán học": 4.1, "Vật lí": 3.8, "Sinh học": 3.9, "Ngữ văn": 3.5, "Lịch sử": 5.3, "Địa lí": 3.6, "Công nghệ": 6.3 }, // Nguyễn Thị Ngọc Vàng
  117: { "Toán học": 3.9, "Vật lí": 4.3, "Sinh học": 4.1, "Ngữ văn": 6, "Lịch sử": 8.3, "Địa lí": 3.6, "Công nghệ": 8 }, // Lê Thị Thúy Vy
  118: { "Toán học": 3.8, "Vật lí": 3.6, "Sinh học": 2.5, "Ngữ văn": 7, "Lịch sử": 6.8, "Địa lí": 7.3, "Công nghệ": 5.5 }, // Nguyễn Ngọc Yến Vy
  // 12A4
  119: { "Toán học": 3.1, "Vật lí": 2.3, "Sinh học": 3.8, "Ngữ văn": 5.8, "Lịch sử": 6.8, "Công nghệ": 5 }, // Phan Trang Huỳnh Anh
  120: { "Toán học": 4, "Vật lí": 5.5, "Sinh học": 1.8, "Ngữ văn": 5.8, "Lịch sử": 8, "Công nghệ": 7 }, // Trần Quỳnh Anh
  121: { "Toán học": 4.5, "Vật lí": 3.9, "Sinh học": 2.8, "Ngữ văn": 6, "Lịch sử": 8, "Công nghệ": 6 }, // Hồ Đại Tấn Đạt
  122: { "Toán học": 4.3, "Vật lí": 4.5, "Sinh học": 3.6, "Ngữ văn": 3.8, "Lịch sử": 8, "Công nghệ": 7.3 }, // Phan Tấn Giàu
  123: { "Toán học": 5.5, "Vật lí": 3, "Sinh học": 2.5, "Ngữ văn": 5.3, "Lịch sử": 8.8, "Công nghệ": 7.3 }, // Phan Đình Hiếu
  124: { "Toán học": 4.9, "Vật lí": 4, "Sinh học": 2.1, "Ngữ văn": 6, "Lịch sử": 8.3, "Công nghệ": 7.8 }, // Lê Thị Bích Huyền
  125: { "Toán học": 6, "Vật lí": 3.9, "Sinh học": 3.5, "Ngữ văn": 4.3, "Lịch sử": 6.3, "Công nghệ": 8.5 }, // Trần Hữu Khán
  126: { "Toán học": 3.9, "Vật lí": 5, "Sinh học": 3.7, "Ngữ văn": 6.8, "Lịch sử": 7.3, "Công nghệ": 8.3 }, // Nguyễn Minh Khang
  127: { "Toán học": 4.8, "Vật lí": 4.8, "Sinh học": 4.1, "Ngữ văn": 4.5, "Lịch sử": 8, "Công nghệ": 9 }, // Nguyễn Vỹ Khang
  128: { "Toán học": 4.6, "Vật lí": 2.9, "Sinh học": 3, "Ngữ văn": 3.8, "Lịch sử": 8.5, "Công nghệ": 7.8 }, // Trần Minh Khang
  129: { "Toán học": 4.5, "Vật lí": 4.3, "Sinh học": 3, "Ngữ văn": 4.3, "Lịch sử": 6.8, "Công nghệ": 8 }, // Cao Đoàn Minh Khoa
  130: { "Toán học": 3.8, "Vật lí": 3.5, "Sinh học": 3, "Ngữ văn": 4.5, "Lịch sử": 6.5, "Công nghệ": 5.8 }, // Nguyễn Đông Thị Xuân Mai
  131: { "Toán học": 2.8, "Vật lí": 4.8, "Sinh học": 4, "Ngữ văn": 4.5, "Lịch sử": 8, "Công nghệ": 6.5 }, // Nguyễn Thành Nghĩa
  132: { "Toán học": 4.5, "Vật lí": 3.4, "Sinh học": 2.5, "Ngữ văn": 5.5, "Lịch sử": 9, "Công nghệ": 7 }, // Đặng Trường Phát
  133: { "Toán học": 4.3, "Vật lí": 5.9, "Sinh học": 2, "Ngữ văn": 3, "Lịch sử": 6.3, "Công nghệ": 6.3 }, // Nguyễn Trần Hoàng Phúc
  134: { "Toán học": 5, "Vật lí": 6.3, "Sinh học": 4.2, "Ngữ văn": 6.3, "Lịch sử": 7.3, "Công nghệ": 9.5 }, // Nguyễn Trọng Phúc
  135: { "Toán học": 3, "Vật lí": 4.5, "Sinh học": 2, "Ngữ văn": 2, "Lịch sử": 6.3, "Công nghệ": 4.8 }, // Nguyễn Trọng Phúc
  136: { "Toán học": 5.5, "Vật lí": 5, "Sinh học": 3, "Ngữ văn": 4.3, "Lịch sử": 9, "Công nghệ": 9 }, // Nguyễn Trường Thiên Phúc
  137: { "Toán học": 3.8, "Vật lí": 4.8, "Sinh học": 3.5, "Ngữ văn": 5.8, "Lịch sử": 6.3, "Công nghệ": 7.3 }, // Võ Hoàng Phúc
  138: { "Toán học": 3, "Vật lí": 2.5, "Sinh học": 2.1, "Ngữ văn": 2.8, "Lịch sử": 8.3, "Công nghệ": 6.8 }, // Nguyễn Thanh Phương
  139: { "Toán học": 3.5, "Vật lí": 4.1, "Sinh học": 3, "Ngữ văn": 3.8, "Lịch sử": 7, "Công nghệ": 7 }, // Lê Thị Ngọc Quyên
  140: { "Toán học": 4, "Vật lí": 4.7, "Sinh học": 4, "Ngữ văn": 1.5, "Lịch sử": 3.8, "Công nghệ": 6 }, // Lê Thị Như Quỳnh
  141: { "Toán học": 4.3, "Vật lí": 4.8, "Sinh học": 2.5, "Ngữ văn": 5.5, "Lịch sử": 6.8, "Công nghệ": 6.3 }, // Phạm Thị Kim Sang
  142: { "Toán học": 4.1, "Vật lí": 3.1, "Sinh học": 3.5, "Ngữ văn": 2.8, "Lịch sử": 4.8, "Công nghệ": 7.8 }, // Thượng Công Thành
  143: { "Toán học": 4, "Vật lí": 3.8, "Sinh học": 2.6, "Ngữ văn": 4.3, "Lịch sử": 5.5, "Công nghệ": 6 }, // Trần Thị Thanh Thơ
  144: { "Toán học": 4.4, "Vật lí": 5.1, "Sinh học": 3.8, "Ngữ văn": 2.3, "Lịch sử": 8.3, "Công nghệ": 6.5 }, // Võ Thị Anh Thư
  145: { "Toán học": 3.8, "Vật lí": 4.6, "Sinh học": 4.6, "Ngữ văn": 4.8, "Lịch sử": 7.5, "Công nghệ": 7.3 }, // Nguyễn Thị Thùy Trang
  146: { "Toán học": 2.6, "Vật lí": 3.3, "Sinh học": 2.5, "Ngữ văn": 1.8, "Lịch sử": 4.5, "Công nghệ": 6.5 }, // Nguyễn Thị Huyền Trân
  147: { "Toán học": 3.8, "Vật lí": 3.9, "Sinh học": 3.2, "Ngữ văn": 4.3, "Lịch sử": 9, "Công nghệ": 8.5 }, // Phan Nhật Triều
  148: { "Toán học": 3.5, "Vật lí": 4, "Sinh học": 2, "Ngữ văn": 3.5, "Lịch sử": 5, "Công nghệ": 5.3 }, // Trần Đình Trọng
  149: { "Toán học": 4, "Vật lí": 2.9, "Sinh học": 3.1, "Ngữ văn": 3.3, "Lịch sử": 5.5, "Công nghệ": 5.8 }, // Võ Trần Ngọc Tuyền
  // 12A5
  150: { "Toán học": 4.6, "Vật lí": 3.8, "Sinh học": 3.2, "Ngữ văn": 3.3, "Lịch sử": 6.8, "Địa lí": 6.3, "Giáo dục kinh tế và pháp luật": 6.9 }, // Trương Trịnh Ân
  151: { "Toán học": 5.8, "Vật lí": 4.4, "Sinh học": 3.6, "Ngữ văn": 5.5, "Lịch sử": 5.8, "Địa lí": 7.8, "Giáo dục kinh tế và pháp luật": 7.1 }, // Trần Văn Chánh
  152: { "Toán học": 3.8, "Vật lí": 4.3, "Sinh học": 2.6, "Ngữ văn": 2.3, "Lịch sử": 5.8, "Địa lí": 4, "Giáo dục kinh tế và pháp luật": 6.4 }, // Đinh Trương Hoàng Diệu
  153: { "Toán học": 4.6, "Vật lí": 4.3, "Sinh học": 2.9, "Ngữ văn": 4.8, "Lịch sử": 5.5, "Địa lí": 5, "Giáo dục kinh tế và pháp luật": 7.3 }, // Nguyễn Khánh Duy
  154: { "Toán học": 2.6, "Vật lí": 4.4, "Sinh học": 4.3, "Ngữ văn": 5.8, "Lịch sử": 9, "Địa lí": 8.8, "Giáo dục kinh tế và pháp luật": 6.8 }, // Phạm Văn Dương
  155: { "Toán học": 3, "Vật lí": 3.8, "Sinh học": 3.1, "Ngữ văn": 4, "Lịch sử": 6, "Địa lí": 4, "Giáo dục kinh tế và pháp luật": 5.8 }, // Nguyễn Tấn Đạt
  156: { "Toán học": 3, "Vật lí": 3.1, "Sinh học": 3, "Ngữ văn": 4, "Lịch sử": 5.3, "Địa lí": 3.5, "Giáo dục kinh tế và pháp luật": 4.6 }, // Trần Quốc Hào
  157: { "Toán học": 4.5, "Vật lí": 4.8, "Sinh học": 4.1, "Ngữ văn": 6.8, "Lịch sử": 7.8, "Địa lí": 5.8, "Giáo dục kinh tế và pháp luật": 7 }, // Huỳnh Trần Nhựt Huy
  158: { "Toán học": 3.2, "Vật lí": 4, "Sinh học": 2.6, "Ngữ văn": 2, "Lịch sử": 6, "Địa lí": 6.5, "Giáo dục kinh tế và pháp luật": 6.3 }, // Trần Quốc Khải
  159: { "Toán học": 3, "Vật lí": 2.6, "Sinh học": 2.7, "Ngữ văn": 2.3, "Lịch sử": 4.3, "Địa lí": 4, "Giáo dục kinh tế và pháp luật": 5.6 }, // Trần Bảo Khang
  160: { "Toán học": 2.8, "Vật lí": 4.3, "Sinh học": 2.7, "Ngữ văn": 5, "Lịch sử": 5.8, "Địa lí": 4.8, "Giáo dục kinh tế và pháp luật": 6.6 }, // Nguyễn Đăng Khoa
  161: { "Toán học": 6, "Vật lí": 2.9, "Sinh học": 3.8, "Ngữ văn": 5.3, "Lịch sử": 6, "Địa lí": 4.9, "Giáo dục kinh tế và pháp luật": 6.9 }, // Võ Thị Trúc Lam
  162: { "Toán học": 4, "Vật lí": 3.1, "Sinh học": 2.2, "Ngữ văn": 4, "Lịch sử": 6.3, "Địa lí": 4.5, "Giáo dục kinh tế và pháp luật": 7.4 }, // Trương Tấn Lộc
  163: { "Toán học": 2.9, "Vật lí": 3.4, "Sinh học": 2, "Ngữ văn": 2.5, "Lịch sử": 5, "Địa lí": 5.3, "Giáo dục kinh tế và pháp luật": 5.1 }, // Lê Thị Tuyết Mai
  164: { "Toán học": 5.5, "Vật lí": 3.9, "Sinh học": 3, "Ngữ văn": 5.3, "Lịch sử": 6, "Địa lí": 4.1, "Giáo dục kinh tế và pháp luật": 5.9 }, // Nguyễn Huỳnh Mai
  165: { "Toán học": 4.1, "Vật lí": 5.2, "Sinh học": 2.5, "Ngữ văn": 4.3, "Lịch sử": 6.5, "Địa lí": 7.3, "Giáo dục kinh tế và pháp luật": 5.3 }, // Lê Ngọc Trà My
  166: { "Toán học": 3.4, "Vật lí": 3.3, "Sinh học": 2.6, "Ngữ văn": 6.3, "Lịch sử": 6.5, "Địa lí": 5.5, "Giáo dục kinh tế và pháp luật": 5.1 }, // Lê Nguyễn Ngọc Ngân
  167: { "Toán học": 2.5, "Vật lí": 5.1, "Sinh học": 2.6, "Ngữ văn": 5.8, "Lịch sử": 7.3, "Địa lí": 6.1, "Giáo dục kinh tế và pháp luật": 6.4 }, // Mai Thị Minh Ngọc
  168: { "Toán học": 5.1, "Vật lí": 4, "Sinh học": 3, "Ngữ văn": 6.3, "Lịch sử": 7.8, "Địa lí": 4.3, "Giáo dục kinh tế và pháp luật": 6.4 }, // Cao Thị Thảo Nguyên
  169: { "Toán học": 5.8, "Vật lí": 4.3, "Sinh học": 2.1, "Ngữ văn": 4.8, "Lịch sử": 3.8, "Địa lí": 4.9, "Giáo dục kinh tế và pháp luật": 4.8 }, // Phan Thị Huỳnh Như
  170: { "Toán học": 3.5, "Vật lí": 4.3, "Sinh học": 3.5, "Ngữ văn": 3.3, "Lịch sử": 5, "Địa lí": 6.3, "Giáo dục kinh tế và pháp luật": 6.5 }, // Trương Hoài Phong
  171: { "Toán học": 3.3, "Vật lí": 3.9, "Sinh học": 1.8, "Ngữ văn": 3.8, "Lịch sử": 4.5, "Địa lí": 6, "Giáo dục kinh tế và pháp luật": 5.3 }, // Trần Thị Như Phúc
  172: { "Toán học": 2.8, "Vật lí": 4.9, "Sinh học": 2.8, "Ngữ văn": 4.8, "Lịch sử": 3.8, "Địa lí": 4.6, "Giáo dục kinh tế và pháp luật": 5.9 }, // Nguyễn Kim Phụng
  173: { "Toán học": 2.5, "Vật lí": 3.4, "Sinh học": 1.2, "Ngữ văn": 3, "Lịch sử": 8.3, "Địa lí": 5, "Giáo dục kinh tế và pháp luật": 5.8 }, // Nguyễn Thị Thu Quyên
  174: { "Toán học": 3.3, "Vật lí": 4, "Sinh học": 3.6, "Ngữ văn": 2.5, "Lịch sử": 6.5, "Địa lí": 5.3, "Giáo dục kinh tế và pháp luật": 4.8 }, // Trần Thị Tố Quyên
  175: { "Toán học": 4.5, "Vật lí": 6.6, "Sinh học": 5.5, "Ngữ văn": 8.3, "Lịch sử": 7.3, "Địa lí": 8.8, "Giáo dục kinh tế và pháp luật": 7.3 }, // Phạm Thanh Sang
  176: { "Toán học": 3.1, "Vật lí": 6.9, "Sinh học": 4, "Ngữ văn": 4, "Lịch sử": 6, "Địa lí": 2.4, "Giáo dục kinh tế và pháp luật": 5.5 }, // Trần Minh Sang
  177: { "Toán học": 4.3, "Vật lí": 4.2, "Sinh học": 3.5, "Ngữ văn": 4.3, "Lịch sử": 5.8, "Địa lí": 5.4, "Giáo dục kinh tế và pháp luật": 5.9 }, // Nguyễn Hữu Toàn
  178: { "Toán học": 6, "Vật lí": 6.8, "Sinh học": 4.5, "Ngữ văn": 6.8, "Lịch sử": 9, "Địa lí": 8.4, "Giáo dục kinh tế và pháp luật": 8 }, // Trần Thanh Toàn
  179: { "Toán học": 4.7, "Vật lí": 5.4, "Sinh học": 2.6, "Ngữ văn": 4.5, "Lịch sử": 5.8, "Địa lí": 4.6, "Giáo dục kinh tế và pháp luật": 6 }, // Đặng Thị Huyền Trâm
  180: { "Toán học": 3.4, "Vật lí": 4.1, "Sinh học": 2.2, "Ngữ văn": 3, "Lịch sử": 5.8, "Địa lí": 4.5, "Giáo dục kinh tế và pháp luật": 6.4 }, // Nguyễn Thị Bích Trâm
  181: { "Toán học": 4.5, "Vật lí": 2.8, "Sinh học": 2.9, "Ngữ văn": 3.5, "Lịch sử": 6.3, "Địa lí": 4.5, "Giáo dục kinh tế và pháp luật": 5.8 }, // Trần Huỳnh Trọng
  182: { "Toán học": 3.5, "Vật lí": 4.5, "Sinh học": 2.9, "Ngữ văn": 2.8, "Lịch sử": 5, "Địa lí": 4.8, "Giáo dục kinh tế và pháp luật": 5.1 }, // Nguyễn Hồng Nhựt Trường
  183: { "Toán học": 3, "Vật lí": 4.1, "Sinh học": 2.3, "Ngữ văn": 4.5, "Lịch sử": 4.3, "Địa lí": 3.5, "Giáo dục kinh tế và pháp luật": 4.3 }, // Lâm Ngọc Thanh Tuyền
  184: { "Toán học": 4.8, "Vật lí": 3.8, "Sinh học": 4.2, "Ngữ văn": 3.8, "Lịch sử": 5, "Địa lí": 6, "Giáo dục kinh tế và pháp luật": 5.3 }, // Đặng Nguyễn Khánh Vy
  185: { "Toán học": 5.5, "Vật lí": 5.3, "Sinh học": 5.9, "Ngữ văn": 6.8, "Lịch sử": 5.5, "Địa lí": 7, "Giáo dục kinh tế và pháp luật": 7 }, // Thi Tường Vy
  186: { "Toán học": 4.3, "Vật lí": 3.9, "Sinh học": 2.6, "Ngữ văn": 4.3, "Lịch sử": 4.5, "Địa lí": 4, "Giáo dục kinh tế và pháp luật": 5.1 }, // Trần Thúy Vy
  187: { "Toán học": 3.8, "Vật lí": 3.2, "Sinh học": 1.9, "Ngữ văn": 2.8, "Lịch sử": 5.3, "Địa lí": 4.7, "Giáo dục kinh tế và pháp luật": 5.3 }, // Lê Thị Như Ý
  // 12A6
  188: { "Toán học": 4.4, "Vật lí": 3.3, "Sinh học": 4.5, "Ngữ văn": 2.3, "Lịch sử": 5.8, "Địa lí": 5.5, "Giáo dục kinh tế và pháp luật": 6.6 }, // Phạm Quốc Bền
  189: { "Toán học": 5.5, "Vật lí": 3.5, "Sinh học": 2.8, "Ngữ văn": 2.8, "Lịch sử": 6, "Địa lí": 4.5, "Giáo dục kinh tế và pháp luật": 7 }, // Huỳnh Thị Ngọc Diệu
  190: { "Toán học": 4.3, "Vật lí": 3.4, "Sinh học": 4.4, "Ngữ văn": 6.3, "Lịch sử": 6.3, "Địa lí": 6.8, "Giáo dục kinh tế và pháp luật": 7.3 }, // Trần Mỹ Duyên
  191: { "Toán học": 2.8, "Vật lí": 3.5, "Sinh học": 4.4, "Ngữ văn": 7, "Lịch sử": 6, "Địa lí": 4.5, "Giáo dục kinh tế và pháp luật": 7 }, // Nguyễn Thị Thùy Dương
  192: { "Toán học": 3.9, "Vật lí": 4.1, "Sinh học": 1.7, "Ngữ văn": 4.3, "Lịch sử": 5.8, "Địa lí": 5.8, "Giáo dục kinh tế và pháp luật": 7.3 }, // Lê Thu Hà
  193: { "Toán học": 4.8, "Vật lí": 6, "Sinh học": 4.1, "Ngữ văn": 6.5, "Lịch sử": 9.3, "Địa lí": 10, "Giáo dục kinh tế và pháp luật": 8.3 }, // Huỳnh Chí Hào
  194: { "Toán học": 3.8, "Vật lí": 4.3, "Sinh học": 3, "Ngữ văn": 4.8, "Lịch sử": 7, "Địa lí": 5.5, "Giáo dục kinh tế và pháp luật": 5.8 }, // Hồ Trung Hiếu
  195: { "Toán học": 5.1, "Vật lí": 4.6, "Sinh học": 5.2, "Ngữ văn": 5.3, "Lịch sử": 8, "Địa lí": 5.8, "Giáo dục kinh tế và pháp luật": 7.3 }, // Lê Hoàng Huy
  196: { "Toán học": 5.5, "Vật lí": 2.9, "Sinh học": 3.5, "Ngữ văn": 4, "Lịch sử": 7.5, "Địa lí": 6.5, "Giáo dục kinh tế và pháp luật": 8.3 }, // Nguyễn Hữu Huy
  197: { "Toán học": 4.5, "Vật lí": 6.8, "Sinh học": 3.4, "Ngữ văn": 5.5, "Lịch sử": 8.3, "Địa lí": 8, "Giáo dục kinh tế và pháp luật": 7.3 }, // Hồ Quỳnh Hương
  198: { "Toán học": 7, "Vật lí": 7.3, "Sinh học": 4.4, "Ngữ văn": 6.5, "Lịch sử": 8.5, "Địa lí": 7.5, "Giáo dục kinh tế và pháp luật": 6.8 }, // Lê Minh Kha
  199: { "Toán học": 4.8, "Vật lí": 4.5, "Sinh học": 4, "Ngữ văn": 5.8, "Lịch sử": 7, "Địa lí": 6.8, "Giáo dục kinh tế và pháp luật": 6.8 }, // Hồ Phạm Tuấn Khang
  200: { "Toán học": 5, "Vật lí": 6, "Sinh học": 2.5, "Ngữ văn": 5.5, "Lịch sử": 6.5, "Địa lí": 7.8, "Giáo dục kinh tế và pháp luật": 7.3 }, // Phan Duy Khánh
  201: { "Toán học": 3.3, "Vật lí": 5, "Sinh học": 3.1, "Ngữ văn": 6, "Lịch sử": 5.5, "Địa lí": 6.3, "Giáo dục kinh tế và pháp luật": 7.5 }, // Lê Quốc Kiệt
  202: { "Toán học": 6, "Vật lí": 5.3, "Sinh học": 3.2, "Ngữ văn": 4.5, "Lịch sử": 4.8, "Địa lí": 6, "Giáo dục kinh tế và pháp luật": 7.3 }, // Võ Văn Kiệt
  203: { "Toán học": 4.8, "Vật lí": 4.9, "Sinh học": 3.2, "Ngữ văn": 7, "Lịch sử": 6, "Địa lí": 8.3, "Giáo dục kinh tế và pháp luật": 7 }, // Võ Thị Ngọc Linh
  204: { "Toán học": 3.3, "Vật lí": 4.9, "Sinh học": 3.2, "Ngữ văn": 3.3, "Lịch sử": 5, "Địa lí": 3.8, "Giáo dục kinh tế và pháp luật": 5 }, // Điêu Hoài Luân
  205: { "Toán học": 3.3, "Vật lí": 3.6, "Sinh học": 3, "Ngữ văn": 2.8, "Lịch sử": 6.3, "Địa lí": 5, "Giáo dục kinh tế và pháp luật": 5.9 }, // Hồ Tấn Lượng
  206: { "Toán học": 5.3, "Vật lí": 6, "Sinh học": 4.6, "Ngữ văn": 4.5, "Lịch sử": 8, "Địa lí": 8.8, "Giáo dục kinh tế và pháp luật": 7 }, // Nguyễn Thị Triệu My
  207: { "Toán học": 4.3, "Vật lí": 4.4, "Sinh học": 3.9, "Ngữ văn": 5.3, "Lịch sử": 5.5, "Địa lí": 5.3, "Giáo dục kinh tế và pháp luật": 6.3 }, // Nguyễn Thị Thúy Ngân
  208: { "Toán học": 4.1, "Vật lí": 5, "Sinh học": 3.9, "Ngữ văn": 5, "Lịch sử": 4.5, "Địa lí": 4, "Giáo dục kinh tế và pháp luật": 5.1 }, // Nguyễn Xuân Nghi
  209: { "Toán học": 3.7, "Vật lí": 3.4, "Sinh học": 2.5, "Ngữ văn": 4.3, "Lịch sử": 4.3, "Địa lí": 2.7, "Giáo dục kinh tế và pháp luật": 4.3 }, // Võ Thị Mỹ Nhung
  210: { "Toán học": 6, "Vật lí": 4.1, "Sinh học": 3.8, "Ngữ văn": 4.3, "Lịch sử": 6.3, "Địa lí": 6.6, "Giáo dục kinh tế và pháp luật": 6.8 }, // Lê Thị Quỳnh Như
  211: { "Toán học": 4.9, "Vật lí": 4.6, "Sinh học": 2.9, "Ngữ văn": 5.3, "Lịch sử": 5.3, "Địa lí": 6.8, "Giáo dục kinh tế và pháp luật": 7 }, // Nguyễn Thị Quỳnh Như
  212: { "Toán học": 4, "Vật lí": 3, "Sinh học": 2.2, "Ngữ văn": 3.8, "Lịch sử": 4.8, "Địa lí": 5.8, "Giáo dục kinh tế và pháp luật": 5.5 }, // Hồ Công Nhựt
  213: { "Toán học": 5.8, "Vật lí": 3.9, "Sinh học": 2.4, "Ngữ văn": 2.8, "Lịch sử": 6.8, "Địa lí": 5.5, "Giáo dục kinh tế và pháp luật": 6.8 }, // Nguyễn Lương Minh Nhựt
  214: { "Toán học": 5.3, "Vật lí": 4.6, "Sinh học": 2.9, "Ngữ văn": 5.8, "Lịch sử": 6, "Địa lí": 6, "Giáo dục kinh tế và pháp luật": 6.5 }, // Nguyễn Thị Kiều Oanh
  215: { "Toán học": 3.3, "Vật lí": 5.6, "Sinh học": 3.1, "Ngữ văn": 1.8, "Lịch sử": 5.5, "Địa lí": 5.5, "Giáo dục kinh tế và pháp luật": 5.8 }, // Lê Thị Mỹ Phương
  216: { "Toán học": 4.3, "Vật lí": 5, "Sinh học": 4.6, "Ngữ văn": 6.8, "Lịch sử": 7.8, "Địa lí": 5.3, "Giáo dục kinh tế và pháp luật": 6.3 }, // Bùi Thị Như Quỳnh
  217: { "Toán học": 4.8, "Vật lí": 4.1, "Sinh học": 3.6, "Ngữ văn": 5, "Lịch sử": 6.3, "Địa lí": 5.3, "Giáo dục kinh tế và pháp luật": 4.5 }, // Nguyễn Như Quỳnh
  218: { "Toán học": 7, "Vật lí": 5.5, "Sinh học": 4.8, "Ngữ văn": 7.8, "Lịch sử": 8.8, "Địa lí": 8.8, "Giáo dục kinh tế và pháp luật": 7.6 }, // Võ Thùy Mai Thanh
  219: { "Toán học": 5, "Vật lí": 6.3, "Sinh học": 2.2, "Ngữ văn": 3.5, "Lịch sử": 6.3, "Địa lí": 4.8, "Giáo dục kinh tế và pháp luật": 6.1 }, // Thái Gia Thiện
  220: { "Toán học": 5, "Sinh học": 2.9, "Ngữ văn": 5.3, "Lịch sử": 7, "Địa lí": 7, "Giáo dục kinh tế và pháp luật": 7.8 }, // Nguyễn Quốc Thịnh
  221: { "Toán học": 3.8, "Vật lí": 4, "Sinh học": 3.1, "Ngữ văn": 5, "Lịch sử": 6, "Địa lí": 5.3, "Giáo dục kinh tế và pháp luật": 5.9 }, // Nguyễn Thị Thúy
  222: { "Toán học": 3.6, "Vật lí": 6.2, "Sinh học": 4, "Ngữ văn": 4, "Lịch sử": 5.8, "Địa lí": 5.3, "Giáo dục kinh tế và pháp luật": 5.9 }, // Trần Trung Tính
  223: { "Toán học": 5.3, "Vật lí": 3.6, "Sinh học": 1.8, "Ngữ văn": 4, "Lịch sử": 5.8, "Địa lí": 4.4, "Giáo dục kinh tế và pháp luật": 6.3 }, // Đồng Tấn Toàn
  224: { "Toán học": 4.8, "Vật lí": 5.3, "Sinh học": 3.3, "Ngữ văn": 6.3, "Lịch sử": 5.3, "Địa lí": 6, "Giáo dục kinh tế và pháp luật": 6.3 }, // Đỗ Thị Bích Trâm
  225: { "Toán học": 3.5, "Vật lí": 4.9, "Sinh học": 3.2, "Ngữ văn": 5, "Lịch sử": 5, "Địa lí": 7.5, "Giáo dục kinh tế và pháp luật": 5.7 }, // Trần Thị Huyền Trân
  226: { "Toán học": 3.5, "Vật lí": 2.4, "Sinh học": 3.6, "Ngữ văn": 5.8, "Lịch sử": 6.3, "Địa lí": 6.3, "Giáo dục kinh tế và pháp luật": 6.8 }, // Trần Thị Thanh Trúc
  227: { "Toán học": 5, "Vật lí": 3.2, "Sinh học": 2.9, "Ngữ văn": 5.3, "Lịch sử": 6.5, "Địa lí": 6.5, "Giáo dục kinh tế và pháp luật": 5.9 }, // Văn Thị Phương Trúc
  228: { "Toán học": 4.3, "Vật lí": 3.6, "Sinh học": 2.2, "Ngữ văn": 4, "Lịch sử": 5.8, "Địa lí": 5, "Giáo dục kinh tế và pháp luật": 6.3 }, // Huỳnh Thị Cẩm Tú
  229: { "Toán học": 2.1, "Vật lí": 4, "Sinh học": 3.1, "Ngữ văn": 3, "Lịch sử": 6.5, "Địa lí": 5.8, "Giáo dục kinh tế và pháp luật": 5.3 }, // Lê Nguyễn Triệu Vi
  230: { "Toán học": 2.9, "Vật lí": 4.9, "Sinh học": 3.1, "Ngữ văn": 5.3, "Lịch sử": 6.8, "Địa lí": 6.3, "Giáo dục kinh tế và pháp luật": 5.8 }, // Trần Công Vinh
  231: { "Toán học": 2.4, "Vật lí": 3.5, "Sinh học": 3.6, "Ngữ văn": 5.3, "Lịch sử": 6, "Địa lí": 5.5, "Giáo dục kinh tế và pháp luật": 5.3 }, // Huỳnh Thúy Vy
  232: { "Toán học": 5, "Vật lí": 5.4, "Sinh học": 4, "Ngữ văn": 5.5, "Lịch sử": 7, "Địa lí": 5.5, "Giáo dục kinh tế và pháp luật": 7 }, // Trần Thị Thanh Vy
  233: { "Toán học": 3.4, "Vật lí": 3.5, "Sinh học": 2.7, "Ngữ văn": 4.5, "Lịch sử": 5.8, "Địa lí": 5.9, "Giáo dục kinh tế và pháp luật": 4.6 }, // Trần Thanh Xuân
  // 12A7
  234: { "Toán học": 5.6, "Vật lí": 4.5, "Sinh học": 3.1, "Ngữ văn": 4.8, "Lịch sử": 8, "Địa lí": 3.5, "Giáo dục kinh tế và pháp luật": 6.1 }, // Huỳnh Kỳ An
  235: { "Toán học": 3, "Vật lí": 3.8, "Sinh học": 3.4, "Ngữ văn": 2.5, "Lịch sử": 6.3, "Địa lí": 6.3, "Giáo dục kinh tế và pháp luật": 6.4 }, // Trần Thị Thúy An
  236: { "Toán học": 4.1, "Vật lí": 5.4, "Sinh học": 3.7, "Ngữ văn": 6.5, "Lịch sử": 8.3, "Địa lí": 6.5, "Giáo dục kinh tế và pháp luật": 7.5 }, // Nguyễn Quốc Anh
  237: { "Toán học": 4.6, "Vật lí": 3.7, "Sinh học": 3.6, "Ngữ văn": 3, "Lịch sử": 7, "Địa lí": 5, "Giáo dục kinh tế và pháp luật": 6.6 }, // Nguyễn Thị Đăng Châu
  238: { "Toán học": 4.4, "Vật lí": 3.5, "Sinh học": 2.9, "Ngữ văn": 2.8, "Lịch sử": 5.5, "Địa lí": 5.3, "Giáo dục kinh tế và pháp luật": 6.1 }, // La Thị Mỹ Chi
  239: { "Toán học": 2.6, "Vật lí": 3.1, "Sinh học": 2.6, "Ngữ văn": 3, "Lịch sử": 5.5, "Địa lí": 4.2, "Giáo dục kinh tế và pháp luật": 6.1 }, // Lê Hữu Có
  240: { "Toán học": 2.1, "Vật lí": 3.6, "Sinh học": 3.3, "Ngữ văn": 1.8, "Lịch sử": 5, "Địa lí": 4.8, "Giáo dục kinh tế và pháp luật": 7 }, // Trần Lê Doản
  241: { "Toán học": 4.5, "Vật lí": 3, "Sinh học": 2.4, "Ngữ văn": 6.5, "Lịch sử": 7.3, "Địa lí": 4.3, "Giáo dục kinh tế và pháp luật": 8.3 }, // Phạm Lê Hữu Duy
  242: { "Toán học": 3.5, "Vật lí": 3.9, "Sinh học": 2.3, "Ngữ văn": 3.8, "Lịch sử": 8, "Địa lí": 6.5, "Giáo dục kinh tế và pháp luật": 6.5 }, // Hồ Hải Đăng
  243: { "Toán học": 4.5, "Vật lí": 4.4, "Sinh học": 3.2, "Ngữ văn": 6, "Lịch sử": 7.3, "Địa lí": 6, "Giáo dục kinh tế và pháp luật": 6.5 }, // Lê Cao Điền
  244: { "Toán học": 3.9, "Vật lí": 3.6, "Sinh học": 2.9, "Ngữ văn": 4.3, "Lịch sử": 5.5, "Địa lí": 5.5, "Giáo dục kinh tế và pháp luật": 5.8 }, // Trần Tú Đoan
  245: { "Toán học": 5, "Vật lí": 5.4, "Sinh học": 3.6, "Ngữ văn": 5.5, "Lịch sử": 8, "Địa lí": 9.8, "Giáo dục kinh tế và pháp luật": 5.7 }, // Lê Minh Hiếu
  246: { "Toán học": 6.3, "Vật lí": 3.6, "Sinh học": 5.1, "Ngữ văn": 6.3, "Lịch sử": 6.5, "Địa lí": 8, "Giáo dục kinh tế và pháp luật": 6.2 }, // Trần Thị Ngọc Hoa
  247: { "Toán học": 4.9, "Vật lí": 6.3, "Sinh học": 4.8, "Ngữ văn": 6.5, "Lịch sử": 8.5, "Địa lí": 7.3, "Giáo dục kinh tế và pháp luật": 5.7 }, // Đặng Minh Hoàn
  248: { "Toán học": 5.3, "Vật lí": 5.8, "Sinh học": 3.5, "Ngữ văn": 5, "Lịch sử": 8.5, "Địa lí": 6.8, "Giáo dục kinh tế và pháp luật": 7.8 }, // Nguyễn Ngọc Huy
  249: { "Toán học": 2.6, "Vật lí": 3.8, "Sinh học": 3.4, "Ngữ văn": 4.3, "Lịch sử": 5, "Địa lí": 5.3, "Giáo dục kinh tế và pháp luật": 5.8 }, // Đỗ Quốc Hưng
  250: { "Toán học": 5.5, "Vật lí": 2.7, "Sinh học": 4.3, "Ngữ văn": 4.3, "Lịch sử": 7.5, "Địa lí": 6.5, "Giáo dục kinh tế và pháp luật": 8 }, // Nguyễn Minh Kha
  251: { "Toán học": 5.3, "Vật lí": 5.5, "Sinh học": 4.6, "Ngữ văn": 4.3, "Lịch sử": 8, "Địa lí": 7, "Giáo dục kinh tế và pháp luật": 6.5 }, // Nguyễn Minh Kha
  252: { "Toán học": 6.8, "Vật lí": 5.5, "Sinh học": 3.4, "Ngữ văn": 6.3, "Lịch sử": 7.3, "Địa lí": 5.3, "Giáo dục kinh tế và pháp luật": 6.8 }, // Trần Quốc Khải
  253: { "Toán học": 4.4, "Vật lí": 5.1, "Sinh học": 3.4, "Ngữ văn": 4, "Lịch sử": 6.5, "Địa lí": 8, "Giáo dục kinh tế và pháp luật": 5.6 }, // Phan Chấn Khang
  254: { "Toán học": 4.8, "Vật lí": 3.8, "Sinh học": 2.8, "Ngữ văn": 4.3, "Lịch sử": 5, "Địa lí": 4, "Giáo dục kinh tế và pháp luật": 5.8 }, // Huỳnh Kim Khánh
  255: { "Toán học": 3.3, "Vật lí": 4, "Sinh học": 1.5, "Ngữ văn": 5.8, "Lịch sử": 6.3, "Địa lí": 6.3, "Giáo dục kinh tế và pháp luật": 5.9 }, // Hồ Trung Kiên
  256: { "Toán học": 2.9, "Vật lí": 3.4, "Sinh học": 3.9, "Ngữ văn": 4.5, "Lịch sử": 4.8, "Địa lí": 5, "Giáo dục kinh tế và pháp luật": 6.3 }, // Đinh Quốc Long
  257: { "Toán học": 3.3, "Vật lí": 3.4, "Sinh học": 4.3, "Ngữ văn": 5.8, "Lịch sử": 6.8, "Địa lí": 6.3, "Giáo dục kinh tế và pháp luật": 5.5 }, // Trần Văn Long
  258: { "Toán học": 5, "Vật lí": 4.4, "Sinh học": 4, "Ngữ văn": 5, "Lịch sử": 6.5, "Địa lí": 7, "Giáo dục kinh tế và pháp luật": 6.6 }, // Võ Hoàng Long
  259: { "Toán học": 3.5, "Vật lí": 3, "Sinh học": 3, "Ngữ văn": 1.8, "Lịch sử": 5.3, "Địa lí": 5.5, "Giáo dục kinh tế và pháp luật": 5 }, // Nguyễn Thị Ngọc Mi
  260: { "Toán học": 5, "Vật lí": 9, "Sinh học": 4.3, "Ngữ văn": 4.5, "Lịch sử": 8.3, "Địa lí": 8.8, "Giáo dục kinh tế và pháp luật": 8.3 }, // Võ Anh Nam
  261: { "Toán học": 4.5, "Vật lí": 3.8, "Sinh học": 3.2, "Ngữ văn": 5.8, "Lịch sử": 6.5, "Địa lí": 6, "Giáo dục kinh tế và pháp luật": 5.9 }, // Lê Trần Nguyên Ngô
  262: { "Toán học": 2.6, "Vật lí": 5, "Sinh học": 3.4, "Ngữ văn": 2.5, "Lịch sử": 6.3, "Địa lí": 4.8, "Giáo dục kinh tế và pháp luật": 6.3 }, // Phạm Hoàng Nguyên
  263: { "Toán học": 3.9, "Vật lí": 3.1, "Sinh học": 3.2, "Ngữ văn": 4, "Lịch sử": 5, "Địa lí": 3.4, "Giáo dục kinh tế và pháp luật": 6.8 }, // Trần Thị Mỹ Nhung
  264: { "Toán học": 3.3, "Vật lí": 4.3, "Sinh học": 3.5, "Ngữ văn": 5.5, "Lịch sử": 6.3, "Địa lí": 7.8, "Giáo dục kinh tế và pháp luật": 5.9 }, // Đặng Yến Như
  265: { "Toán học": 5.4, "Vật lí": 7.3, "Sinh học": 4, "Ngữ văn": 5, "Lịch sử": 7.8, "Địa lí": 8, "Giáo dục kinh tế và pháp luật": 6.3 }, // Trịnh Minh Phát
  266: { "Toán học": 3.9, "Vật lí": 4.6, "Sinh học": 3, "Ngữ văn": 3.5, "Lịch sử": 4.8, "Địa lí": 6.3, "Giáo dục kinh tế và pháp luật": 5.6 }, // Trần Minh Phi
  267: { "Toán học": 5.3, "Vật lí": 3.3, "Sinh học": 3.4, "Ngữ văn": 3.8, "Lịch sử": 6.5, "Địa lí": 7, "Giáo dục kinh tế và pháp luật": 6.8 }, // Dương Nguyễn Thiên Phúc
  268: { "Toán học": 5, "Vật lí": 3.5, "Sinh học": 1.8, "Ngữ văn": 5.8, "Lịch sử": 6.5, "Địa lí": 5.8, "Giáo dục kinh tế và pháp luật": 6.3 }, // Trần Thị Kim Quyên
  269: { "Toán học": 4, "Vật lí": 4, "Sinh học": 3.9, "Ngữ văn": 6, "Lịch sử": 6.3, "Địa lí": 6.5, "Giáo dục kinh tế và pháp luật": 7 }, // Bùi Thị Như Quỳnh
  270: { "Toán học": 4.5, "Vật lí": 4.1, "Sinh học": 3.9, "Ngữ văn": 3.5, "Lịch sử": 5, "Địa lí": 5.8, "Giáo dục kinh tế và pháp luật": 5.7 }, // Nguyễn Thị Thanh Thảo
  271: { "Toán học": 4.8, "Vật lí": 6.5, "Sinh học": 2.1, "Ngữ văn": 3.3, "Lịch sử": 6, "Địa lí": 6.3, "Giáo dục kinh tế và pháp luật": 6.9 }, // Cao Thị Kim Toán
  272: { "Toán học": 3.3, "Vật lí": 4.2, "Sinh học": 3.4, "Ngữ văn": 3.5, "Lịch sử": 6.5, "Địa lí": 4.8, "Giáo dục kinh tế và pháp luật": 7.3 }, // Đặng Quốc Tới
  273: { "Toán học": 5.3, "Vật lí": 6.4, "Sinh học": 3.3, "Ngữ văn": 5.5, "Lịch sử": 8.3, "Địa lí": 6.8, "Giáo dục kinh tế và pháp luật": 6.8 }, // Nguyễn Minh Tường
  274: { "Toán học": 2.8, "Vật lí": 5.1, "Sinh học": 2.8, "Ngữ văn": 3.8, "Lịch sử": 5.8, "Địa lí": 4.3, "Giáo dục kinh tế và pháp luật": 4.5 }, // Lê Bắc Việt
  275: { "Toán học": 4.5, "Vật lí": 4.9, "Sinh học": 3.5, "Ngữ văn": 6, "Lịch sử": 7.3, "Địa lí": 5.8, "Giáo dục kinh tế và pháp luật": 7.5 }, // Bùi Nguyễn Tường Vy
  276: { "Toán học": 3.4, "Vật lí": 3.5, "Sinh học": 3.1, "Ngữ văn": 4.3, "Lịch sử": 7.3, "Địa lí": 7.5, "Giáo dục kinh tế và pháp luật": 6.9 }, // Lê Thị Kim Xuyến
  // 12A8
  277: { "Toán học": 6, "Vật lí": 6, "Hóa học": 6, "Sinh học": 4.6, "Tin học": 8, "Ngữ văn": 4.5, "Lịch sử": 8.8 }, // Nguyễn Lưu Khánh An
  278: { "Toán học": 4.4, "Vật lí": 5, "Hóa học": 4.5, "Sinh học": 3.3, "Tin học": 6, "Ngữ văn": 4.3, "Lịch sử": 5 }, // Nguyễn Thị Tuyết Băng
  279: { "Toán học": 3, "Vật lí": 4.5, "Hóa học": 4, "Sinh học": 2.6, "Tin học": 6.8, "Ngữ văn": 4, "Lịch sử": 8.8 }, // Mã Thành Công
  280: { "Toán học": 6.3, "Vật lí": 5.3, "Hóa học": 6.5, "Sinh học": 3.9, "Tin học": 6.8, "Ngữ văn": 5, "Lịch sử": 9.3 }, // Nguyễn Công Danh
  281: { "Toán học": 3.9, "Vật lí": 5, "Hóa học": 4.4, "Sinh học": 4, "Tin học": 6, "Ngữ văn": 3.5, "Lịch sử": 8.5 }, // Nguyễn Trường Duy
  282: { "Toán học": 2.5, "Vật lí": 3.5, "Hóa học": 3.1, "Sinh học": 3.4, "Tin học": 5.8, "Ngữ văn": 4, "Lịch sử": 6.8 }, // Võ Trần Quang Đăng
  283: { "Toán học": 3, "Vật lí": 0, "Hóa học": 3.3, "Sinh học": 3.3, "Tin học": 3.5, "Ngữ văn": 3.3, "Lịch sử": 6.8 }, // Võ Nhơn Hậu
  284: { "Toán học": 4, "Vật lí": 5.9, "Hóa học": 3.4, "Sinh học": 3.7, "Tin học": 5.5, "Ngữ văn": 5.3, "Lịch sử": 7.3 }, // Nguyễn Minh Hiển
  285: { "Toán học": 6, "Vật lí": 7.3, "Hóa học": 5.4, "Sinh học": 3.9, "Tin học": 7.3, "Ngữ văn": 2.5, "Lịch sử": 8.5 }, // Nguyễn Huy Hoàng
  286: { "Toán học": 4.3, "Vật lí": 4.8, "Hóa học": 2.6, "Sinh học": 2.6, "Tin học": 4, "Ngữ văn": 3.3, "Lịch sử": 3.3 }, // Diếp Minh Huân
  287: { "Toán học": 5.5, "Vật lí": 4.3, "Hóa học": 4.1, "Sinh học": 3.4, "Tin học": 6.8, "Ngữ văn": 3.5, "Lịch sử": 4.5 }, // Vũ Nguyễn Phi Hùng
  288: { "Toán học": 4.8, "Vật lí": 4.4, "Hóa học": 3.3, "Sinh học": 4.5, "Tin học": 5.5, "Ngữ văn": 3, "Lịch sử": 5.3 }, // Thái Phạm Hữu Huy
  289: { "Toán học": 5.5, "Vật lí": 3, "Hóa học": 4.3, "Sinh học": 4.4, "Tin học": 3, "Ngữ văn": 4, "Lịch sử": 7 }, // Trần Quang Huy
  290: { "Toán học": 2.6, "Vật lí": 4, "Hóa học": 3.5, "Sinh học": 2.2, "Tin học": 4, "Ngữ văn": 4.5, "Lịch sử": 5.8 }, // Nguyễn Trần Xuân Khôi
  291: { "Toán học": 3.5, "Vật lí": 4, "Hóa học": 3.5, "Sinh học": 3.6, "Tin học": 6.8, "Ngữ văn": 3, "Lịch sử": 6.5 }, // Trần Phước Lập
  292: { "Toán học": 2.8, "Vật lí": 4.4, "Hóa học": 3.4, "Sinh học": 3.9, "Tin học": 4, "Ngữ văn": 3.3, "Lịch sử": 5.3 }, // Hoàng Nguyễn Phi Long
  293: { "Toán học": 4.6, "Vật lí": 5.4, "Hóa học": 7.3, "Sinh học": 5.5, "Tin học": 7.5, "Ngữ văn": 4.3, "Lịch sử": 7.8 }, // Nguyễn Trung Nam
  294: { "Toán học": 7, "Vật lí": 6.5, "Hóa học": 6.9, "Sinh học": 3.2, "Tin học": 7.5, "Ngữ văn": 5.3, "Lịch sử": 7 }, // Trần Thị Yến Ngọc
  295: { "Toán học": 4.8, "Vật lí": 3.3, "Hóa học": 5, "Sinh học": 2.4, "Tin học": 6.8, "Ngữ văn": 3.5, "Lịch sử": 8.3 }, // Lê Minh Nguyễn
  296: { "Toán học": 4.5, "Vật lí": 4.1, "Hóa học": 4.9, "Sinh học": 4.8, "Tin học": 7, "Ngữ văn": 5.8, "Lịch sử": 5.3 }, // Phan Thị Thanh Nhã
  297: { "Toán học": 3.8, "Vật lí": 3.1, "Hóa học": 4.8, "Sinh học": 4.3, "Tin học": 7, "Ngữ văn": 5.5, "Lịch sử": 4 }, // Nguyễn Vũ Thảo Oanh
  298: { "Toán học": 3.5, "Vật lí": 4.4, "Hóa học": 2.6, "Sinh học": 2.8, "Tin học": 6.3, "Ngữ văn": 2.5, "Lịch sử": 5.8 }, // Võ Hồng Phi
  299: { "Toán học": 4.3, "Vật lí": 3.1, "Hóa học": 3.5, "Sinh học": 2.4, "Tin học": 3.3, "Ngữ văn": 4, "Lịch sử": 6.3 }, // Nguyễn Hoàng Trọng Phúc
  300: { "Toán học": 4.4, "Vật lí": 5.6, "Hóa học": 3.8, "Sinh học": 3.1, "Tin học": 5.8, "Ngữ văn": 5.3, "Lịch sử": 6.8 }, // Huỳnh Tứ Quí
  301: { "Toán học": 3, "Vật lí": 5.1, "Hóa học": 7.5, "Sinh học": 3.4, "Tin học": 5, "Ngữ văn": 5, "Lịch sử": 6.8 }, // Lê Minh Quy
  302: { "Toán học": 2.8, "Vật lí": 4.1, "Hóa học": 5.5, "Sinh học": 4.4, "Tin học": 6, "Ngữ văn": 3.8, "Lịch sử": 5 }, // Trần Nhựt Tâm
  303: { "Toán học": 6, "Vật lí": 6.8, "Hóa học": 6.5, "Sinh học": 8, "Tin học": 7.5, "Ngữ văn": 5.5, "Lịch sử": 9 }, // Nguyễn Tiến Nhựt Thanh
  304: { "Toán học": 3.5, "Vật lí": 3.6, "Hóa học": 5.1, "Sinh học": 7.5, "Tin học": 5.5, "Ngữ văn": 5.3, "Lịch sử": 6 }, // Nguyễn Bá Thành
  305: { "Toán học": 4, "Vật lí": 4, "Hóa học": 6.8, "Sinh học": 8, "Tin học": 6.5, "Ngữ văn": 3.5, "Lịch sử": 3.3 }, // Nguyễn Thị Bích Thảo
  306: { "Toán học": 5.3, "Vật lí": 4.6, "Hóa học": 5.9, "Sinh học": 4.4, "Tin học": 8.8, "Ngữ văn": 5.5, "Lịch sử": 8 }, // Đỗ Thị Yến Thi
  307: { "Toán học": 6.3, "Vật lí": 4.6, "Hóa học": 4.3, "Sinh học": 3.9, "Tin học": 6.5, "Ngữ văn": 5.3, "Lịch sử": 7.8 }, // Lê Trường Thọ
  308: { "Toán học": 4.5, "Vật lí": 7.8, "Hóa học": 7.5, "Sinh học": 4, "Tin học": 3.8, "Ngữ văn": 4, "Lịch sử": 6.5 }, // Nguyễn Thị Bảo Thy
  309: { "Toán học": 4.3, "Vật lí": 4.8, "Hóa học": 5, "Sinh học": 5, "Tin học": 6.8, "Ngữ văn": 4.5, "Lịch sử": 8.3 }, // Lê Hữu Trọng
  310: { "Toán học": 4.3, "Vật lí": 2, "Hóa học": 2.4, "Sinh học": 2.1, "Tin học": 5.3, "Ngữ văn": 3.5, "Lịch sử": 3.5 }, // Nguyễn Anh Tuấn
  // 12A9
  311: { "Toán học": 3.5, "Vật lí": 5.1, "Hóa học": 3.2, "Sinh học": 4.3, "Tin học": 6.8, "Ngữ văn": 4.8, "Lịch sử": 7.3 }, // Nguyễn Ngọc Lan Anh
  312: { "Toán học": 4.3, "Vật lí": 2.2, "Hóa học": 2.4, "Sinh học": 2.3, "Tin học": 5.5, "Ngữ văn": 2.5, "Lịch sử": 5 }, // Lê Hoài Bảo
  313: { "Toán học": 5.5, "Vật lí": 3.6, "Hóa học": 3.3, "Sinh học": 3.6, "Tin học": 5.3, "Ngữ văn": 5.5, "Lịch sử": 8.8 }, // Lê Nguyễn Thế Danh
  314: { "Toán học": 2.1, "Vật lí": 4.4, "Hóa học": 3, "Sinh học": 3.4, "Tin học": 3.8, "Ngữ văn": 3, "Lịch sử": 7.5 }, // Lê Hữu Đạt
  315: { "Toán học": 6.8, "Vật lí": 3.7, "Hóa học": 3.6, "Sinh học": 3.7, "Tin học": 6.8, "Ngữ văn": 5.3, "Lịch sử": 6.8 }, // Trần Chí Đạt
  316: { "Toán học": 3.2, "Vật lí": 2.6, "Hóa học": 1.9, "Sinh học": 3, "Tin học": 4.8, "Ngữ văn": 3.5, "Lịch sử": 5 }, // Phạm Nhựt Đăng
  317: { "Toán học": 3.6, "Vật lí": 5.8, "Hóa học": 4.5, "Sinh học": 3.5, "Tin học": 5.8, "Ngữ văn": 4.5, "Lịch sử": 8 }, // Huỳnh Ngọc Phương Em
  318: { "Toán học": 5.3, "Vật lí": 9.3, "Hóa học": 8, "Sinh học": 4.3, "Tin học": 8, "Ngữ văn": 3.8, "Lịch sử": 7 }, // Võ Đặng Trường Giang
  319: { "Toán học": 5, "Vật lí": 4.3, "Hóa học": 3.7, "Sinh học": 3.6, "Tin học": 2.8, "Ngữ văn": 2.5, "Lịch sử": 8.3 }, // Phan Thanh Hải
  320: { "Toán học": 4.5, "Vật lí": 4.5, "Hóa học": 3.7, "Sinh học": 4.3, "Tin học": 6.3, "Ngữ văn": 5.3, "Lịch sử": 7.8 }, // Phạm Nhựt Huy
  321: { "Toán học": 2.9, "Vật lí": 5.5, "Hóa học": 4.3, "Sinh học": 4.5, "Tin học": 4.8, "Ngữ văn": 4, "Lịch sử": 6.3 }, // Nguyễn Thị Xuân Hương
  322: { "Toán học": 4.3, "Vật lí": 4.5, "Hóa học": 4.1, "Sinh học": 4.3, "Tin học": 6, "Ngữ văn": 6, "Lịch sử": 6 }, // Đồng Nguyễn Minh Kha
  323: { "Toán học": 4, "Vật lí": 3.5, "Hóa học": 3.3, "Sinh học": 2.5, "Tin học": 5, "Ngữ văn": 2, "Lịch sử": 4.5 }, // Lê Minh Kiên
  324: { "Toán học": 5.5, "Vật lí": 8, "Hóa học": 6.3, "Sinh học": 5.3, "Tin học": 8.3, "Ngữ văn": 6, "Lịch sử": 8.8 }, // Nguyễn Lê Thanh Kim
  325: { "Toán học": 5.8, "Vật lí": 5, "Hóa học": 4.9, "Sinh học": 4, "Tin học": 5.5, "Ngữ văn": 5, "Lịch sử": 6 }, // Nguyễn Tấn Lộc
  326: { "Toán học": 5, "Vật lí": 5.3, "Hóa học": 3.2, "Sinh học": 3.4, "Tin học": 6, "Ngữ văn": 4, "Lịch sử": 9 }, // Hồ Duy Mạnh
  327: { "Toán học": 5.8, "Vật lí": 5.1, "Hóa học": 2.6, "Sinh học": 3.6, "Tin học": 6, "Ngữ văn": 4.3, "Lịch sử": 6.3 }, // Nguyễn Duy Minh
  328: { "Toán học": 3, "Vật lí": 4, "Hóa học": 3.6, "Sinh học": 2.8, "Tin học": 4, "Ngữ văn": 3.8, "Lịch sử": 6.3 }, // Võ Văn Nên
  329: { "Toán học": 4.2, "Vật lí": 5.3, "Hóa học": 3.8, "Sinh học": 3.8, "Tin học": 6.8, "Ngữ văn": 4, "Lịch sử": 6.3 }, // Lưu Văn Ngà
  330: { "Toán học": 4, "Vật lí": 3.3, "Hóa học": 2.9, "Sinh học": 3.3, "Tin học": 4.8, "Ngữ văn": 4.3, "Lịch sử": 5.5 }, // Lê Hồng Ngân
  331: { "Toán học": 4.3, "Vật lí": 4.5, "Hóa học": 3.6, "Sinh học": 3.3, "Tin học": 5.3, "Ngữ văn": 4.5, "Lịch sử": 5.5 }, // Nguyễn Trần Cao Nhã
  332: { "Toán học": 5.3, "Vật lí": 3.8, "Hóa học": 6.3, "Sinh học": 3.2, "Tin học": 5.5, "Ngữ văn": 6, "Lịch sử": 6.5 }, // Nguyễn Thị Ý Nhi
  333: { "Toán học": 4.1, "Vật lí": 2.4, "Hóa học": 3.6, "Sinh học": 3.3, "Tin học": 4.5, "Ngữ văn": 5, "Lịch sử": 8.5 }, // Lê Thị Quỳnh Như
  334: { "Toán học": 4.8, "Vật lí": 4.7, "Hóa học": 3.9, "Sinh học": 3.4, "Tin học": 4.5, "Ngữ văn": 3.3, "Lịch sử": 4.5 }, // Trần Hữu Phát
  335: { "Toán học": 3.3, "Vật lí": 4.4, "Hóa học": 3, "Sinh học": 1.5, "Tin học": 4.8, "Ngữ văn": 4.5, "Lịch sử": 5 }, // Nguyễn Hoàng Phi
  336: { "Toán học": 3.9, "Vật lí": 4.5, "Hóa học": 4.3, "Sinh học": 3.4, "Tin học": 4.8, "Ngữ văn": 3.5, "Lịch sử": 6.8 }, // Lê Minh Phương
  337: { "Toán học": 4, "Vật lí": 4.6, "Hóa học": 6.3, "Sinh học": 7.8, "Tin học": 5, "Ngữ văn": 3.5, "Lịch sử": 6 }, // Dương Quốc Siêu
  338: { "Toán học": 7.3, "Vật lí": 8, "Hóa học": 8, "Sinh học": 4.5, "Tin học": 5, "Ngữ văn": 4, "Lịch sử": 6.8 }, // Võ Nguyễn Minh Thư
  339: { "Toán học": 1.7, "Vật lí": 3.9, "Hóa học": 4.3, "Sinh học": 2.2, "Tin học": 3, "Ngữ văn": 5.3, "Lịch sử": 5.5 }, // Nguyễn Thị Huyền Trân
  340: { "Toán học": 4.3, "Vật lí": 6.3, "Hóa học": 8.8, "Sinh học": 5.1, "Tin học": 7.8, "Ngữ văn": 5.3, "Lịch sử": 9 }, // Nguyễn Thị Thanh Trúc
  341: { "Toán học": 3.5, "Vật lí": 3.4, "Hóa học": 5, "Sinh học": 3.5, "Tin học": 4.5, "Ngữ văn": 3.8, "Lịch sử": 5.8 }, // Nguyễn Đặng Thanh Tuyền
  342: { "Toán học": 4.3, "Vật lí": 3.7, "Hóa học": 2.5, "Sinh học": 5.4, "Tin học": 4.3, "Ngữ văn": 2, "Lịch sử": 5.3 }, // Bùi Huỳnh Vy
  343: { "Toán học": 5.4, "Vật lí": 5.5, "Hóa học": 9.5, "Sinh học": 3.7, "Tin học": 6, "Ngữ văn": 6.3, "Lịch sử": 6.5 }, // Nguyễn Lê Như Ý
  344: { "Toán học": 4, "Vật lí": 4.9, "Hóa học": 3.8, "Sinh học": 2.5, "Tin học": 5, "Ngữ văn": 3.5, "Lịch sử": 5.5 }, // Nguyễn Lê Phương Ý
  // 12A10
  345: { "Toán học": 4.4, "Hóa học": 3.5, "Tin học": 5.8, "Ngữ văn": 3.8, "Lịch sử": 5.5, "Địa lí": 4.5, "Công nghệ": 6.3 }, // Bùi Thế Anh
  346: { "Toán học": 4.5, "Hóa học": 4, "Tin học": 6.5, "Ngữ văn": 3.3, "Lịch sử": 5.5, "Địa lí": 4.8, "Công nghệ": 6 }, // Bùi Thị Quỳnh Anh
  347: { "Toán học": 6.3, "Hóa học": 6.3, "Tin học": 8.5, "Ngữ văn": 7.5, "Lịch sử": 9.3, "Địa lí": 8.8, "Công nghệ": 10 }, // Nguyễn Thị Hồng Anh
  348: { "Toán học": 4.5, "Hóa học": 3.1, "Tin học": 4, "Ngữ văn": 5, "Lịch sử": 5.3, "Địa lí": 5.5, "Công nghệ": 7.8 }, // Lê Công Bằng
  349: { "Toán học": 6.3, "Hóa học": 3.1, "Tin học": 6, "Ngữ văn": 5, "Lịch sử": 5, "Địa lí": 7.1, "Công nghệ": 8.8 }, // Trần Nguyễn Duy Cảnh
  350: { "Toán học": 5, "Hóa học": 4.3, "Tin học": 6.3, "Ngữ văn": 3.3, "Lịch sử": 6.5, "Địa lí": 5.9, "Công nghệ": 6.5 }, // Lê Nguyễn Phú Cường
  351: { "Toán học": 4, "Hóa học": 3.5, "Tin học": 6.3, "Ngữ văn": 7.5, "Lịch sử": 7.3, "Địa lí": 5.8, "Công nghệ": 7.8 }, // Phạm Khánh Duy
  352: { "Toán học": 3.1, "Hóa học": 3.3, "Tin học": 4.8, "Ngữ văn": 5.8, "Lịch sử": 4.5, "Địa lí": 6, "Công nghệ": 7.5 }, // Lương Quốc Đạt
  353: { "Toán học": 2.4, "Hóa học": 4, "Tin học": 7.3, "Ngữ văn": 5, "Lịch sử": 4.8, "Địa lí": 4.8, "Công nghệ": 8.8 }, // Phạm Diệp Minh Đăng
  354: { "Toán học": 3.1, "Hóa học": 1.9, "Tin học": 4.3, "Ngữ văn": 3.5, "Lịch sử": 8, "Địa lí": 6.5, "Công nghệ": 7.8 }, // Đỗ Triệu Đô
  355: { "Toán học": 3.5, "Hóa học": 3.2, "Tin học": 5.8, "Ngữ văn": 6, "Lịch sử": 6, "Địa lí": 6, "Công nghệ": 6.8 }, // Lê Hương Giang
  356: { "Toán học": 4.3, "Hóa học": 3.9, "Tin học": 8.8, "Ngữ văn": 6.5, "Lịch sử": 7, "Địa lí": 8, "Công nghệ": 6.8 }, // Trần Thị Mỹ Hạnh
  357: { "Toán học": 3, "Hóa học": 3.5, "Tin học": 5.8, "Ngữ văn": 4.3, "Lịch sử": 5, "Địa lí": 5.3, "Công nghệ": 6 }, // Lê Quang Hiếu Hiên
  358: { "Toán học": 5.1, "Hóa học": 3.7, "Tin học": 7.8, "Ngữ văn": 5.3, "Lịch sử": 5, "Địa lí": 5, "Công nghệ": 9 }, // Nguyễn Tấn Kha
  359: { "Toán học": 3.8, "Hóa học": 5.4, "Tin học": 7.8, "Ngữ văn": 6.5, "Lịch sử": 8.8, "Địa lí": 5.8, "Công nghệ": 8 }, // Phạm Duy Kha
  360: { "Toán học": 3.6, "Hóa học": 3.8, "Tin học": 8, "Ngữ văn": 4.5, "Lịch sử": 5.5, "Địa lí": 6.3, "Công nghệ": 7.8 }, // Trần Đăng Khoa
  361: { "Toán học": 4.8, "Hóa học": 4.6, "Tin học": 8.3, "Ngữ văn": 4.5, "Lịch sử": 6.8, "Địa lí": 6.5, "Công nghệ": 9.5 }, // Nguyễn Đăng Khôi
  362: { "Toán học": 4.5, "Hóa học": 4.1, "Tin học": 6.3, "Ngữ văn": 6, "Lịch sử": 6.3, "Địa lí": 5, "Công nghệ": 7.8 }, // Trần Đăng Khôi
  363: { "Toán học": 3.3, "Hóa học": 3, "Tin học": 5.8, "Ngữ văn": 6, "Lịch sử": 7.3, "Địa lí": 4.9, "Công nghệ": 6.8 }, // Lê Anh Kiệt
  364: { "Toán học": 3.3, "Hóa học": 2.4, "Tin học": 5, "Ngữ văn": 5.5, "Lịch sử": 6.3, "Địa lí": 5.3, "Công nghệ": 6.5 }, // Lê Quốc Kiệt
  365: { "Toán học": 3.4, "Hóa học": 3.4, "Tin học": 5.8, "Ngữ văn": 4, "Lịch sử": 5.3, "Địa lí": 3.7, "Công nghệ": 6.5 }, // Châu Lê Trà My
  366: { "Toán học": 4.8, "Hóa học": 4.9, "Tin học": 5.8, "Ngữ văn": 3.5, "Lịch sử": 6.3, "Địa lí": 6, "Công nghệ": 7 }, // Nguyễn Thị Trà My
  367: { "Toán học": 5.3, "Hóa học": 4.1, "Tin học": 8.5, "Ngữ văn": 6, "Lịch sử": 7.5, "Địa lí": 5.3, "Công nghệ": 9 }, // Phan Thị Yến Nhi
  368: { "Toán học": 2.8, "Hóa học": 2.9, "Tin học": 5.3, "Ngữ văn": 4.5, "Lịch sử": 5.3, "Địa lí": 4.5, "Công nghệ": 8.5 }, // Trương Huỳnh Yến Nhi
  369: { "Toán học": 3.3, "Hóa học": 3, "Tin học": 6.8, "Ngữ văn": 5, "Lịch sử": 6.3, "Địa lí": 4.9, "Công nghệ": 5.5 }, // Phạm Minh Nhuận
  370: { "Toán học": 4.8, "Hóa học": 3.1, "Tin học": 6, "Ngữ văn": 4.5, "Lịch sử": 6.8, "Địa lí": 5.8, "Công nghệ": 6.3 }, // Nguyễn Tấn Nhựt
  371: { "Toán học": 3.9, "Hóa học": 1.8, "Tin học": 6, "Ngữ văn": 5.5, "Lịch sử": 6.3, "Địa lí": 5.8, "Công nghệ": 7.8 }, // Trương Văn Quý
  372: { "Toán học": 5.5, "Hóa học": 4.8, "Tin học": 6.5, "Ngữ văn": 5, "Lịch sử": 7.5, "Địa lí": 4.3, "Công nghệ": 7.8 }, // Nguyễn Thanh Sang
  373: { "Toán học": 3.8, "Hóa học": 5.5, "Tin học": 6.3, "Ngữ văn": 4.5, "Lịch sử": 6.3, "Địa lí": 4.5, "Công nghệ": 7.5 }, // Huỳnh Quốc Thái
  374: { "Toán học": 3.5, "Hóa học": 6.5, "Tin học": 5.8, "Ngữ văn": 5.8, "Lịch sử": 6.8, "Địa lí": 5.3, "Công nghệ": 7.5 }, // Nguyễn Thị Thanh Thanh
  375: { "Toán học": 6.3, "Hóa học": 4.5, "Tin học": 7.3, "Ngữ văn": 4, "Lịch sử": 5.5, "Địa lí": 5.8, "Công nghệ": 7 }, // Nguyễn Hoàng Thành
  376: { "Toán học": 5.3, "Hóa học": 3.8, "Tin học": 8, "Ngữ văn": 3.8, "Lịch sử": 7.3, "Địa lí": 6.3, "Công nghệ": 7.8 }, // Võ Bùi Bảo Thuy
  377: { "Toán học": 6.3, "Hóa học": 3, "Tin học": 7.8, "Ngữ văn": 6.8, "Lịch sử": 7, "Địa lí": 8, "Công nghệ": 9.5 }, // Lê Phú Vinh
  378: { "Toán học": 4.3, "Hóa học": 4.8, "Tin học": 5.8, "Ngữ văn": 5.3, "Lịch sử": 6, "Địa lí": 4.5, "Công nghệ": 4.5 }, // Nguyễn Thị Thúy Vy
  // 12A11
  379: { "Toán học": 3.9, "Hóa học": 3.4, "Tin học": 5.8, "Ngữ văn": 4.8, "Lịch sử": 8.3, "Địa lí": 6, "Công nghệ": 8.8 }, // Trần Tấn Duy
  380: { "Toán học": 3, "Hóa học": 3.4, "Tin học": 4.5, "Ngữ văn": 4.3, "Lịch sử": 5.5, "Địa lí": 4.8, "Công nghệ": 7 }, // Lê Quang Đại
  381: { "Toán học": 7.3, "Hóa học": 4.8, "Tin học": 8.3, "Ngữ văn": 6.5, "Lịch sử": 9, "Địa lí": 9, "Công nghệ": 10 }, // Nguyễn Tấn Giàu
  382: { "Toán học": 4.8, "Hóa học": 4.6, "Tin học": 6, "Ngữ văn": 4.5, "Lịch sử": 7.8, "Địa lí": 6.9, "Công nghệ": 7.5 }, // Hồ Thanh Hoài
  383: { "Toán học": 5.3, "Hóa học": 4.6, "Tin học": 6.3, "Ngữ văn": 5.8, "Lịch sử": 7.3, "Địa lí": 6.8, "Công nghệ": 7.3 }, // Lê Tấn Hoài
  384: { "Toán học": 4.8, "Hóa học": 5.4, "Tin học": 5, "Ngữ văn": 4.5, "Lịch sử": 7.5, "Địa lí": 4.8, "Công nghệ": 8 }, // Trần Lý Hoài
  385: { "Toán học": 4.8, "Hóa học": 2.8, "Tin học": 5.3, "Ngữ văn": 4.8, "Lịch sử": 6.8, "Địa lí": 4.8, "Công nghệ": 8 }, // Nguyễn Đăng Khoa
  386: { "Toán học": 3.1, "Hóa học": 2, "Tin học": 4.5, "Ngữ văn": 4.3, "Lịch sử": 5.5, "Địa lí": 5.8, "Công nghệ": 7.5 }, // Lê Minh Khôi
  387: { "Toán học": 3.8, "Hóa học": 2.8, "Tin học": 6.8, "Ngữ văn": 5.3, "Lịch sử": 7, "Địa lí": 8, "Công nghệ": 7.5 }, // Nguyễn Khắc Kiệt
  388: { "Toán học": 3.8, "Hóa học": 2.5, "Tin học": 4.8, "Ngữ văn": 6.8, "Lịch sử": 5.5, "Địa lí": 7.1, "Công nghệ": 8.5 }, // Nguyễn Văn Kiệt
  389: { "Toán học": 7, "Hóa học": 4.6, "Tin học": 7.5, "Ngữ văn": 5.5, "Lịch sử": 8.3, "Địa lí": 8, "Công nghệ": 9.5 }, // Huỳnh Hữu Lành
  390: { "Toán học": 3.2, "Hóa học": 2.7, "Tin học": 4.3, "Ngữ văn": 4.5, "Lịch sử": 6.3, "Địa lí": 5.8, "Công nghệ": 7.3 }, // Trịnh Trà My
  391: { "Toán học": 3.7, "Hóa học": 3.5, "Tin học": 4.5, "Ngữ văn": 5, "Lịch sử": 4.3, "Địa lí": 4.8, "Công nghệ": 6.5 }, // Phạm Trúc Ngân
  392: { "Toán học": 4, "Hóa học": 1.7, "Tin học": 7.8, "Ngữ văn": 5, "Lịch sử": 7.8, "Địa lí": 6.8, "Công nghệ": 6.8 }, // Nguyễn Yến Ngọc
  393: { "Toán học": 3.5, "Hóa học": 2.3, "Tin học": 7, "Ngữ văn": 5, "Lịch sử": 6.8, "Địa lí": 6.5, "Công nghệ": 6.3 }, // Võ Thanh Nhã
  394: { "Toán học": 5.3, "Hóa học": 2.4, "Tin học": 7, "Ngữ văn": 5, "Lịch sử": 6.3, "Địa lí": 5.8, "Công nghệ": 6 }, // Phan Văn Hồng Nhựt
  395: { "Toán học": 4.8, "Hóa học": 1.1, "Tin học": 6.5, "Ngữ văn": 4.5, "Lịch sử": 7.8, "Địa lí": 5.3, "Công nghệ": 6 }, // Huỳnh Hoàng Phát
  396: { "Toán học": 5.3, "Hóa học": 3.4, "Tin học": 6.8, "Ngữ văn": 7, "Lịch sử": 8, "Địa lí": 7.3, "Công nghệ": 9.8 }, // Hồ Trọng Phúc
  397: { "Toán học": 4.3, "Hóa học": 2.9, "Tin học": 6.3, "Ngữ văn": 4.5, "Lịch sử": 8.3, "Địa lí": 7, "Công nghệ": 7.8 }, // Nguyễn Thanh Phúc
  398: { "Toán học": 6.5, "Hóa học": 5.3, "Tin học": 7.3, "Ngữ văn": 4, "Lịch sử": 7.3, "Địa lí": 8.8, "Công nghệ": 9.3 }, // Huỳnh Thanh Sang
  399: { "Toán học": 5.8, "Hóa học": 4.2, "Tin học": 6.5, "Ngữ văn": 4.8, "Lịch sử": 6.8, "Địa lí": 6.5, "Công nghệ": 6.8 }, // Sơn Lê Thế Sang
  400: { "Toán học": 4.4, "Hóa học": 3.5, "Tin học": 5, "Ngữ văn": 6, "Lịch sử": 6.3, "Địa lí": 5, "Công nghệ": 7.5 }, // Trịnh Thị Cẩm Thu
  401: { "Toán học": 3, "Hóa học": 3.4, "Tin học": 5.3, "Ngữ văn": 3.5, "Lịch sử": 6.5, "Địa lí": 4.9, "Công nghệ": 6.8 }, // Lý Thị Anh Thư
  402: { "Toán học": 3, "Hóa học": 2.5, "Tin học": 7.5, "Ngữ văn": 5.3, "Lịch sử": 7.8, "Địa lí": 7.5, "Công nghệ": 6.3 }, // Trương Thị Minh Thư
  403: { "Toán học": 5.3, "Hóa học": 4.3, "Tin học": 6.8, "Ngữ văn": 5, "Lịch sử": 7.5, "Địa lí": 8.5, "Công nghệ": 8.5 }, // Lê Hữu Toàn
  404: { "Toán học": 2.8, "Hóa học": 2, "Tin học": 4, "Ngữ văn": 3.8, "Lịch sử": 5.8, "Địa lí": 3.6, "Công nghệ": 6.3 }, // Phạm Thị Bích Trâm
  405: { "Toán học": 4.8, "Hóa học": 2.7, "Tin học": 8.5, "Ngữ văn": 6, "Lịch sử": 7.8, "Địa lí": 8.8, "Công nghệ": 7.8 }, // Phan Tấn Vinh
  406: { "Toán học": 4.3, "Hóa học": 1.6, "Tin học": 4.5, "Ngữ văn": 4.5, "Lịch sử": 4.8, "Địa lí": 5.5, "Công nghệ": 5 }, // Dương Thảo Vy
  407: { "Toán học": 3.6, "Hóa học": 2, "Tin học": 7, "Ngữ văn": 1.3, "Lịch sử": 6.5, "Địa lí": 4.6, "Công nghệ": 5.8 }, // Võ Ngọc Thảo Vy
  408: { "Toán học": 4, "Hóa học": 4.6, "Tin học": 7, "Ngữ văn": 5, "Lịch sử": 5.8, "Địa lí": 5.3, "Công nghệ": 9 }, // Nguyễn Thị Như Ý
};
