const button=document.querySelector('#lang');
let arabic=false;
button.addEventListener('click',()=>{
  arabic=!arabic;
  const root=document.documentElement;
  root.lang=arabic?'ar':'en';
  root.dir=arabic?'rtl':'ltr';
  document.querySelectorAll('[data-en]').forEach(el=>{
    el.innerHTML=arabic?el.dataset.ar:el.dataset.en;
  });
  button.textContent=arabic?'English':'العربية';
  button.setAttribute('aria-label',arabic?'Switch to English':'التبديل إلى العربية');
  document.title=arabic?'Auvyrian AI | تصميم مواقع للأردن ودبي':'Auvyrian AI | Websites built to win attention';
});
