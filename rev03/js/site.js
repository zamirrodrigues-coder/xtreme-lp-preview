/* Xtreme Leader rev03: menu, slider das lideranças, vídeo e formulário. */

(function () {
  'use strict';

  /* Menu mobile */
  var hamburguer = document.querySelector('.topo-hamburguer');
  var menu = document.querySelector('.topo-menu');
  if (hamburguer && menu) {
    hamburguer.addEventListener('click', function () {
      var aberto = menu.classList.toggle('aberto');
      hamburguer.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      hamburguer.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('aberto');
        hamburguer.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* Slider das lideranças: páginas de 3 no desktop, 2 no tablet, 1 no celular */
  var slider = document.querySelector('.slider');
  if (slider) {
    var trilho = slider.querySelector('.slider-trilho');
    var perfis = trilho.children.length;
    var pontosCaixa = slider.querySelector('.slider-pontos');
    var pagina = 0;

    function porPagina() {
      if (window.innerWidth <= 768) return 1;
      if (window.innerWidth <= 900) return 2;
      return 3;
    }

    function totalPaginas() {
      return Math.ceil(perfis / porPagina());
    }

    function desenharPontos() {
      pontosCaixa.innerHTML = '';
      for (var i = 0; i < totalPaginas(); i++) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Ir para a página ' + (i + 1) + ' de lideranças');
        if (i === pagina) b.setAttribute('aria-current', 'true');
        (function (destino) {
          b.addEventListener('click', function () { irPara(destino); });
        })(i);
        pontosCaixa.appendChild(b);
      }
    }

    function irPara(nova) {
      var total = totalPaginas();
      pagina = (nova + total) % total;
      trilho.style.transform = 'translateX(-' + (pagina * 100) + '%)';
      desenharPontos();
    }

    slider.querySelector('[data-passo="-1"]').addEventListener('click', function () { irPara(pagina - 1); });
    slider.querySelector('[data-passo="1"]').addEventListener('click', function () { irPara(pagina + 1); });
    window.addEventListener('resize', function () { irPara(0); });
    desenharPontos();
  }

  /* Vídeo do depoimento */
  var video = document.getElementById('video-depoimento');
  var play = document.querySelector('.video-play');
  if (video && play) {
    play.addEventListener('click', function () {
      play.style.display = 'none';
      video.setAttribute('controls', '');
      video.play();
    });
  }

  /* Formulário: abre o WhatsApp da equipe com a mensagem pronta */
  var form = document.getElementById('form-orientacoes');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = form.elements.nome.value.trim();
      var email = form.elements.email.value.trim();
      var tel = form.elements.telefone.value.trim();
      var msg = 'Olá! Sou ' + nome + '. Quero receber as orientações para a próxima turma do Xtreme Leader.';
      if (email || tel) {
        msg += ' Meus contatos: ' + [email, tel].filter(Boolean).join(' / ') + '.';
      }
      window.open('https://wa.me/5551994074227?text=' + encodeURIComponent(msg), '_blank');
    });
  }
})();
