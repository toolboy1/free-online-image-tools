(() => {
  const { $, downloadBlob } = KD;
  const text = $('#text'), size = $('#size'), dark = $('#dark'), light = $('#light');
  const canvas = $('#qrCanvas'), preview = $('#preview'), download = $('#download'), error = $('#error');

  function generate() {
    error.textContent = '';
    const value = text.value.trim();
    if (!value) { error.textContent = 'Enter a link or text first.'; return; }
    if (typeof qrcode === 'undefined') { error.textContent = 'QR library could not load. Check your internet and refresh.'; return; }
    try {
      const qr = qrcode(0, 'M'); qr.addData(value); qr.make();
      const count = qr.getModuleCount(), px = Number(size.value), quiet = 4;
      const cell = px / (count + quiet * 2);
      canvas.width = px; canvas.height = px;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = light.value; ctx.fillRect(0, 0, px, px);
      ctx.fillStyle = dark.value;
      for (let r = 0; r < count; r++) for (let c = 0; c < count; c++)
        if (qr.isDark(r, c)) ctx.fillRect((c + quiet) * cell, (r + quiet) * cell, Math.ceil(cell), Math.ceil(cell));
      preview.style.display = 'block'; download.disabled = false;
    } catch (e) { error.textContent = 'Text is too long for one QR code. Shorten it and try again.'; }
  }
  $('#generate').addEventListener('click', generate);
  text.addEventListener('keydown', e => { if (e.key === 'Enter') generate(); });
  download.addEventListener('click', () => canvas.toBlob(b => b && downloadBlob(b, 'free-online-image-tools-qr-code.png'), 'image/png'));
})();
