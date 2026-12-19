const compare = document.getElementById('compare');
const range = document.getElementById('compareRange');
function updateCompare(value) {
  compare.style.setProperty('--split', `${value}%`);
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

// Keep FAQ behavior native and allow only one answer to stay open at a time.
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      document.querySelectorAll('.faq-item').forEach(other => {
        if (other !== item) other.open = false;
      });
    }
  });
});
