const btn=document.querySelector('[data-lang]');let ar=false;
btn.addEventListener('click',()=>{ar=!ar;document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';document.querySelectorAll('[data-en]').forEach(e=>e.innerHTML=ar?e.dataset.ar:e.dataset.en);btn.textContent=ar?'English':'العربية';});
