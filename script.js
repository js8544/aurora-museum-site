const button = document.getElementById('memberBtn');
const toast = document.getElementById('toast');

button?.addEventListener('click', () => {
  toast.textContent = 'Thanks for your interest — membership enrollment opens soon.';
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2800);
});
