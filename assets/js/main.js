// JS mínimo: menú móvil, año en footer, validación simple del formulario
document.addEventListener('DOMContentLoaded', function(){
  // toggle menu
  const toggle = document.querySelector('.header__toggle');
  const nav = document.querySelector('.header__nav');
  toggle && toggle.addEventListener('click', ()=>{
    if(nav.style.display === 'block') nav.style.display = '';
    else nav.style.display = 'block';
  });

  // year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // form validation
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      let valid = true;
      const fields = form.querySelectorAll('.contact-form__field');
      fields.forEach(field => field.classList.remove('contact-form__field--error'));
      // name
      const name = form.querySelector('#name');
      if(!name.value.trim()){ valid = false; name.closest('.contact-form__field').classList.add('contact-form__field--error'); }
      // email
      const email = form.querySelector('#email');
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!emailRe.test(email.value.trim())){ valid = false; email.closest('.contact-form__field').classList.add('contact-form__field--error'); }
      // message
      const message = form.querySelector('#message');
      if(!message.value.trim()){ valid = false; message.closest('.contact-form__field').classList.add('contact-form__field--error'); }

      if(valid){
        form.reset();
        success.hidden = false;
        setTimeout(()=> success.hidden = true, 3500);
      }
    });
  }
});