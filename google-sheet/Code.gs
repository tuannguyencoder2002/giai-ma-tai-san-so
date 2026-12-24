/**
 * Nhận lead từ landing page và ghi vào Google Sheet.
 *
 * Cách gắn:
 * 1. Mở Google Sheet nhận lead → Tiện ích mở rộng → Apps Script.
 * 2. Dán toàn bộ file này vào, bấm Lưu.
 * 3. Triển khai → Tùy chọn triển khai mới → Ứng dụng web
 *    - Thực thi dưới dạng: Tôi
 *    - Ai có quyền truy cập: Bất kỳ ai
 * 4. Sao chép link Web App, dán vào SHEET_ENDPOINT trong src/config.ts.
 */
// Muốn nhận email mỗi khi có người đăng ký thì điền địa chỉ vào đây, ví dụ 'ten@gmail.com'. Để trống là không gửi.
var NOTIFY_EMAIL = '';

var HEADERS = ['Thời gian', 'Họ và tên', 'Số điện thoại', 'Kinh nghiệm đầu tư', 'Nguồn', 'Chiến dịch', 'Trang'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var p = e.parameter || {};
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    sheet.appendRow([
      new Date(),
      clean(p.name),
      "'" + clean(p.phone), // dấu ' giữ số 0 đầu
      clean(p.experience),
      clean(p.utm_source),
      clean(p.utm_campaign),
      clean(p.page),
    ]);
    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(
        NOTIFY_EMAIL,
        'Đăng ký mới: ' + clean(p.name),
        'Họ tên: ' + clean(p.name) + '\nSố điện thoại: ' + clean(p.phone) + '\nKinh nghiệm: ' + clean(p.experience) + '\nNguồn: ' + clean(p.utm_source)
      );
    }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Chặn công thức bị chèn vào ô (=, +, -, @ ở đầu).
function clean(v) {
  v = String(v || '').trim().slice(0, 300);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
