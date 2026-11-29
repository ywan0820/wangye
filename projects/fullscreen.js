const toggle = document.querySelector('nav button');
if (document.fullscreenEnabled) {
  toggle.hidden = false;
  toggle.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      toggle.hidden = true;
    }
  });
  document.addEventListener('fullscreenchange', () => {
    toggle.textContent = document.fullscreenElement ? '退出全屏' : '全屏';
  });
}
