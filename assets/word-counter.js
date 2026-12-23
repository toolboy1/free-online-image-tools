(() => {
  const { $ } = KD;
  const text = $('#text');
  function update() {
    const value = text.value;
    const words = value.trim() ? value.trim().split(/\s+/).filter(Boolean) : [];
    const sentences = value.split(/[.!?]+/).filter(s => s.trim()).length;
    const paragraphs = value.split(/\n\s*\n/).filter(s => s.trim()).length;
    $('#words').textContent = words.length;
    $('#chars').textContent = value.length;
    $('#charsNoSpaces').textContent = value.replace(/\s/g, '').length;
    $('#sentences').textContent = sentences;
    $('#paragraphs').textContent = paragraphs;
    $('#reading').textContent = words.length ? Math.max(1, Math.ceil(words.length / 200)) + ' min' : '0 min';
    const freq = {};
    words.map(w => w.toLowerCase().replace(/[^a-z0-9'-]/g, '')).filter(w => w.length > 3)
      .forEach(w => freq[w] = (freq[w] || 0) + 1);
    const top = Object.entries(freq).sort((a,b) => b[1]-a[1]).slice(0,8);
    $('#keywords').textContent = top.length ? top.map(([w,n]) => w + ' (' + n + ')').join(', ') : '—';
  }
  text.addEventListener('input', update); update();
  $('#clear').addEventListener('click', () => { text.value = ''; update(); text.focus(); });
  $('#copy').addEventListener('click', async () => {
    if (!text.value) return;
    try { await navigator.clipboard.writeText(text.value); $('#copy').textContent = 'Copied!'; }
    catch { text.select(); document.execCommand('copy'); $('#copy').textContent = 'Copied!'; }
    setTimeout(() => $('#copy').textContent = 'Copy Text', 1600);
  });
})();
