function toggleMenu(){
  const nav = document.getElementById('navLinks');
  if(getComputedStyle(nav).display === 'none'){
    nav.style.display = 'flex';
    nav.style.flexDirection = 'column';
    nav.style.background = '#0b0b0b';
    nav.style.position = 'absolute';
    nav.style.top = '56px';
    nav.style.right = '12px';
    nav.style.padding = '12px 14px';
    nav.style.border = '1px solid #222';
    nav.style.borderRadius = '12px';
  } else {
    nav.style.display = 'none';
  }
}
function submitForm(e){
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('#name');
  const email = form.querySelector('#email');
  const message = form.querySelector('#message');
  const fields = [name, email, message];

  // Basic validation
  let ok = true;
  fields.forEach(el => {
    const wrap = el.closest('.field');
    if(!el.value.trim() || (el.type==='email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value))) {
      wrap.classList.add('invalid');
      ok = false;
    } else {
      wrap.classList.remove('invalid');
    }
  });
  if(!ok){ return false; }

  const status = document.getElementById('formStatus');
  status.textContent = 'Thanks! Your message has been queued.';

  // Show toast
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(()=> toast.classList.remove('show'), 2800);

  // Let Formspree handle the POST (native submit)
  try { if (form.action && form.method.toUpperCase()==='POST') { form.submit(); } } catch(err) {}

  setTimeout(()=> { form.reset(); status.textContent = ''; }, 1200);
  return false;
}
// Apply Formspree ID from config.js if set
(function(){
  try{
    var form = document.querySelector('form.form-card');
    if(form && window.FORMSPREE_ID && window.FORMSPREE_ID !== 'YOUR_FORM_ID'){
      form.setAttribute('action', 'https://formspree.io/f/' + window.FORMSPREE_ID);
    }
  }catch(e){}
})();
document.getElementById('year').textContent = new Date().getFullYear();