(() => {
  const session = {
    id: 'pedro-proenca-cunha',
    date: '2027-01-12',
    time: '14h15',
    title: 'Da identificação ao uso turístico de património — O património construído judaico medieval de Coimbra — A Judiaria Antiga, na Alta, e a Judiaria de Sansão, na Baixa',
    short: 'O património construído judaico medieval de Coimbra',
    name: 'Pedro Proença Cunha',
    affiliation: 'Departamento de Ciências da Terra da UC · MARE',
    poster: 'assets/aulas-abertas/pedro-proenca-cunha-2027.jpg',
    place: 'Salão Nobre da UTL · Rua das Romeiras, Lote 3, Casa Branca, Coimbra',
    contact: 'anaigeral@sapo.pt',
    summary: 'Na Alta de Coimbra, a Judiaria Antiga é prévia a 1130. Identificámos uma provável parte da sinagoga e a localização do seu <em>mikveh</em>, bem como uma área residencial fechada e com uma cisterna. Por volta de 1360, o Rei ordenou a saída para a Baixa, fazendo-se a Judiaria de Sansão e um novo <em>mikveh</em>, que estudámos cientificamente. Em 1496, o Rei decretou a desativação desta Judiaria e a proibição das práticas judaicas.'
  };
  const s = session;
  const lisbon = new Intl.DateTimeFormat('sv-SE', {timeZone:'Europe/Lisbon',year:'numeric',month:'2-digit',day:'2-digit'});
  const date = new Date(s.date+'T12:00:00Z');
  const label = date.toLocaleDateString('pt-PT',{dateStyle:'long',timeZone:'Europe/Lisbon'});
  const day = date.toLocaleDateString('pt-PT',{weekday:'long',timeZone:'Europe/Lisbon'});
  const when = day[0].toUpperCase()+day.slice(1)+', '+label+' · '+s.time;
  const grid = document.querySelector('.open-classes-grid');
  const search = document.querySelector('#pesquisa');
  const menu = document.querySelector('.nav-link[href="aulas-abertas.html"]');
  const photo = '<img src="'+s.poster+'" width="1414" height="2000" alt="Cartaz da Aula Aberta de '+s.name+'">';
  const poster = '<figure class="open-class-poster"><a href="'+s.poster+'" target="_blank" rel="noopener" aria-label="Ampliar o cartaz de '+s.name+' numa nova janela">'+photo+'</a></figure>';
  const badge = '<p class="aa-label">Próxima Aula Aberta</p>';
  const speaker = '<p><strong>'+s.name+'</strong><br>'+s.affiliation+'</p>';
  const limit = '<p><strong>Lugares limitados · Inscrição obrigatória</strong></p>';
  let previous;
  function refresh() {
    const active = lisbon.format(new Date()) <= s.date;
    if (previous === active) return;
    previous = active;
    document.querySelectorAll('[data-aa-event]').forEach(el => el.remove());
    if(menu) {
      menu.classList.toggle('aa-dot',active);
      if(active) menu.setAttribute('aria-label','Aulas Abertas — próxima sessão anunciada');
      else menu.removeAttribute('aria-label');
    }
    if(active && search) search.insertAdjacentHTML('beforebegin',`
      <aside data-aa-event class="container aa-wrap"><a class="aa-banner" href="aulas-abertas.html#${s.id}">
      <div class="aa-info">${badge}<h2>${s.short}</h2>${speaker}<p class="aa-when">${when}</p>${limit}
      <span class="btn">Conhecer a Aula Aberta →</span></div><div aria-hidden="true">${photo}</div></a></aside>`);
    if(!grid) return;
    if(active) {
      const subject = encodeURIComponent('Inscrição na Aula Aberta de '+s.name+' — '+label);
      grid.parentElement.insertAdjacentHTML('afterbegin',`
        <article data-aa-event id="${s.id}" class="open-class-card aa-feature">
        <div class="aa-info">${badge}<p class="aa-when">${when}</p>
        <h2>${s.title}</h2>${speaker}<p class="aa-summary">${s.summary}</p>
        <p>${s.place}</p>${limit}
        <a class="btn" href="mailto:${s.contact}?subject=${subject}">Inscrições e informações</a>
        <p>Secretaria da ANAI · ${s.contact}</p></div>${poster}</article>`);
    } else {
      grid.insertAdjacentHTML('afterbegin',`<article data-aa-event id="${s.id}" class="open-class-card">
        <div class="open-class-details"><p class="eyebrow">Aula Aberta</p><h2>${s.title}</h2>
        <p class="open-class-date">${label}</p><p class="open-class-speaker">${s.name}</p>
        <p class="open-class-summary">${s.summary}</p></div>${poster}</article>`);
    }
  }
  refresh();
  window.addEventListener('pageshow',refresh);
  document.addEventListener('visibilitychange',refresh);
  setInterval(refresh,30000);
})();