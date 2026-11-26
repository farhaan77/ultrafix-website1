document.querySelectorAll<HTMLFormElement>('[data-enquiry-form]').forEach(form => {
  const widget = form.closest<HTMLElement>('[data-enquiry-widget]');
  if (!widget) return;
  const formView = widget.querySelector<HTMLElement>('[data-enquiry-form-view]');
  const result = widget.querySelector<HTMLElement>('[data-enquiry-preview]');
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('[data-form-submit]');
  const label = form.querySelector<HTMLElement>('[data-submit-label]');
  const endpoint = form.dataset.endpoint ?? '';
  const preview = !endpoint;
  let pending = false;
  if (submit) submit.disabled = false;

  const params = new URLSearchParams(window.location.search);
  const product = form.elements.namedItem('product');
  const enquiryType = form.elements.namedItem('enquiryType');
  if (product instanceof HTMLSelectElement) {
    const requested = params.get('product') ?? '';
    const option = [...product.options].find(item => item.value === requested || item.textContent === requested);
    if (option) product.value = option.value;
  }
  if (enquiryType instanceof HTMLSelectElement) {
    const requested = params.get('enquiry');
    if ([...enquiryType.options].some(item => item.value === requested)) enquiryType.value = requested!;
  }
  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach(input => {
    input.addEventListener('input', () => input.setCustomValidity(''));
  });

  function showResult(data: Record<string, string>, sent: boolean) {
    for (const field of ['name', 'email', 'phone', 'enquiryType', 'product', 'message']) {
      const output = widget!.querySelector(`[data-preview-${field}]`);
      if (output) output.textContent = data[field] || (field === 'product' ? 'Help me choose a product' : 'Not provided');
    }
    if (formView) formView.hidden = true;
    if (result) result.hidden = false;
    const title = widget!.querySelector<HTMLElement>('[data-result-title]');
    const message = widget!.querySelector('[data-result-message]');
    if (title) title.textContent = sent ? 'Thank you for your enquiry.' : 'Your enquiry preview';
    if (message) message.textContent = sent ? 'Your message has been sent. The UltraFix™ team will be in touch.' : 'This is a preview. No message has been sent.';
    const edit = widget!.querySelector('[data-edit-enquiry]');
    if (edit) edit.textContent = sent ? 'Write Another Enquiry' : 'Edit Enquiry';
    if (sent) form.reset();
    title?.focus();
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending) return;
    if (status) status.textContent = '';
    for (const name of ['name', 'message']) {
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
    const data = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, String(value).trim()]));
    delete data.company_website;
    if (product instanceof HTMLSelectElement) data.product = product.selectedOptions[0]?.textContent ?? '';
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
      const response = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, source: window.location.pathname }), signal: controller.signal,
      });
      if (!response.ok) throw new Error('Submission failed');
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
