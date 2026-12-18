(() => {
  const oldFleetSections = new Set(['#fleet', '#ocupacao', '#tour', '#otimizacao', '#fluxo']);
  const oldInspectSections = new Map([['#dores', 'inspect/#fluxo'], ['#recebimento', 'inspect/#inspect-receber'], ['#recursos', 'inspect/#telas']]);
  function redirectOldLink() {
    if (oldInspectSections.has(location.hash)) {
      location.replace(new URL(oldInspectSections.get(location.hash), location.href));
      return true;
    }
    if (oldFleetSections.has(location.hash)) {
      location.replace(new URL('fleet/' + (location.hash === '#fleet' ? '' : '#fluxo'), location.href));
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
  for (const link of document.querySelectorAll('[data-topic]')) {
    link.addEventListener('click', () => { select.value = link.dataset.topic; });
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const subject = 'Contato pelo site: ' + fields.get('produto');
    const body = 'Nome: ' + fields.get('nome') + '\n\n' + fields.get('mensagem');
    location.href = 'mailto:contato@nexumsystems.com.br?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
