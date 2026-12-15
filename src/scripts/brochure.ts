const dialog = document.querySelector<HTMLDialogElement>('#brochure-dialog');

if (dialog) {
  const form = dialog.querySelector<HTMLFormElement>('[data-brochure-form]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-brochure-submit]')!;
  const status = form.querySelector<HTMLElement>('[data-brochure-status]')!;
  const name = form.querySelector<HTMLInputElement>('[name="name"]')!;
  const phone = form.querySelector<HTMLInputElement>('[name="phone"]')!;
  const consent = form.querySelector<HTMLInputElement>('[name="marketingConsent"]')!;
  let download: AbortController | undefined;

  function setStatus(message: string, error = false) {
    status.textContent = message;
    status.toggleAttribute('data-error', error);
  }

  function clearErrors() {
    name.removeAttribute('aria-invalid');
    phone.removeAttribute('aria-invalid');
    consent.removeAttribute('aria-invalid');
    setStatus('');
  }

  document.querySelectorAll<HTMLButtonElement>('[data-open-brochure]').forEach(button => {
    button.addEventListener('click', () => { if (!dialog.open) dialog.showModal(); });
  });
  dialog.querySelector('[data-close-brochure]')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    download?.abort();
    download = undefined;
    submit.disabled = false;
    form.reset();
    clearErrors();
  });
  form.addEventListener('input', () => { if (!download) clearErrors(); });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (download || !form.reportValidity()) return;

    const request = new AbortController();
    download = request;
    clearErrors();
    submit.disabled = true;
    setStatus('Preparing your download…');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.value, phone: phone.value, marketingConsent: consent.checked }),
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(30_000)]),
      });
      if (!response.ok) {
        if (response.status !== 400 && response.status !== 422) throw new Error('Download unavailable');
        const result = await response.json();
        if (request.signal.aborted) return;
        setStatus(result.message, true);
        const field = [name, phone, consent].find(input => input.name === result.field);
        field?.setAttribute('aria-invalid', 'true');
        field?.focus();
        return;
      }
      if (response.headers.get('Content-Type') !== 'application/pdf') throw new Error('Expected a PDF');
      const pdf = await response.blob();
      if (request.signal.aborted) return;
      const url = URL.createObjectURL(pdf);
      const link = document.createElement('a');
      link.href = url;
      link.download = response.headers.get('Content-Disposition')?.match(/filename="([^"]+)"/)?.[1] ?? 'Product Brochure.pdf';
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
      form.reset();
      setStatus('Your download has started.');
    } catch {
      if (!request.signal.aborted) setStatus('The download could not start. Please try again.', true);
    } finally {
      if (download === request) {
        download = undefined;
        submit.disabled = false;
      }
    }
  });
}
