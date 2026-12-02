'use strict';

const frame = document.getElementById('pip-frame');
const message = document.getElementById('pip-status');
let cursor = { sequence: 0 };

function showStatus(text) {
  frame.hidden = true;
  frame.removeAttribute('src');
  if (message.textContent !== text) message.textContent = text;
  message.hidden = false;
}

async function poll() {
  try {
    const next = await window.pip.poll(cursor);
    document.body.dataset.pointerOver = next.pointerOver === null ? 'unknown' : String(next.pointerOver);
    if (next.key !== cursor.key) cursor = { key: next.key, sequence: 0 };
    if (next.data && next.status === 'live') {
      frame.src = next.data;
      frame.hidden = false;
      message.hidden = true;
      cursor.sequence = next.sequence;
    } else if (next.status !== 'live') {
      cursor.sequence = 0;
      const statuses = { starting: 'Aguardando vídeo…', error: 'Vídeo indisponível.' };
      showStatus(statuses[next.status] ?? 'Sem vídeo em reprodução.');
    }
  } catch {
    cursor = { sequence: 0 };
    document.body.dataset.pointerOver = 'false';
    showStatus('Vídeo indisponível.');
  }
  setTimeout(poll, 120);
}

document.getElementById('pip-close').addEventListener('click', () => {
  void window.pip.close().catch(() => {});
});

void poll();
