// Cấu hình tool rút gọn link pvchien.ccp.tw
// Sau khi triển khai Apps Script (file script-rut-gon-link.gs),
// dán URL web app (dạng https://script.google.com/macros/s/.../exec)
// vào backendUrl bên dưới. Để trống = chế độ xem thử trên máy này.
window.LINK_CONFIG = {
  domain: "link.pvchien.ccp.tw",
  backendUrl: "https://script.google.com/macros/s/AKfycbwgg1eVSNbjdgc7cUvIFsUxJ8fC1Nsir3Z4Hsc04-XysHnmA2ZvLmORv90gMgbA1eeH/exec"
};

// Các mã không được dùng vì trùng đường dẫn thật trên tên miền
window.LINK_RESERVED = [
  "link", "rut-gon", "www", "api", "admin", "scripts", "runtime",
  "server.js", "package.json", "readme", "license", "security",
  "cname", "index.html", "404.html", "favicon.ico", "robots.txt"
];
