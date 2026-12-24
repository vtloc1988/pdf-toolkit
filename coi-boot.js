/* Bật chế độ cô lập nguồn gốc (cross-origin isolation) trên các máy chủ tĩnh không đặt được header,
   ví dụ GitHub Pages. Nếu máy chủ đã gửi header (Firebase, npm run dev) thì đoạn này không làm gì. */
(function () {
  if (window.crossOriginIsolated || !window.isSecureContext || !('serviceWorker' in navigator)) return;
  var KEY = 'coi-reloaded';
  var tried = false;
  try { tried = sessionStorage.getItem(KEY) === '1'; } catch (e) { tried = true; }
  navigator.serviceWorker.register('./coi-sw.js').then(function () {
    return navigator.serviceWorker.ready;
  }).then(function () {
    if (tried) return;
    try { sessionStorage.setItem(KEY, '1'); } catch (e) { return; }
    window.location.reload();
  }).catch(function () { /* Các công cụ khác vẫn dùng được; công cụ Office sẽ tự báo lỗi rõ ràng. */ });
})();
