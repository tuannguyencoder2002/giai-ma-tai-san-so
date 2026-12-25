// Mọi thứ cần đổi khi chạy thật nằm ở đây.

// Link Web App của Google Apps Script (xem google-sheet/Code.gs).
// Để trống = chế độ xem thử: form vẫn chuyển sang trang cảm ơn nhưng KHÔNG lưu lead.
export const SHEET_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbzYBSboAspioQaPjyaezvKK5DOMYJbiofsa2rg33AKrw0wpurviTG6mHajiCHbPNCRS4A/exec";

export const EVENT_DATE_TEXT = "4-5/1/2027";
export const EVENT_TIME_TEXT = "20:00 – 21:30";

// Đồng hồ đếm ngược ở đầu trang: mỗi khách bắt đầu từ số giờ này, hết thì chạy lại.
export const COUNTDOWN_HOURS = 12;
export const SLOTS_TEXT = "chỉ còn 05 slots!";

// Trang cảm ơn: link nhóm Zalo lớp học và ảnh mã QR (đặt ảnh vào public/, ví dụ "/zalo-qr.png").
export const ZALO_GROUP_LINK = "";
export const ZALO_QR_IMAGE = "";
export const CARE_TEAM = "VIC Capital";
