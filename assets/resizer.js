(() => {
  const { $, formatBytes, loadImageFile, canvasBlob, downloadBlob, baseName, setupDrop } = KD;
  let current = null, output = null, ratio = 1;
  const width = $('#width'), height = $('#height'), lock = $('#lock'), mode = $('#mode'), format = $('#format');
  const preview = $('#preview'), imgEl = $('#previewImg'), download = $('#download'), error = $('#error');

  function makeCanvas() {
    const tw = Math.max(1, Number(width.value) || 1), th = Math.max(1, Number(height.value) || 1);
    const iw = current.img.naturalWidth, ih = current.img.naturalHeight;
    const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
    if (mode.value === 'fit') {
      const s = Math.min(tw / iw, th / ih);
      canvas.width = Math.round(iw * s); canvas.height = Math.round(ih * s);
      if (format.value === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0,0,canvas.width,canvas.height); }
      ctx.drawImage(current.img, 0, 0, canvas.width, canvas.height);
    } else if (mode.value === 'crop') {
      canvas.width = tw; canvas.height = th;
      const s = Math.max(tw / iw, th / ih), sw = tw / s, sh = th / s;
      ctx.drawImage(current.img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, tw, th);
    } else {
      canvas.width = tw; canvas.height = th;
      if (format.value === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0,0,tw,th); }
      ctx.drawImage(current.img, 0, 0, tw, th);
    }
    return canvas;
  }
  async function process() {
    if (!current) return;
    error.textContent = '';
    try {
      const canvas = makeCanvas();
      output = await canvasBlob(canvas, format.value, 0.92);
      $('#originalSize').textContent = formatBytes(current.file.size);
      $('#newSize').textContent = formatBytes(output.size);
      $('#dimensions').textContent = canvas.width + ' × ' + canvas.height;
      download.disabled = false;
    } catch (e) { error.textContent = e.message; }
  }
  async function onFile(file) {
    try {
      current = await loadImageFile(file);
      ratio = current.img.naturalWidth / current.img.naturalHeight;
      width.value = current.img.naturalWidth; height.value = current.img.naturalHeight;
      imgEl.src = current.url; preview.style.display = 'block';
      $('#fileName').textContent = file.name;
      await process();
    } catch (e) { error.textContent = e.message; }
  }
  setupDrop($('#drop'), $('#file'), onFile);
  width.addEventListener('input', () => { if (lock.checked && width.value) height.value = Math.round(width.value / ratio); process(); });
  height.addEventListener('input', () => { if (lock.checked && height.value) width.value = Math.round(height.value * ratio); process(); });
  [mode, format].forEach(el => el.addEventListener('input', process));
  document.querySelectorAll('[data-preset]').forEach(btn => btn.addEventListener('click', () => {
    const [w, h] = btn.dataset.preset.split('x').map(Number);
    width.value = w; height.value = h; lock.checked = false; mode.value = 'crop'; process();
  }));
  download.addEventListener('click', () => {
    if (!output || !current) return;
    const ext = format.value === 'image/png' ? 'png' : 'jpg';
    downloadBlob(output, baseName(current.file.name) + '-' + width.value + 'x' + height.value + '.' + ext);
  });
})();
