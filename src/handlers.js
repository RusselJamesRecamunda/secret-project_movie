// All event handler logic lives here

export function handleNoMouseOver(e) {
  const btn = e.currentTarget;
  const { width, height } = btn.getBoundingClientRect();
  const maxX = window.innerWidth - width;
  const maxY = window.innerHeight - height;
  btn.style.left = `${Math.floor(Math.random() * maxX)}px`;
  btn.style.top = `${Math.floor(Math.random() * maxY)}px`;
}
