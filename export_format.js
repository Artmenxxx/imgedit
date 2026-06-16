function exportImage(type, extension, quality) {
    if (!img) return;

    const link = document.createElement('a');
    link.download = `exported_image.${extension}`;
    link.href = canvas.toDataURL(type, quality);
    link.click();
}

function exportPNG() {
    exportImage('image/png', 'png');
}

function exportJPEG() {
    exportImage('image/jpeg', 'jpg', 0.9);
}

function exportWEBP() {
    exportImage('image/webp', 'webp', 0.9);
}
