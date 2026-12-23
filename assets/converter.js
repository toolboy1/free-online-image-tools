(() => {
  const { $, formatBytes, loadImageFile, canvasBlob, downloadBlob, baseName, setupDrop, drawToCanvas } = KD;
  let current = null, output = null;
  const format = $('#format'), quality = $('#quality'), qVal = $('#qualityValue');
  const preview = $('#preview'), imgEl = $('#previewImg'), download = $('#download'), error = $('#error');
  const extFor = type => type === 'image/png' ? 'png' : type === 'image/webp' ? 'webp' : 'jpg';

  async function process() {
    if (!current) return;
    error.textContent = '';
    try {
      const type = format.value;
      const canvas = drawToCanvas(current.img, current.img.naturalWidth, current.img.naturalHeight,
        type === 'image/jpeg' ? '#ffffff' : null);
      output = await canvasBlob(canvas, type, Number(quality.value) / 100);
      $('#originalSize').textContent = formatBytes(current.file.size);
      $('#newSize').textContent = formatBytes(output.size);
      $('#dimensions').textContent = current.img.naturalWidth + ' × ' + current.img.naturalHeight;
      $('#outputFormat').textContent = extFor(type).toUpperCase();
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
  [format, quality].forEach(el => el.addEventListener('input', () => { qVal.textContent = quality.value; process(); }));
  download.addEventListener('click', () => {
    if (output && current) downloadBlob(output, baseName(current.file.name) + '.' + extFor(format.value));
  });
})();
