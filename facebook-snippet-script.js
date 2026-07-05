(async () => {
  const DELAY_AFTER_NEXT = 1500; // ms
  const MAX_IMAGES = 999; // để quá lớn cũng ok

  console.log("Bắt đầu auto next & download ảnh Facebook...");

  const dialog = document.querySelector('div[role="dialog"]') || document;
  const downloaded = new Set();
  let index = 0;
  let firstUrl = null;
  let noNewCount = 0;

  // ---- LẤY URL ẢNH TO NHẤT ----
  function getCurrentImageUrl() {
    const imgs = dialog.querySelectorAll("img");
    let best = null;
    let bestArea = 0;

    imgs.forEach(img => {
      const src = img.src || img.currentSrc;
      if (!src) return;
      if (!(src.includes("scontent") && src.includes("fbcdn"))) return;

      const w = img.naturalWidth || img.width || 0;
      const h = img.naturalHeight || img.height || 0;
      const area = w * h;

      if (area > bestArea) {
        bestArea = area;
        best = src;
      }
    });

    return best;
  }

  // ---- DOWNLOAD BẰNG BLOB, KHÔNG RỜI VIEWER ----
  async function downloadImage(url, idx) {
    // đặt tên dạng 001.jpg, 002.jpg, 003.jpg...
    const num = String(idx + 1).padStart(3, "0");
    const filename = `${num}.jpg`;

    try {
      const res = await fetch(url);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();

      URL.revokeObjectURL(blobUrl);
      console.log(`Đã tải ${filename}`);
    } catch (err) {
      console.error("Lỗi khi tải ảnh:", err);
    }
  }

  // ---- TÌM NÚT NEXT ----
  function getNextButton() {
    const buttons = dialog.querySelectorAll(
      'div[role="button"], span[role="button"], button'
    );

    for (const btn of buttons) {
      const label =
        (btn.getAttribute("aria-label") || btn.innerText || "").toLowerCase();

      if (
        label.includes("next") ||
        label.includes("sau") ||
        label.includes("tiếp")
      ) {
        return btn;
      }
    }
    return null;
  }

  // ---- LOOP CHÍNH ----
  async function step() {
    if (index >= MAX_IMAGES) {
      console.warn("MAX_IMAGES đạt giới hạn, dừng.");
      return;
    }

    const url = getCurrentImageUrl();

    if (!firstUrl && url) {
      firstUrl = url;
    }

    // nếu quay lại tấm đầu tiên sau khi đã tải vài tấm → STOP
    if (firstUrl && url === firstUrl && downloaded.size > 2) {
      console.log("Đã quay lại ảnh đầu → album kết thúc. STOP!");
      console.log("Tổng số ảnh đã tải:", downloaded.size);
      return;
    }

    if (url && !downloaded.has(url)) {
      downloaded.add(url);
      noNewCount = 0;
      await downloadImage(url, index);
      index++;
    } else {
      noNewCount++;
      console.log("Không có ảnh mới, lần:", noNewCount);
      if (noNewCount >= 3) {
        console.log("Không có ảnh mới liên tiếp → STOP");
        console.log("Tổng số ảnh đã tải:", downloaded.size);
        return;
      }
    }

    const nextBtn = getNextButton();
    if (!nextBtn) {
      console.log("Không tìm thấy nút NEXT → STOP");
      console.log("Tổng số ảnh đã tải:", downloaded.size);
      return;
    }

    nextBtn.click();
    console.log("NEXT → đợi load...");
    setTimeout(step, DELAY_AFTER_NEXT);
  }

  // START
  await step();
})();
