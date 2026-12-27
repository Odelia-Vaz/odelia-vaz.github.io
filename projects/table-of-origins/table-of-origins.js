(() => {
  const frame = document.querySelector('.treo-video-frame');
  const player = frame.querySelector('video');
  const note = document.querySelector('.treo-video-note');
  fetch(player.querySelector('source').src, {method: 'HEAD'}).then(response => {
    if (response.ok && !response.headers.get('content-type')?.includes('text/html')) {
      note.hidden = true;
      frame.hidden = false;
    }
  }).catch(() => {});
})();
