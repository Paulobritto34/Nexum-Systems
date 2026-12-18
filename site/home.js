(() => {
  const oldFleetSections = new Set(['#fleet', '#ocupacao', '#tour', '#otimizacao', '#fluxo']);
  const oldInspectSections = new Map([['#dores', 'inspect/#fluxo'], ['#recebimento', 'inspect/#inspect-receber'], ['#recursos', 'inspect/#telas']]);
  function redirectOldLink() {
    if (oldInspectSections.has(location.hash)) {
      location.replace(new URL(oldInspectSections.get(location.hash), location.href));
      return true;
    }
    if (oldFleetSections.has(location.hash)) {
      location.replace(new URL('fleet/' + (location.hash === '#fleet' ? '' : location.hash === '#otimizacao' ? '#roteirizacao' : '#fluxo'), location.href));
      return true;
    }
    if (['#comecar', '#paraquem', '#diferenciais', '#faq'].includes(location.hash)) {
      const redirect = location.hash === '#comecar' ? '#contato' : 'inspect/' + (location.hash === '#faq' ? '#faq-titulo' : '');
      location.replace(new URL(redirect, location.href));
      return true;
    }
    return false;
  }
  if (redirectOldLink()) return;
  window.addEventListener('hashchange', redirectOldLink);
  const form = document.querySelector('#form-contato');
  const select = document.querySelector('#produto-contato');
  if (!form || !select) return;
  form.hidden = false;
  const topics = new Map([['inspect', 'Nexum Inspect'], ['fleet', 'Nexum Fleet'], ['projeto', 'Projeto sob medida']]);
  const topic = topics.get(new URLSearchParams(location.search).get('assunto'));
  if (topic) select.value = topic;
  const whatsapp = document.querySelector('[data-whatsapp]');
  if (whatsapp) {
    const whatsappBase = new URL(whatsapp.href);
    const messages = new Map([
      ['Nexum Inspect', 'Olá! Quero ver uma demonstração do Nexum Inspect para minha operação.'],
      ['Nexum Fleet', 'Olá! Quero ver como o Nexum Fleet pode ajudar a planejar e otimizar minhas rotas.'],
      ['Projeto sob medida', 'Olá! Quero conversar sobre um sistema sob medida para minha operação.'],
      ['Outro assunto', 'Olá! Vim pelo site da Nexum e gostaria de conversar.']
    ]);
    function updateWhatsapp() {
      const url = new URL(whatsappBase);
      url.searchParams.set('text', messages.get(select.value) || messages.get('Outro assunto'));
      whatsapp.href = url.href;
    }
    if (topic) updateWhatsapp();
    select.addEventListener('change', updateWhatsapp);
    for (const link of document.querySelectorAll('[data-topic]')) {
      link.addEventListener('click', () => { select.value = link.dataset.topic; updateWhatsapp(); });
    }
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const subject = 'Contato pelo site: ' + fields.get('produto');
    const body = 'Nome: ' + fields.get('nome') + '\n\n' + fields.get('mensagem');
    location.href = 'mailto:contato@nexumsystems.com.br?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
