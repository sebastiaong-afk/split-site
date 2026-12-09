(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('menu');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Abrir menu');
      }
    });
  }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reveals = document.querySelectorAll('.reveal');
  function showReveals() {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
  if (reduce.matches || !('IntersectionObserver' in window)) {
    showReveals();
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  var layers = [
    { el: document.querySelector('.depth-papel'), max: 36, rate: -0.04 },
    { el: document.querySelector('.depth-luz'), max: 32, rate: 0.05 },
    { el: document.querySelector('.depth-geo'), max: 40, rate: 0.035 },
    { el: document.querySelector('.depth-balanca'), max: 44, rate: -0.045 }
  ].filter(function (layer) { return layer.el; });

  function clamp(value, max) {
    return Math.max(-max, Math.min(max, value));
  }
  function paint() {
    if (reduce.matches) return;
    var y = window.scrollY || window.pageYOffset || 0;
    layers.forEach(function (layer) {
      var shift = clamp(y * layer.rate, layer.max);
      layer.el.style.transform = 'translate3d(0,' + shift.toFixed(2) + 'px,0)';
    });
  }
  function clearMotion() {
    document.documentElement.classList.remove('js');
    layers.forEach(function (layer) { layer.el.style.transform = ''; });
  }
  var listening = false;
  function onScroll() {
    if (reduce.matches) return;
    window.requestAnimationFrame(paint);
  }
  function applyMotionPreference() {
    if (reduce.matches) {
      clearMotion();
      return;
    }
    document.documentElement.classList.add('js');
    if (!listening) {
      window.addEventListener('scroll', onScroll, { passive: true });
      listening = true;
    }
    paint();
  }
  applyMotionPreference();
  if (reduce.addEventListener) reduce.addEventListener('change', applyMotionPreference);

  var inp = document.getElementById('usuarios');
  var out = document.getElementById('resultado');
  function brl(value) {
    return 'R$ ' + value.toLocaleString('pt-BR', { minimumFractionDigits: 0 });
  }
  function calc() {
    var n = parseInt(inp.value, 10);
    if (!n || n < 1) {
      out.textContent = 'Digite o número de usuários.';
      return;
    }
    if (n <= 20) out.textContent = brl(1800) + ' por mês';
    else if (n <= 60) out.textContent = brl(1800 + (n - 20) * 60) + ' por mês';
    else out.textContent = 'Acima de 60 usuários: orçamento sob consulta.';
  }
  if (inp && out) {
    inp.addEventListener('input', calc);
    calc();
  }
})();
