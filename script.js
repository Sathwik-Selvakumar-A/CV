(function(){
 var m=document.querySelector('.menu'),l=document.getElementById('nav-list');
 if(m&&l){m.addEventListener('click',function(){var o=l.classList.toggle('open');m.setAttribute('aria-expanded',o)});
  l.addEventListener('click',function(e){if(e.target.tagName==='A'){l.classList.remove('open');m.setAttribute('aria-expanded','false')}})}
 document.querySelectorAll('.frame img').forEach(function(i){
  function ok(){i.parentNode.classList.add('has')}
  if(i.complete&&i.naturalWidth>0)ok();else i.addEventListener('load',ok);
 });
 var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
