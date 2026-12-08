document.addEventListener('click', (event) => {
  const card = event.target.closest('button[data-dialog-trigger]');
  if (!card) return;

  const dossier = document.getElementById(card.dataset.dialogTrigger);
  dossier.showModal();
  dossier.addEventListener('close', () => card.focus({ preventScroll: true }), { once: true });
});
