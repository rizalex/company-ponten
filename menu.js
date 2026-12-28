// Close the product menu after a choice, a click elsewhere, or Escape.
addEventListener('click', (event) => {
  for (const menu of document.querySelectorAll('.drop[open]')) {
    if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
  }
});
addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  for (const menu of document.querySelectorAll('.drop[open]')) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
