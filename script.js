const range = document.getElementById('compareRange');
const before = document.getElementById('beforeLayer');
const line = document.getElementById('compareLine');

function updateCompare(value) {
  const position = Math.max(0, Math.min(100, Number(value)));
  before.style.width = position + '%';
  line.style.left = position + '%';
  range.setAttribute('aria-valuenow', String(position));
}
range.addEventListener('input', event => updateCompare(event.target.value));
updateCompare(range.value);

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
