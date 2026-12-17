/* Configure with the official international WhatsApp number, digits only. */
window.OLABRIDGE_WHATSAPP_NUMBER = window.OLABRIDGE_WHATSAPP_NUMBER || '2290168200003';
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('[data-course-signup]');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const option = form.querySelector('[name="course"]')?.selectedOptions[0];
    if (!option) return;
    const msg = [
      'Bonjour OlaBridge Academy, je souhaite m’inscrire à la ' + option.dataset.label + '.',
      '',
      'Nom complet : ' + data.get('full_name'),
      'Mon WhatsApp : ' + data.get('phone'),
      'Pays : ' + data.get('country'),
      data.get('email') ? 'E-mail : ' + data.get('email') : '',
      'Session : 26 décembre 2026',
      'Prix : ' + Number(option.dataset.promotion).toLocaleString('fr-FR') + ' FCFA',
      '',
      'Merci de m’indiquer les prochaines étapes et les modalités de paiement.'
    ].filter(Boolean).join('\n');
    const number = String(window.OLABRIDGE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
    if (!number) { alert('Le numéro WhatsApp officiel doit être configuré dans assets/js/static-registration.js.'); return; }
    window.open('https://wa.me/' + number + '?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  });
});
