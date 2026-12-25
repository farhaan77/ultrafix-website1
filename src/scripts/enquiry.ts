document.querySelectorAll<HTMLFormElement>('[data-enquiry-form]').forEach(form => {
  const widget = form.closest<HTMLElement>('[data-enquiry-widget]');
  if (!widget) return;
  const formView = widget.querySelector<HTMLElement>('[data-enquiry-form-view]');
  const result = widget.querySelector<HTMLElement>('[data-enquiry-preview]');
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('[data-form-submit]');
  const label = form.querySelector<HTMLElement>('[data-submit-label]');
  const endpoint = form.dataset.endpoint ?? '';
  const web3FormsAccessKey = form.dataset.web3formsAccessKey;
  const preview = !endpoint;
  let pending = false;
  if (submit) submit.disabled = false;

  const allProducts = form.querySelector<HTMLInputElement>('[data-all-products]')!;
  const productChoices = [...form.querySelectorAll<HTMLInputElement>('input[name="product"]')];
  const requested = new URLSearchParams(window.location.search).get('product');
  const linkedProduct = productChoices.find(choice => choice.value === requested || choice.dataset.productName === requested);
  if (linkedProduct) productChoices.forEach(choice => { choice.checked = choice === linkedProduct; });

  function syncAllProducts() {
    allProducts.checked = productChoices.every(choice => choice.checked);
    allProducts.indeterminate = !allProducts.checked && productChoices.some(choice => choice.checked);
  }
  syncAllProducts();
  allProducts.addEventListener('change', () => {
    productChoices.forEach(choice => { choice.checked = allProducts.checked; });
    syncAllProducts();
  });
  productChoices.forEach(choice => choice.addEventListener('change', syncAllProducts));

  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach(input => {
    input.addEventListener('input', () => input.setCustomValidity(''));
  });

  function showResult(data: Record<string, string>, sent: boolean) {
    for (const field of ['name', 'email', 'phone', 'product', 'message']) {
      const output = widget!.querySelector(`[data-preview-${field}]`);
      if (output) output.textContent = data[field] || 'Not provided';
    }
    if (formView) formView.hidden = true;
    if (result) result.hidden = false;
    const title = widget!.querySelector<HTMLElement>('[data-result-title]');
    const message = widget!.querySelector('[data-result-message]');
    if (title) title.textContent = sent ? 'Thank you for your enquiry.' : 'Your enquiry preview';
    if (message) message.textContent = sent ? 'Your message has been sent. The UltraFix™ team will be in touch.' : 'This is a preview. No message has been sent.';
    const edit = widget!.querySelector('[data-edit-enquiry]');
    if (edit) edit.textContent = sent ? 'Write Another Enquiry' : 'Edit Enquiry';
    if (sent) {
      form.reset();
      syncAllProducts();
    }
    title?.focus();
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending) return;
    if (status) status.textContent = '';
    for (const name of ['name', 'phone', 'message']) {
      const input = form.elements.namedItem(name);
      if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
        input.setCustomValidity(input.value.trim() ? '' : 'Please complete this field.');
      }
    }
    if (!form.reportValidity()) return;
    const trap = form.elements.namedItem('company_website');
    if (trap instanceof HTMLInputElement && trap.value) {
      if (status) status.textContent = 'Unable to process this enquiry. Please check the form and try again.';
      return;
    }
    const fields = new FormData(form);
    const selected = productChoices.filter(choice => choice.checked);
    const data = {
      name: String(fields.get('name') ?? '').trim(),
      email: String(fields.get('email') ?? '').trim(),
      phone: String(fields.get('phone') ?? '').trim(),
      product: selected.length === productChoices.length ? 'All' : selected.map(choice => choice.dataset.productName).join(', '),
      message: String(fields.get('message') ?? '').trim(),
    };
    if (preview) { showResult(data, false); return; }

    pending = true;
    const controls = [...form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | HTMLButtonElement>('input, select, textarea, button')];
    const disabledStates = controls.map(control => control.disabled);
    controls.forEach(control => { control.disabled = true; });
    form.setAttribute('aria-busy', 'true');
    if (label) label.textContent = 'Sending…';
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const payload = {
        ...data,
        marketingConsent: fields.get('marketingConsent') === 'yes',
        source: window.location.pathname,
        ...(web3FormsAccessKey && {
          access_key: web3FormsAccessKey,
          subject: 'New UltraFix™ website enquiry',
          from_name: 'UltraFix™ Website',
        }),
      };
      const response = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload), signal: controller.signal,
      });
      if (!response.ok) throw new Error('Submission failed');
      if (web3FormsAccessKey && (await response.json()).success !== true) throw new Error('Submission rejected');
      showResult(data, true);
    } catch {
      if (status) status.textContent = 'Your enquiry could not be sent. Your message is still here; please try again.';
    } finally {
      window.clearTimeout(timeout);
      pending = false;
      form.removeAttribute('aria-busy');
      controls.forEach((control, index) => { control.disabled = disabledStates[index]; });
      if (label) label.textContent = 'Submit Enquiry';
    }
  });

  widget.querySelector('[data-edit-enquiry]')?.addEventListener('click', () => {
    if (formView) formView.hidden = false;
    if (result) result.hidden = true;
    form.querySelector('input')?.focus();
  });
});
