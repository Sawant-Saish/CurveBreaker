// CurveBreaker — main.js

// Heatmap generation
function buildHeatmap(id, weeks) {
  const el = document.getElementById(id);
  if (!el) return;
  const pattern = [0,1,2,1,0,3,2,1,3,2,0,1,2,3,1,2,0,1,3,2,1,0,2,3,1,2,1,0,3,2,1,2,3,2,1,0,1,2,3,1,2,1,3,2,0,1,2,3,2,1,3,2,1,2,3,1,2,3,2,1,3,2,1,2,3,1,2,1,3,2];
  const count = (weeks || 5) * 7;
  for (let i = 0; i < count; i++) {
    const v = pattern[i % pattern.length];
    const d = document.createElement('div');
    d.className = 'hm-cell' + (v > 0 ? ' hm-' + v : '');
    el.appendChild(d);
  }
}

buildHeatmap('heatmap', 5);
buildHeatmap('heatmap-large', 10);

// Voice button (demo)
const voiceBtn = document.getElementById('voice-btn');
if (voiceBtn) {
  let recording = false;
  voiceBtn.addEventListener('click', () => {
    recording = !recording;
    voiceBtn.textContent = recording ? '⏹ Stop recording' : '🎙 Voice';
    voiceBtn.style.background = recording ? '#FAECE7' : '';
    voiceBtn.style.color = recording ? '#993C1D' : '';
  });
}

// Hint toggle
function toggleHint() {
  const box = document.getElementById('hint-box');
  const btn = document.getElementById('hint-btn');
  if (!box) return;
  const visible = box.style.display !== 'none';
  box.style.display = visible ? 'none' : 'block';
  btn.textContent = visible ? 'Show hint' : 'Hide hint';
}

// Filter chips
document.querySelectorAll('.filter-row .chip, .topic-chips .chip').forEach(chip => {
  chip.addEventListener('click', () => {
    chip.closest('.filter-row, .topic-chips').querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  });
});
