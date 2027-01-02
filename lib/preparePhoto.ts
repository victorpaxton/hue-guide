// The account service and file chooser are web-only.
export async function preparePhoto(file: File, maxLength = 360000, maxSide = 1280) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 12000000)
    throw new Error("image");
  const url = URL.createObjectURL(file);
  try {
    const image = new window.Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("image");
    context.fillStyle = "white";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    // The default budget fits ten photos in one Activities post.
    for (const quality of [0.84, 0.72, 0.6, 0.48]) {
      const encoded = canvas.toDataURL("image/jpeg", quality);
      if (encoded.length < maxLength) return encoded;
    }
    throw new Error("image");
  } finally {
    URL.revokeObjectURL(url);
  }
}
