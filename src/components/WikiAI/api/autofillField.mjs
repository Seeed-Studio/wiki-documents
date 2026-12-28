export function watchAutofillField(node, onValue) {
  if (!node || typeof onValue !== 'function') {
    return () => {};
  }
  const sync = () => {
    onValue(typeof node.value === 'string' ? node.value : '');
  };
  node.addEventListener('input', sync);
  node.addEventListener('change', sync);
  node.addEventListener('animationstart', sync);
  return () => {
    node.removeEventListener('input', sync);
    node.removeEventListener('change', sync);
    node.removeEventListener('animationstart', sync);
  };
}
