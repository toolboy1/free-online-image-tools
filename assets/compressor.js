(() => {
  const { $, formatBytes, loadImageFile, canvasBlob, downloadBlob, baseName, setupDrop, drawToCanvas } = KD;
  let current = null, output = null;
  const quality = $('#quality'), qVal = $('#qualityValue'), format = $('#format'), maxWidth = $('#maxWidth');
  const preview = $('#preview'), imgEl = $('#previewImg'), download = $('#download'), error = $('#error');

  async function process() {
    if (!current) return;
    error.textContent = '';
    try {
      const scale = maxWidth.value > 0 ? Math.min(1, Number(maxWidth.value) / current.img.naturalWidth) : 1;
      const w = current.img.naturalWidth * scale, h = current.img.naturalHeight * scale;
      const type = format.value;
      const canvas = drawToCanvas(current.img, w, h, type === 'image/jpeg' ? '#ffffff' : null);
      output = await canvasBlob(canvas, type, Number(quality.value) / 100);
      $('#originalSize').textContent = formatBytes(current.file.size);
      $('#newSize').textContent = formatBytes(output.size);
      const saved = Math.max(0, Math.round((1 - output.size / current.file.size) * 100));
      $('#saved').textContent = saved + '%';
      $('#dimensions').textContent = Math.round(w) + ' × ' + Math.round(h);
      download.disabled = false;
    } catch (e) { error.textContent = e.message; }
  }
  async function onFile(file) {
    try {
      current = await loadImageFile(file);
      imgEl.src = current.url; preview.style.display = 'block';
      $('#fileName').textContent = file.name;
      await process();
    } catch (e) { error.textContent = e.message; }
  }
  setupDrop($('#drop'), $('#file'), onFile);
  [quality, format, maxWidth].forEach(el => el.addEventListener('input', () => { qVal.textContent = quality.value; process(); }));
  download.addEventListener('click', () => {
    if (!output || !current) return;
    const ext = format.value === 'image/webp' ? 'webp' : 'jpg';
    downloadBlob(output, baseName(current.file.name) + '-compressed.' + ext);
  });
})();
