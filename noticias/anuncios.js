/* Anúncios da página de notícias.
   Cada espaço tem tamanho fixo (formatos padrão IAB), reservado no CSS antes de o anúncio chegar: a página não pula
   e o anúncio não se reformata. Para ligar, preencha `cliente` com o código da conta do Google AdSense (ca-pub-...)
   e, em cada espaço, o `slot` do bloco de anúncio criado no painel do AdSense com o MESMO tamanho (bloco "de display",
   tamanho fixo, nunca "responsivo"). Deixe os Anúncios automáticos DESLIGADOS no painel: eles inserem anúncios fora
   destes espaços e mudam o layout. Ao ligar, crie também o arquivo /ads.txt na raiz do site com a linha que o AdSense mostra.
   Enquanto `cliente` estiver vazio, os espaços ficam escondidos no site publicado e aparecem como moldura de exemplo
   na prévia (fora de panoramaip.com.br) ou com ?espacos=1 no endereço. */
(function () {
  var CONFIG = {
    rede: 'adsense',
    cliente: '',            // ex.: 'ca-pub-1234567890123456'
    espacos: {
      // nome: tamanho no computador [largura, altura], no celular (até 767px) e o código do bloco
      'topo':         { pc: [728, 90],  cel: [320, 100], slot: '', slotCel: '' },
      'meio':         { pc: [300, 250], cel: [300, 250], slot: '' },
      'lateral':      { pc: [300, 250], cel: [300, 250], slot: '' },
      'lateral-alto': { pc: [300, 600], cel: null,       slot: '' }  // só no computador
    }
  };

  var root = document.documentElement;
  var ligado = /^ca-pub-\d{10,20}$/.test(CONFIG.cliente);
  var publicado = /(^|\.)panoramaip\.com\.br$/.test(location.hostname);
  var amostra = !ligado && (!publicado || /[?&]espacos=1\b/.test(location.search));
  if (ligado) root.classList.add('anuncios-on');
  else if (amostra) root.classList.add('anuncios-on', 'anuncios-amostra');

  function celular() { return window.matchMedia('(max-width: 767px)').matches; }

  function preencher() {
    if (!ligado && !amostra) return;
    var cel = celular(), algum = false;
    [].forEach.call(document.querySelectorAll('.anuncio[data-slot]'), function (box) {
      var e = CONFIG.espacos[box.getAttribute('data-slot')];
      var caixa = box.querySelector('.anuncio-caixa');
      var tam = e && (cel ? e.cel : e.pc);
      if (!tam || !caixa || caixa.firstChild) return;
      if (amostra) { caixa.setAttribute('data-tamanho', tam[0] + ' × ' + tam[1]); return; }
      var slot = cel && e.slotCel ? e.slotCel : e.slot;
      if (!/^\d{6,20}$/.test(slot)) return;
      var ins = document.createElement('ins');
      ins.className = 'adsbygoogle';
      ins.style.display = 'inline-block';
      ins.style.width = tam[0] + 'px';
      ins.style.height = tam[1] + 'px';
      ins.setAttribute('data-ad-client', CONFIG.cliente);
      ins.setAttribute('data-ad-slot', slot);
      caixa.appendChild(ins);
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      algum = true;
    });
    if (algum && !document.getElementById('adsbygoogle-js')) {
      var s = document.createElement('script');
      s.id = 'adsbygoogle-js';
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(CONFIG.cliente);
      document.head.appendChild(s);
    }
  }

  window.PanoramaAnuncios = { preencher: preencher, config: CONFIG };
})();
