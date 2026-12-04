document.getElementById('year').textContent=new Date().getFullYear();
const toggle=document.getElementById('langToggle');
let language='en';
toggle.addEventListener('click',()=>{
 language=language==='en'?'as':'en';
 document.documentElement.lang=language==='as'?'as':'en';
 document.querySelectorAll('[data-en][data-as]').forEach(el=>{el.textContent=el.dataset[language];});
 toggle.textContent=language==='en'?'অসমীয়া':'English';
});
