(() => {
  'use strict';

  const dialog = document.getElementById('demoDialog');
  const closeButtons = [
    document.getElementById('closeDialog'),
    document.getElementById('closeDialogFooter')
  ].filter(Boolean);
  const dialogDescription = document.getElementById('dialogDescription');
  const defaultDescription = dialogDescription?.textContent?.trim() || '';

  if (!dialog || typeof dialog.showModal !== 'function') {
    // The page content remains usable if the browser does not support <dialog>.
    document.querySelectorAll('[data-contact]').forEach((button) => {
      button.addEventListener('click', () => {
        window.alert(defaultDescription || 'Esta é uma landing page de demonstração.');
      });
    });
    return;
  }

  const openDialog = (button) => {
    const service = button?.getAttribute('data-service');
    if (dialogDescription) {
      dialogDescription.textContent = service
        ? `Esta landing page é fictícia. A demonstração de contato para “${service}” está pronta para receber o número oficial da assistência quando o site for configurado.`
        : defaultDescription;
    }
    if (!dialog.open) dialog.showModal();
  };

  document.querySelectorAll('[data-contact]').forEach((button) => {
    button.addEventListener('click', () => openDialog(button));
  });

  closeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (dialog.open) dialog.close();
    });
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // Deixa cada FAQ independente, evitando alterações inesperadas nas demais respostas.
})();
