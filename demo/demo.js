// This is a casual surprise gate, not authentication. Public video files remain public.
// Add your video path here, e.g. 'media/demo.mp4', when it is ready.
const DEMO_VIDEO_SRC = 'demo.mp4';
// SHA-256 of the passcode 12345. Change this digest to change the passcode.
const PASSCODE_HASH = '5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5';

const form = document.getElementById('unlock-form');
const passcode = document.getElementById('passcode');
const message = document.getElementById('unlock-message');
const lockPanel = document.getElementById('lock-panel');
const revealPanel = document.getElementById('reveal-panel');
const video = document.getElementById('demo-video');
const placeholder = document.getElementById('video-placeholder');

if (DEMO_VIDEO_SRC) {
  video.src = DEMO_VIDEO_SRC;
  video.hidden = false;
  placeholder.hidden = true;
  video.addEventListener('error', () => {
    video.hidden = true;
    placeholder.hidden = false;
    placeholder.querySelector('p').textContent = 'A small intermission.';
    placeholder.querySelector('span:last-child').textContent = 'The video could not load. Please try again later.';
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = form.querySelector('button');
  button.disabled = true;
  try {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(passcode.value));
    const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    if (hash !== PASSCODE_HASH) {
      message.textContent = 'That’s not quite it. Give it another try.';
      passcode.setAttribute('aria-invalid', 'true');
      passcode.select();
      return;
    }
    form.reset();
    message.textContent = '';
    passcode.removeAttribute('aria-invalid');
    lockPanel.hidden = true;
    revealPanel.hidden = false;
    document.getElementById('demo-title').focus();
  } catch {
    message.textContent = 'Please open this page over HTTPS or localhost to unlock it.';
  } finally {
    button.disabled = false;
  }
});

passcode.addEventListener('input', () => {
  passcode.removeAttribute('aria-invalid');
  message.textContent = '';
});

document.getElementById('relock-button').addEventListener('click', () => {
  video.pause();
  revealPanel.hidden = true;
  lockPanel.hidden = false;
  passcode.focus();
});
