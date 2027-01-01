const buttons = [...document.querySelectorAll('.pick button')];
const small = matchMedia('(max-width: 860px)');

function show(btn) {
  buttons.forEach(b => {
    const open = b === btn;
    b.setAttribute('aria-expanded', open);
    document.getElementById(b.getAttribute('aria-controls')).hidden = !open;
  });
}

buttons.forEach(b => b.addEventListener('click', () => {
  const closing = small.matches && b.getAttribute('aria-expanded') === 'true';
  document.body.classList.add('used');
  show(closing ? null : b);
  if (small.matches && !closing) b.scrollIntoView({ block: 'start' });
}));
small.addEventListener('change', () => {
  if (!small.matches && !buttons.some(b => b.getAttribute('aria-expanded') === 'true')) show(buttons[0]);
});
show(buttons[0]);

const bar = document.querySelector('.bar');
const mark = () => bar.classList.toggle('stuck', scrollY > 8);
addEventListener('scroll', mark, { passive: true });
mark();
