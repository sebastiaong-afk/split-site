/* Split Jurídico — versão A (experimento). Sem dependências. */
(function () {
  "use strict";
  var doc = document.documentElement;

  /* Menu mobile */
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("menu");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var aberto = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", aberto ? "true" : "false");
      btn.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Abrir menu");
      }
    });
  }

  /* Revelar ao rolar (com movimento reduzido o CSS já mostra tudo) */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* Simulador de preço — mesma tabela da página */
  var inp = document.getElementById("usuarios");
  var out = document.getElementById("resultado");
  function brl(v) { return "R$ " + v.toLocaleString("pt-BR"); }
  function calcular() {
    if (!inp || !out) return;
    var n = parseInt(inp.value, 10);
    if (!n || n < 1) { out.textContent = "Informe um número de usuários."; return; }
    if (n <= 20) out.textContent = n + (n === 1 ? " usuário" : " usuários") + ": " + brl(1800) + " por mês (valor base).";
    else if (n <= 60) out.textContent = n + " usuários: " + brl(1800 + (n - 20) * 60) + " por mês (1.800 + " + (n - 20) + " × 60).";
    else out.textContent = n + " usuários: orçamento sob consulta.";
  }
  if (inp) { inp.addEventListener("input", calcular); calcular(); }

  /* Papel (camada mais distante): só carrega depois do load, para não
     competir com o conteúdo do hero no LCP. */
  function ligarImagens() { doc.classList.add("img-on"); }
  if (document.readyState === "complete") ligarImagens();
  else window.addEventListener("load", ligarImagens);

  /* Parallax das 4 camadas, do mais distante ao mais próximo:
     papel: até 12% da altura da tela ao longo da página inteira;
     luz: 0,25 × rolagem enquanto o hero está na tela;
     geometria: até ±40 px conforme a seção passa pela tela;
     balança: até ±70 px (camada mais próxima, maior deslocamento). */
  var mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  var camadas = {
    papel: document.querySelector('[data-camada="papel"]'),
    luz: document.querySelector('[data-camada="luz"]'),
    geometria: document.querySelector('[data-camada="geometria"]'),
    balanca: document.querySelector('[data-camada="balanca"]')
  };
  var pendente = false, ligado = false;

  function centro(el, amplitude) {
    var sec = el.parentElement.getBoundingClientRect();
    var vh = window.innerHeight;
    if (sec.bottom < -100 || sec.top > vh + 100) return null; /* fora da tela: não mexe */
    /* progresso de -1 (entrando por baixo) a 1 (saindo por cima) */
    var prog = ((vh / 2) - (sec.top + sec.height / 2)) / ((vh + sec.height) / 2);
    prog = Math.max(-1, Math.min(1, prog));
    return prog * amplitude;
  }
  function set(el, px) { if (el && px !== null) el.style.setProperty("--ty", px.toFixed(1) + "px"); }

  function atualizar() {
    pendente = false;
    var y = window.scrollY || window.pageYOffset;
    var max = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (camadas.papel) set(camadas.papel, -(y / max) * window.innerHeight * 0.06 * 2);
    if (camadas.luz && y < window.innerHeight * 1.5) set(camadas.luz, y * 0.25);
    if (camadas.geometria) set(camadas.geometria, centro(camadas.geometria, 40));
    if (camadas.balanca) set(camadas.balanca, centro(camadas.balanca, 70));
  }
  function aoRolar() { if (!pendente) { pendente = true; requestAnimationFrame(atualizar); } }

  function ligar() {
    if (ligado) return; ligado = true;
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar, { passive: true });
    atualizar();
  }
  function desligar() {
    ligado = false;
    window.removeEventListener("scroll", aoRolar);
    window.removeEventListener("resize", aoRolar);
    Object.keys(camadas).forEach(function (k) { if (camadas[k]) camadas[k].style.removeProperty("--ty"); });
  }
  function aplicar() { if (mq.matches) desligar(); else ligar(); }
  aplicar();
  if (mq.addEventListener) mq.addEventListener("change", aplicar);
  else if (mq.addListener) mq.addListener(aplicar);
})();
