/* ==========================================================================
   Tinta para Azulejo | Criando Cores — script (JavaScript puro, sem dependências)
   Edite este arquivo e gere script.min.js (ver README.md).
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     CONFIGURAÇÃO CENTRAL DOS MARKETPLACES
     - Altere aqui os links de compra; todos os botões com data-store
       correspondente são atualizados automaticamente.
     - Para incluir um novo marketplace no futuro: adicione uma entrada
       aqui com ativo: true e crie botões com data-store="<chave>" no HTML.
       Botões de lojas com ativo: false são removidos da página.
     - Os links também estão escritos no HTML (para funcionar sem JavaScript
       e para os buscadores). Ao trocar um link, atualize os dois lugares
       ou faça "localizar e substituir" no index.html.
     ------------------------------------------------------------------ */
  var STORES = {
    shopee: { nome: 'Shopee', url: 'https://s.shopee.com.br/9AQWeZONUS', ativo: true },
    mercadolivre: { nome: 'Mercado Livre', url: 'https://meli.la/24yXV47', ativo: true }
  };

  var PRODUTO = 'Tinta para Azulejo Criando Cores';
  var corAtual = { slug: 'cinza-neblina', nome: 'Cinza Neblina' };

  /* ------------------------------------------------------------------
     EVENTOS DE CONVERSÃO (preparado para Google Analytics 4)
     Nada é enviado a terceiros enquanto o GA4 não for instalado.
     Quando houver gtag() configurado (e consentimento, quando exigido),
     os eventos são enviados; também são empilhados em window.dataLayer
     para uso com o Google Tag Manager.
     ------------------------------------------------------------------ */
  function track(evento, params) {
    params = params || {};
    params.produto = PRODUTO;
    if (window.dataLayer && typeof window.dataLayer.push === 'function') {
      window.dataLayer.push(Object.assign({ event: evento }, params));
    }
    if (typeof window.gtag === 'function') window.gtag('event', evento, params);
  }

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Links de compra */
  $$('[data-store]').forEach(function (a) {
    var cfg = STORES[a.getAttribute('data-store')];
    if (!cfg || !cfg.ativo) { a.parentNode && a.parentNode.removeChild(a); return; }
    a.href = cfg.url;
    a.target = '_blank';
    a.rel = 'sponsored noopener noreferrer';
    a.addEventListener('click', function () {
      var key = a.getAttribute('data-store');
      track(key === 'shopee' ? 'clique_shopee' : key === 'mercadolivre' ? 'clique_mercado_livre' : 'clique_' + key, {
        marketplace: cfg.nome,
        cor_selecionada: corAtual.nome,
        localizacao_botao: a.getAttribute('data-local') || ''
      });
    });
  });

  /* Menu mobile */
  var btn = $('.menu-btn'), nav = $('#menu');
  if (btn && nav) {
    var fechar = function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', function () {
      var abrir = btn.getAttribute('aria-expanded') !== 'true';
      nav.classList.toggle('open', abrir);
      btn.setAttribute('aria-expanded', String(abrir));
    });
    $$('a', nav).forEach(function (l) { l.addEventListener('click', fechar); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { fechar(); btn.focus(); } });
  }

  /* Comparador antes e depois */
  $$('.ba').forEach(function (fig) {
    var box = $('.ba-box', fig), range = $('input', fig), usado = false;
    var set = function () {
      box.style.setProperty('--pos', range.value + '%');
      range.setAttribute('aria-valuetext', range.value + '% depois');
      if (!usado) { usado = true; track('interacao_antes_depois', { ambiente: fig.getAttribute('data-ba') }); }
    };
    range.addEventListener('input', set);
  });

  /* Catálogo de cores */
  var img = $('#cat-img'), nome = $('#cat-nome'), nome2 = $('#cat-nome2');
  var base = 'assets/images/produtos/tinta-para-azulejo-';
  function selecionar(sw, silencioso) {
    var slug = sw.getAttribute('data-cor'), n = sw.getAttribute('data-nome');
    $$('.sw[aria-pressed="true"]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    sw.setAttribute('aria-pressed', 'true');
    corAtual = { slug: slug, nome: n };
    if (img) {
      img.classList.add('loading');
      img.onload = function () { img.classList.remove('loading'); };
      img.srcset = base + slug + '-480.webp 480w, ' + base + slug + '.webp 800w';
      img.src = base + slug + '-480.webp';
      img.alt = 'Tinta para azulejo ' + n + ' da Criando Cores';
    }
    if (nome) nome.textContent = n;
    if (nome2) nome2.textContent = n;
    if (!silencioso) {
      track('selecao_cor', { cor_selecionada: n });
      if (history.replaceState) history.replaceState(null, '', '#cor-' + slug);
    }
  }
  $$('.sw').forEach(function (sw) {
    sw.addEventListener('click', function () {
      selecionar(sw);
      if (window.matchMedia('(max-width: 959px)').matches && img) {
        var r = img.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) $('.cat-view').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  // Link direto para uma cor: tintaparaazulejo.com.br/#cor-verde-oliva
  var m = location.hash.match(/^#cor-([a-z-]+)$/);
  if (m) {
    var alvo = $('.sw[data-cor="' + m[1] + '"]');
    if (alvo) { selecionar(alvo, true); var c = $('#cores'); if (c) c.scrollIntoView(); }
  } else {
    var t = $('.sw[data-cor="cinza-neblina"]');
    if (t) t.setAttribute('aria-pressed', 'true');
  }

  /* Zoom da imagem */
  var dlg = $('#zoom'), zImg = $('#zoom-img'), zBtn = $('.cat-zoom');
  if (zBtn && dlg && zImg) {
    zBtn.addEventListener('click', function () {
      zImg.src = base + corAtual.slug + '.webp';
      zImg.alt = 'Tinta para azulejo ' + corAtual.nome + ' da Criando Cores, imagem ampliada';
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else window.open(zImg.src, '_blank', 'noopener');
      track('ampliar_imagem', { cor_selecionada: corAtual.nome });
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  /* FAQ */
  $$('.faq details').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) track('abrir_faq', { pergunta: ($('summary', d) || {}).textContent || '' });
    });
  });

  /* Visualização da ficha técnica e barra mobile de compra */
  if ('IntersectionObserver' in window) {
    var ficha = $('#ficha-tecnica'), visto = false;
    if (ficha) {
      new IntersectionObserver(function (es, o) {
        es.forEach(function (e) { if (e.isIntersecting && !visto) { visto = true; track('visualizar_ficha_tecnica', {}); o.disconnect(); } });
      }, { threshold: 0.4 }).observe(ficha);
    }
    var bar = $('#buybar'), heroCtas = $('.hero .ctas'), final = $('#comprar');
    if (bar && heroCtas) {
      var heroVis = true, finalVis = false;
      var upd = function () { bar.classList.toggle('show', !heroVis && !finalVis); };
      new IntersectionObserver(function (es) { heroVis = es[0].isIntersecting; upd(); }).observe(heroCtas);
      if (final) new IntersectionObserver(function (es) { finalVis = es[0].isIntersecting; upd(); }).observe(final);
    }
  } else {
    var b2 = $('#buybar'); if (b2) b2.classList.add('show');
  }

  var ano = $('#ano'); if (ano) ano.textContent = new Date().getFullYear();
})();
