/**
 * Comportement commun des formulaires Web3Forms (contact, candidature).
 * Cible tous les <form class="contact-form"> de la page.
 * Extrait de ContactForm.astro pour être partagé (voir NOTES_BASE.md).
 */
document.querySelectorAll<HTMLFormElement>('form.contact-form').forEach((form) => {
  const status = form.querySelector<HTMLDivElement>('.form-status')!;
  const button = form.querySelector<HTMLButtonElement>('button.btn')!;
  const d = form.dataset;
  const show = (kind: 'success' | 'error' | 'info', text: string) => {
    status.className = `form-status notice notice--${kind}`;
    status.textContent = text;
  };

  if (d.demo) {
    // Mode démo : on valide les champs puis on affiche un message, sans rien envoyer.
    button.addEventListener('click', () => { if (form.reportValidity()) show('info', d.msgDemo!); });
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const label = button.textContent;
    button.disabled = true;
    button.textContent = d.msgSending!;
    try {
      const data = Object.fromEntries(new FormData(form));
      delete (data as Record<string, unknown>).redirect;
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success !== false) { form.reset(); show('success', d.msgSuccess!); }
      else show('error', d.msgError!);
    } catch {
      show('error', d.msgError!);
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
});
