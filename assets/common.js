window.KD = (() => {
  const $ = (s, r=document) => r.querySelector(s);
  const formatBytes = bytes => {
    if (!Number.isFinite(bytes)) return '—';
    if (bytes < 1024) return bytes + ' B';
    const units = ['KB','MB','GB']; let n = bytes / 1024, i = 0;
    while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
    return n.toFixed(n >= 100 ? 0 : 1) + ' ' + units[i];
  };
  const loadImageFile = file => new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) return reject(new Error('Please choose a valid image file.'));
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ img, url, file });
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This image could not be opened. Try JPG, PNG or WebP.')); };
    img.src = url;
  });
  const canvasBlob = (canvas, type, quality) => new Promise((resolve, reject) =>
    canvas.toBlob(b => b ? resolve(b) : reject(new Error('Could not create the output file.')), type, quality));
  const downloadBlob = (blob, filename) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };
  const baseName = name => (name || 'image').replace(/\.[^.]+$/, '').replace(/[^\w-]+/g, '-');
  const setupDrop = (dropEl, inputEl, onFile) => {
    dropEl.addEventListener('click', () => inputEl.click());
    inputEl.addEventListener('change', () => inputEl.files[0] && onFile(inputEl.files[0]));
    ['dragenter','dragover'].forEach(e => dropEl.addEventListener(e, ev => { ev.preventDefault(); dropEl.classList.add('drag'); }));
    ['dragleave','drop'].forEach(e => dropEl.addEventListener(e, ev => { ev.preventDefault(); dropEl.classList.remove('drag'); }));
    dropEl.addEventListener('drop', ev => { const f = ev.dataTransfer.files[0]; if (f) onFile(f); });
  };
  const drawToCanvas = (img, width, height, background) => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width)); canvas.height = Math.max(1, Math.round(height));
    const ctx = canvas.getContext('2d');
    if (background) { ctx.fillStyle = background; ctx.fillRect(0, 0, canvas.width, canvas.height); }
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas;
  };
  return { $, formatBytes, loadImageFile, canvasBlob, downloadBlob, baseName, setupDrop, drawToCanvas };
})();
