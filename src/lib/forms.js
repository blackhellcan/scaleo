// Where the site's forms go. TO CONNECT: the site is static (GitHub Pages),
// so nothing is sent yet. Point this at a form endpoint (Formspree, a
// WordPress form, a CRM webhook) or a booking tool before launch.
export async function submitForm(kind, data) {
  if (import.meta.env.DEV) console.info('[form]', kind, data);
  await new Promise((r) => setTimeout(r, 600));
  return { ok: true };
}

// open a modal from code: openModal('fit' | 'enquiry' | 'contact' | 'call', { stage, service, audit })
export function openModal(kind, opts = {}) {
  window.dispatchEvent(new CustomEvent('scaleo:modal', { detail: { kind, ...opts } }));
}
