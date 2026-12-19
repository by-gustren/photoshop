const range = document.getElementById('compareRange');
const before = document.getElementById('beforeLayer');
const line = document.getElementById('compareLine');
function updateCompare(value){
  before.style.width = value + '%';
  line.style.left = value + '%';
}
range.addEventListener('input', e => updateCompare(e.target.value));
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
