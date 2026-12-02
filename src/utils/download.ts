// src/utils/download.ts
// 이미지 URL을 파일로 저장 (다른 도메인이라 download 속성이 무시될 수 있어 blob으로 받아서 저장)
export async function downloadImage(url: string, filename: string) {
  try {
    const res = await fetch(url, { credentials: "omit" });
    if (!res.ok) throw new Error(String(res.status));
    const blob = await res.blob();
    const objectUrl = URL.createObjectURL(blob);
    triggerDownload(objectUrl, filename);
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  } catch {
    // CORS 등으로 blob을 받지 못하면 새 탭으로 열어서 직접 저장할 수 있게 함
    window.open(url, "_blank", "noopener");
  }
}

// 여러 이미지를 차례로 저장 (브라우저가 연속 다운로드를 막지 않도록 약간의 간격을 둠)
export async function downloadImages(items: { url: string; filename: string }[]) {
  for (const item of items) {
    await downloadImage(item.url, item.filename);
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
}

function triggerDownload(href: string, filename: string) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
