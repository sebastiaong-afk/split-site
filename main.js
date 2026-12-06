(function(){
  var btn=document.querySelector('.menu-btn'),nav=document.getElementById('menu');
  if(btn&&nav){
    btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');btn.setAttribute('aria-label',o?'Fechar menu':'Abrir menu');});
    nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});
  }
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}})},{threshold:.1});
    els.forEach(function(e){io.observe(e)});
  }else{els.forEach(function(e){e.classList.add('in')});}
  // Calculadora de preço (regra do dono, 06/12/2026)
  var inp=document.getElementById('usuarios'),out=document.getElementById('resultado');
  function brl(v){return 'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:0});}
  function calc(){
    var n=parseInt(inp.value,10);
    if(!n||n<1){out.textContent='Digite o número de usuários.';return;}
    if(n<=20){out.textContent=brl(1800)+' por mês';}
    else if(n<=60){out.textContent=brl(1800+(n-20)*60)+' por mês';}
    else{out.textContent='Acima de 60 usuários: orçamento sob consulta.';}
  }
  if(inp&&out){inp.addEventListener('input',calc);calc();}
})();
