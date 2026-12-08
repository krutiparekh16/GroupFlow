// ===== EDIT ONLY THIS BLOCK =====
const SITE = {
  email: 'hello@example.com',        // your support email (shown on Contact + Privacy pages)
  whatsapp: '',                      // WhatsApp number with country code, digits only, e.g. '919876543210'. Leave '' to hide.
  installUrl: '',                    // your Chrome Web Store link once published. Leave '' to show "Coming soon".
  updated: '8 December 2026'         // "last updated" date on the Privacy page
};
// ================================

document.querySelectorAll('[data-email]').forEach(a => {
  a.href = 'mailto:' + SITE.email;
  if (!a.dataset.keep) a.querySelector('span') ? (a.querySelector('span').textContent = SITE.email) : (a.textContent = SITE.email);
});
document.querySelectorAll('[data-whatsapp]').forEach(a => {
  if (!SITE.whatsapp) { a.hidden = true; return; }
  a.href = 'https://wa.me/' + SITE.whatsapp + '?text=' + encodeURIComponent('Hi, I have a question about GroupFlow');
  const s = a.querySelector('span'); if (s) s.textContent = '+' + SITE.whatsapp;
});
document.querySelectorAll('[data-install]').forEach(a => {
  if (SITE.installUrl) { a.href = SITE.installUrl; a.target = '_blank'; a.rel = 'noopener'; }
  else { a.href = 'contact.html'; if (a.dataset.soon) a.textContent = a.dataset.soon; }
});
document.querySelectorAll('[data-updated]').forEach(e => { e.textContent = SITE.updated; });
document.querySelectorAll('[data-year]').forEach(e => { e.textContent = new Date().getFullYear(); });

// Pricing toggle: monthly / yearly
const tg = document.querySelector('.toggle');
if (tg) tg.addEventListener('click', e => {
  const b = e.target.closest('button[data-bill]'); if (!b) return;
  tg.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('[data-m]').forEach(el => { el.innerHTML = b.dataset.bill === 'yearly' ? el.dataset.y : el.dataset.m; });
});
