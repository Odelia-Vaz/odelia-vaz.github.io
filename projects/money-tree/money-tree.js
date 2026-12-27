(() => {
  const frame = document.querySelector('.money-video-frame');
  const player = frame.querySelector('video');
  const note = document.querySelector('.money-video-note');
  const source = player.querySelector('source');
  fetch(source.src, { method: 'HEAD' }).then(response => {
    if (response.ok && !response.headers.get('content-type')?.includes('text/html')) {
      note.hidden = true;
      frame.hidden = false;
    }
  }).catch(() => {});
})();
