// No network to the viewer's providers until this document receives an opt-in.
// Do not store the choice: reloading the page turns off the optional feature.
const notice = document.getElementById('viewer-notice');
const options = document.getElementById('viewer-options');
const reopen = document.getElementById('viewer-reopen');
const enable = document.getElementById('viewer-enable');
const decline = document.getElementById('viewer-decline');
const showOptions = document.getElementById('viewer-show-options');
const controls = document.getElementById('viewer-controls');
const disable = document.getElementById('viewer-disable');
const status = document.getElementById('viewer-status');

options.hidden = false;
decline.addEventListener('click', () => {
  options.hidden = true;
  reopen.hidden = false;
  status.textContent = 'The 3D viewer is off.';
  showOptions.focus();
});
showOptions.addEventListener('click', () => {
  reopen.hidden = true;
  options.hidden = false;
  status.textContent = '';
  enable.focus();
});
disable.addEventListener('click', () => location.reload());
enable.addEventListener('click', async () => {
  enable.disabled = true;
  decline.disabled = true;
  // Withdrawal stays available while the code is loading.
  controls.hidden = false;
  for (const id of ['materialBtn', 'formBtn', 'viewBtn']) document.getElementById(id).disabled = true;
  status.textContent = 'Loading the 3D viewer…';
  try {
    const [ar, scene] = await Promise.allSettled([
      import('https://unpkg.com/@google/model-viewer@4.4.0/dist/model-viewer.min.js'),
      import('./viewer.js'),
    ]);
    if (scene.status === 'rejected') throw scene.reason;
    document.getElementById('materialBtn').disabled = false;
    document.getElementById('viewBtn').disabled = ar.status === 'rejected';
    notice.hidden = true;
    disable.focus();
  } catch {
    status.textContent = 'The viewer could not load. Turn it off to reset this page.';
    disable.focus();
  }
});
