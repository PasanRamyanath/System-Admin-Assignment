document.addEventListener('DOMContentLoaded',function(){
  function setupToggle(btnId,linksId){
    var btn=document.getElementById(btnId);var links=document.getElementById(linksId);
    if(!btn||!links)return;btn.addEventListener('click',function(){
      var isOpen = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }
  setupToggle('navToggle','navLinks');setupToggle('navToggle2','navLinks2');setupToggle('navToggle3','navLinks3');setupToggle('navToggle4','navLinks4');
  
  document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var href=a.getAttribute('href');if(href.length>1){e.preventDefault();var el=document.querySelector(href);if(el){el.scrollIntoView({behavior:'smooth',block:'start'})}}})});
  var forms=document.querySelectorAll('form');forms.forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();alert('This is a static demo. Form submission requires a backend endpoint.')})});
});
