/* Painel do Gustavo, no modelo do Linktree: um cartão por link, liga e desliga, arrasta, e um botão Publicar.
   Demonstração: guarda só neste aparelho. Na versão final, publica() grava no servidor. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], CH = 'gustavo-painel-v3', CHP = 'gustavo-pagina-v3', copia = x => JSON.parse(JSON.stringify(x));
const el = (t, p = {}, ...f) => { const e = document.createElement(t); for (const [k, v] of Object.entries(p)) if (v != null) k in e && k !== 'list' ? e[k] = v : e.setAttribute(k, v); e.append(...f.flat().filter(x => x != null && x !== false)); return e; };
const sv = (d, vb = '0 0 30 18') => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', vb); s.setAttribute('aria-hidden', 'true'); s.innerHTML = d; return s; };
const SETA = () => sv('<path d="M2 4c8 2 10 11 13 11S20 6 28 4"/>'), PONTOS = () => sv([4, 13, 22].map(y => `<circle cx="4" cy="${y}" r="2"/><circle cx="12" cy="${y}" r="2"/>`).join(''), '0 0 16 26');
const limpo = t => (t || '').replace(/\s+/g, ' ').trim(), novoId = () => 'n' + Date.now().toString(36);
const so = t => (t || '').replace(/\D/g, ''), zap = n => { n = so(n); return n.length === 10 || n.length === 11 ? '55' + n : n.length > 11 ? n : ''; };
const bonito = n => { n = so(n).replace(/^55(?=\d{10,11}$)/, ''); return n.replace(/^(\d\d)(\d{4,5})(\d{4})$/, '$1 $2-$3'); };
const site = u => { u = limpo(u); if (!u) return ''; if (!/^https?:\/\//i.test(u)) u = 'https://' + u; try { const x = new URL(u); return /^https?:$/.test(x.protocol) && x.hostname.includes('.') ? x.href.replace(/^http:/, 'https:') : ''; } catch { return ''; } };
const conta = () => limpo(D.insta).replace(/^.*instagram\.com\//i, '').replace(/^@/, '').replace(/[/?\s].*$/, '');
const yt = u => (site(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/) || [])[1];
const ondeVai = u => { const x = new URL(u), h = x.hostname.replace(/^www\./, ''); return h === 'instagram.com' ? (/\/(reel|tv)\//.test(x.pathname) ? 'Abre um vídeo no Instagram' : /\/p\//.test(x.pathname) ? 'Abre um post no Instagram' : 'Abre o Instagram') : yt(u) ? 'Abre um vídeo no YouTube' : /^(wa\.me|api\.whatsapp\.com)$/.test(h) ? 'Abre o WhatsApp' : 'Abre ' + h; };
const resumo = l => l.tipo === 'video' ? 'Toca na própria página' : !site(l.link) ? (l.era ? 'Exemplo, ainda sem link' : 'Falta o endereço') : !l.foto ? 'Falta a imagem' : ondeVai(site(l.link));

/* ---- a página vira partes simples, e as partes viram a página */
let ORIG, PUB, D, abertoId = null, TR = {};
const grupo = q => q.tipo === 'video' || q.link ? 'links' : q.tipo === 'funil' ? 'funil' : q.tipo === 'agenda' ? 'agenda' : 'frases';
function le(p) {
  const a = p.quadros.filter(q => q.parede === 1), d = { versao: p.versao, zap: bonito(p.zap), insta: '@gustavocavalcantef', contato: p.contato, mentorias: p.mentorias, molde: a.map(grupo), links: a.filter(q => grupo(q) === 'links'), frases: a.filter(q => grupo(q) === 'frases'), funil: a.find(q => q.tipo === 'funil'), agenda: a.find(q => q.tipo === 'agenda'), mais: p.quadros.filter(q => q.parede === 2).map(q => ({ ...q, link: q.link || '', era: true })) };
  d.datas = d.agenda.texto.split('\n').filter(Boolean).map((l, i) => { const [q, ...o] = l.split('|'); return { id: 'd' + i, visivel: true, titulo: o.join('|').trim(), quando: q.trim() }; }); return copia(d);
}
/* meia largura sozinha na linha vira largura inteira: a parede nunca fica com buraco */
const encaixa = qs => { const v = qs.filter(q => q.visivel !== false); for (let i = 0; i < v.length; i++) if (v[i].tamanho === 'metade') { if (v[i + 1]?.tamanho === 'metade') i++; else v[i].tamanho = 'inteiro'; } return v; };
function pagina(e) {
  e = copia(e); const fila = { links: e.links, frases: e.frases }, qs = [], vagas = {}; e.molde.forEach(k => vagas[k] = (vagas[k] || 0) + 1);
  for (const k of e.molde) { if (fila[k]) { const n = fila[k].length - vagas[k]--; qs.push(...fila[k].splice(0, Math.max(0, n) + (n >= 0 ? 1 : fila[k].length ? 1 : 0))); } else if (k === 'agenda') qs.push({ ...e.agenda, visivel: e.agenda.visivel && e.datas.some(d => d.visivel), texto: e.datas.filter(d => d.visivel && limpo(d.titulo)).map(d => limpo(d.quando).replace(/\|/g, ' ') + ' | ' + limpo(d.titulo)).join('\n') }); else qs.push(e[k]); }
  const mais = e.mais.map(q => ({ ...q, exemplo: q.era && !site(q.link), tipo: q.foto ? 'foto' : 'desenho' }));
  const t = l => l.map(q => { const { era, ...x } = q; return { ...x, visivel: true, link: site(q.link) }; });
  return { versao: e.versao, zap: zap(e.zap), insta: conta(), contato: e.contato, mentorias: e.mentorias, quadros: [...t(encaixa(qs)).map(q => ({ ...q, parede: 1 })), ...t(encaixa(mais)).map(q => ({ ...q, parede: 2 }))] };
}

/* ---- prévia */
const fr = $('#previa iframe'); let ped, pronta = false;
function previa() { clearTimeout(ped); ped = setTimeout(() => { if (pronta) fr.contentWindow.GUSTAVO.monta(pagina(D)); }, 140); }
function liga() { const w = fr.contentWindow; if (!w.GUSTAVO) return setTimeout(liga, 80); pronta = true; TR = w.GUSTAVO.TRACO; fr.contentDocument.addEventListener('click', ev => { if (ev.target.closest('a')) ev.preventDefault(); }); previa(); maisL?.refaz(); }
const mostra = s => { if (!pronta) return; const w = fr.contentWindow, e = $(s, fr.contentDocument); if (e) setTimeout(() => { const x = $(s, fr.contentDocument); x && w.scrollTo({ top: Math.max(0, x.getBoundingClientRect().top + w.scrollY - Math.max(80, (w.innerHeight - x.offsetHeight) / 2)), behavior: 'smooth' }); }, 180); };

/* ---- guardar e publicar */
const mudou = () => JSON.stringify(D) !== JSON.stringify(PUB);
function guarda(volta) { try { localStorage.setItem(CH, JSON.stringify({ D, PUB })); } catch { avisa('Esta imagem é grande demais para a demonstração. Escolha outra.'); volta?.(); return false; } estado(); previa(); return true; }
function estado() { const m = mudou(); $('#publicar').disabled = !m; $('#estado').textContent = m ? 'Falta publicar' : 'Tudo publicado'; $('#estado').classList.toggle('muda', m); const r = $('.rodape'); if (r) r.hidden = !m; }
let ta; function avisa(t, b, f) { const a = $('#aviso'), bt = $('button', a); $('span', a).textContent = t; bt.hidden = !b; bt.textContent = b || ''; bt.onclick = () => { a.hidden = true; f?.(); }; a.hidden = false; clearTimeout(ta); ta = setTimeout(() => a.hidden = true, b ? 7000 : 3800); }

/* ---- pecas da tela */
const campo = (nome, o, k, x = {}) => { const i = x.area ? el('textarea', { rows: 2, maxLength: x.max || 220, value: o[k] || '' }) : el('input', { type: x.tipo || 'text', inputMode: x.teclado, maxLength: x.max || 80, value: o[k] || '', placeholder: x.ex || '', autocomplete: 'off', autocapitalize: x.cru ? 'none' : null }); const cresce = () => { if (x.area) { i.style.height = 'auto'; i.style.height = i.scrollHeight + 3 + 'px'; } }; i.oninput = () => { o[k] = i.value; cresce(); x.muda?.(); guarda(); }; if (x.foco) i.onfocus = () => mostra(x.foco); requestAnimationFrame(cresce); return el('label', { className: 'c' }, nome, x.dica && el('small', {}, ' ' + x.dica), i); };

const abreFoto = async (a, lado, minimo) => { const b = await createImageBitmap(a, { imageOrientation: 'from-image' }); if (Math.min(b.width, b.height) < minimo) avisa('Foto pequena: pode ficar borrada. Prefira a original, tirada da galeria.'); const s = Math.min(1, lado / Math.max(b.width, b.height)), c = el('canvas', { width: Math.round(b.width * s), height: Math.round(b.height * s) }); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .87); };

function troca(rotulo, atual, poe, foco, lado, minimo, cl) {
  const im = el('img', { alt: 'Imagem atual', className: cl || '' }), i = el('input', { type: 'file', accept: 'image/*', ariaLabel: rotulo }), v = () => { const u = atual(); im.hidden = !u; if (u) im.src = u; };
  i.onchange = async () => { const a = i.files[0]; if (!a) return; try { const nova = await abreFoto(a, lado, minimo), volta = poe(nova); v(); guarda(() => { volta(); v(); }); setTimeout(() => mostra(foco), 900); } catch { avisa('Não consegui abrir esta foto. Tente outra.'); } i.value = ''; }; v();
  return el('div', { className: 'foto' }, im, el('label', { className: 'linha' }, rotulo, i));
}

/* a imagem de cada link: a foto, a cena do vídeo ou o desenho do exemplo */
const desenho = l => { const t = TR[l.desenho]; return t ? 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${t[0]}" fill="none" stroke="#ffd9a8" stroke-width="5"><style>.f{stroke:#a06a3c}</style>${t[1]}</svg>`) : ''; };
const mini = l => !l.foto ? desenho(l) : /^(data|https):/.test(l.foto) ? l.foto : '../' + l.foto;
const medida = u => new Promise(ok => { const i = new Image(); i.onload = () => { const r = Math.min(1.78, Math.max(.7, i.width / i.height)); ok(r.toFixed(3)); }; i.onerror = () => ok('4/5'); i.src = u; });
const imagem = (l, r, foco) => troca(l.foto ? 'Trocar a imagem' : 'Escolher a imagem', () => mini(l), n => { const antes = [l.foto, l.prop, l.tipo]; l.foto = n; if (l.tipo !== 'video') medida(n).then(p => { l.prop = p; guarda(); }); r(); return () => { [l.foto, l.prop, l.tipo] = antes; r(); }; }, foco, 1100, 500, l.foto ? 'rec' : 'traco');
/* lista que arrasta: serve para os links e para as palavras */
function lista(arr, op) {
  const cx = el('div', { className: 'lista' });
  const pinta = () => cx.replaceChildren(...arr.map(cartao));
  function cartao(l) {
    const b = el('b'), s = el('span'), mi = op.mini && el('img', { className: 'mini', alt: '', draggable: false }), r = () => { if (mi) { const u = mini(l); mi.classList.toggle('sem', !u); mi.classList.toggle('larga', !!op.larga); mi.onload = () => { if (mi.naturalWidth === 120 && /ytimg/.test(l.foto)) { l.foto = l.foto.replace('maxresdefault', 'hqdefault'); r(); guarda(); } }; u ? mi.src = u : mi.removeAttribute('src'); } b.textContent = limpo(l.titulo) || op.vazio; s.textContent = op.resumo(l); s.className = /^Falta/.test(s.textContent) ? 'falta' : ''; }, ck = el('input', { type: 'checkbox', checked: l.visivel !== false, ariaLabel: 'Mostrar na página' }), abre = el('button', { type: 'button', className: 'abre', ariaExpanded: String(abertoId === l.id) }, mi, el('span', { className: 'tx' }, b, s)), peg = el('button', { type: 'button', className: 'pega', ariaLabel: 'Arrastar para mudar a ordem. No teclado, use as setas.' }, PONTOS()), c = el('div', { className: 'carta item' + (l.visivel !== false ? '' : ' apagado') }, peg, abre, el('label', { className: 'chave' }, ck, el('i')));
    r(); ck.onchange = () => { l.visivel = ck.checked; c.classList.toggle('apagado', !l.visivel); guarda(); };
    const dentro = () => el('div', { className: 'dentro' }, ...op.campos(l, r), el('div', { className: 'fim-carta' }, el('button', { type: 'button', className: 'linha apaga', textContent: 'Excluir', onclick: () => { const i = arr.indexOf(l); arr.splice(i, 1); pinta(); guarda(); avisa(op.sai, 'Desfazer', () => { arr.splice(i, 0, l); pinta(); guarda(); }); } }), el('button', { type: 'button', className: 'linha', textContent: 'Pronto', onclick: () => abre.click() })));
    if (abertoId === l.id) c.append(dentro());
    abre.onclick = () => { const era = abertoId === l.id; abertoId = era ? null : l.id; $$('.dentro', cx).forEach(x => x.remove()); $$('.abre', cx).forEach(x => x.setAttribute('aria-expanded', 'false')); if (!era) { c.append(dentro()); abre.setAttribute('aria-expanded', 'true'); mostra(op.foco(l)); } };
    peg.onkeydown = e => { const p = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (!p) return; e.preventDefault(); const i = arr.indexOf(l), j = i + p; if (j < 0 || j >= arr.length) return; arr.splice(i, 1); arr.splice(j, 0, l); pinta(); guarda(); $$('.pega', cx)[j].focus(); };
    peg.onpointerdown = e => {
      if (e.button) return; e.preventDefault(); $$('.dentro', cx).forEach(x => x.remove()); abertoId = null; peg.setPointerCapture(e.pointerId);
      const cs = [...cx.children], de = cs.indexOf(c), al = c.offsetHeight + 12, y0 = e.clientY, s0 = scrollY; let para = de, ult = e.clientY, gira; c.classList.add('arrasta'); cs.forEach(x => x !== c && x.classList.add('desliza'));
      const move = () => { const dy = ult - y0 + scrollY - s0; c.style.transform = `translateY(${dy}px)`; para = Math.max(0, Math.min(cs.length - 1, de + Math.round(dy / al))); cs.forEach((x, i) => { if (x !== c) x.style.transform = i > de && i <= para ? `translateY(${-al}px)` : i < de && i >= para ? `translateY(${al}px)` : ''; }); };
      const anda = () => { const v = ult < 110 ? -9 : ult > innerHeight - 90 ? 9 : 0; if (v) { scrollBy(0, v); move(); } gira = requestAnimationFrame(anda); }; gira = requestAnimationFrame(anda);
      peg.onpointermove = m => { ult = m.clientY; move(); }; peg.onpointerup = peg.onpointercancel = () => { cancelAnimationFrame(gira); peg.onpointermove = peg.onpointerup = peg.onpointercancel = null; if (para !== de) { arr.splice(de, 1); arr.splice(para, 0, l); } pinta(); if (para !== de) guarda(); };
    };
    return c;
  }
  pinta(); cx.refaz = pinta; return cx;
}
const simples = (nome, desc, corpo, foco) => { const s = el('span', { textContent: desc() }), abre = el('button', { type: 'button', className: 'abre', ariaExpanded: 'false' }, el('b', { textContent: nome }), s), c = el('div', { className: 'carta item simples' }, abre, el('span', { className: 'seta' }, SETA())); abre.onclick = () => { const d = $(':scope>.dentro', c); if (d) { d.remove(); s.textContent = desc(); } else { c.append(el('div', { className: 'dentro' }, ...corpo())); mostra(foco); } abre.setAttribute('aria-expanded', String(!d)); }; return c; };


const mostrar = (o, foco) => { const i = el('input', { type: 'checkbox', checked: o.visivel, ariaLabel: 'Mostrar na página' }); i.onchange = () => { o.visivel = i.checked; guarda(); if (i.checked) mostra(foco); }; return el('div', { className: 'mostrar' }, 'Mostrar na página', el('label', { className: 'chave' }, i, el('i'))); };
const noQ = l => '#q-' + l.id;
let maisL;
/* os campos de um link: endereço, imagem, título e texto */
const camposLink = (l, r) => {
  if (l.tipo === 'video') return [imagem(l, r, noQ(l)), campo('Título', l, 'titulo', { area: 1, max: 70, muda: r, foco: noQ(l) }), campo('Texto pequeno', l, 'texto', { max: 46, dica: 'fica embaixo do título', foco: noQ(l) })];
  const cx = el('div'), pinta = () => cx.replaceChildren(imagem(l, r, noQ(l))), er = el('p', { className: 'dica erro', textContent: 'Cole o endereço completo, como www.seusite.com.br' }), ve = () => { er.hidden = !!site(l.link) || l.era && !limpo(l.link); }; pinta(); ve();
  return [campo('Link que abre', l, 'link', { teclado: 'url', cru: 1, max: 400, ex: 'Cole aqui', dica: 'do YouTube, a imagem vem sozinha', muda: () => { const id = yt(l.link); if (id && (!l.foto || /ytimg/.test(l.foto))) { l.foto = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`; l.prop = '16/9'; l.tamanho = 'inteiro'; if (!limpo(l.texto)) l.texto = 'Vídeo no YouTube'; } ve(); pinta(); r(); }, foco: noQ(l) }), er, cx,
    campo('Título', l, 'titulo', { max: 60, muda: r, foco: noQ(l) }), campo('Texto pequeno', l, 'texto', l.era ? { area: 1, max: 120, dica: 'fica embaixo do título', foco: noQ(l) } : { max: 52, dica: 'fica embaixo do título', foco: noQ(l) })];
};
function monta() {
  const pf = el('button', { type: 'button', className: 'perfil', ariaExpanded: 'false' }, el('img', { src: '../fotos/gustavo.webp', alt: '' }), el('div', {}, el('b', { className: 'ass', textContent: 'Gustavo Cavalcante' }), el('span', { textContent: 'WhatsApp e Instagram' }))), pc = el('div', { className: 'carta' }, pf);
  pf.onclick = () => { const d = $('.dentro', pc); if (d) d.remove(); else { const er = el('p', { className: 'dica erro', textContent: 'Escreva o número com DDD.' }), ve = () => er.hidden = !!zap(D.zap); ve(); pc.append(el('div', { className: 'dentro' }, campo('Seu WhatsApp', D, 'zap', { teclado: 'tel', ex: '61 99999-9999', dica: 'vale para a página toda', muda: ve, foco: '#ultima' }), er, campo('Mensagem que já chega escrita', D, 'contato', { area: 1, max: 160 }), campo('Seu Instagram', D, 'insta', { cru: 1, foco: '#pe' }))); mostra('#ultima'); } pf.setAttribute('aria-expanded', String(!d)); };
  const links = lista(D.links, { vazio: 'Link sem título', mini: 1, resumo, sai: 'Link excluído.', foco: noQ, campos: camposLink });
  maisL = lista(D.mais, { vazio: 'Sem título', mini: 1, resumo, sai: 'Conteúdo excluído.', foco: noQ, campos: camposLink });
  const novo = () => { const l = { id: novoId(), tipo: 'foto', tamanho: 'metade', visivel: true, titulo: '', texto: '', link: '', foto: '', prop: '4/5' }; D.links.unshift(l); abertoId = l.id; links.refaz(); $('.dentro .c input', links).focus(); guarda(); };
  const datas = () => { const at = lista(D.datas, { vazio: 'Sem texto', resumo: l => limpo(l.quando) || 'Falta a data', sai: 'Data excluída.', foco: () => '#q-agenda', campos: (l, r) => [campo('Quando', l, 'quando', { max: 40, ex: 'Janeiro de 2027', muda: r }), campo('O que acontece', l, 'titulo', { area: 1, max: 120, muda: r })] });
    return el('div', { className: 'sub' }, el('button', { type: 'button', className: 'ouro mais', textContent: '+ Adicionar data', onclick: () => { const l = { id: novoId(), visivel: true, titulo: '', quando: '' }; D.datas.unshift(l); abertoId = l.id; at.refaz(); $('.dentro .c input', at).focus(); guarda(); } }), at); };
  const frases = () => { const F = lista(D.frases, { vazio: 'Sem frase', resumo: l => l.tipo === 'numero' ? limpo(l.texto) || 'Falta o que ele conta' : l.tipo === 'foto' ? 'Frase com foto' : 'Frase', sai: 'Frase excluída.', foco: noQ, campos: (l, r) => l.tipo === 'numero' ? [campo('Número', l, 'titulo', { max: 6, muda: r, foco: noQ(l) }), campo('O que ele conta', l, 'texto', { area: 1, max: 90, muda: r, foco: noQ(l) })] : l.tipo === 'foto' ? [imagem(l, r, noQ(l)), campo('Frase', l, 'titulo', { area: 1, max: 130, muda: r, foco: noQ(l) })] : [campo('Frase', l, 'titulo', { area: 1, max: 60, muda: r, foco: noQ(l) }), campo('Texto pequeno', l, 'texto', { area: 1, max: 100, foco: noQ(l) })] });
    return el('div', { className: 'sub' }, el('button', { type: 'button', className: 'ouro mais', textContent: '+ Adicionar frase', onclick: () => { const l = { id: novoId(), tipo: 'texto', tamanho: 'inteiro', visivel: true, titulo: '', texto: '' }; D.frases.unshift(l); abertoId = l.id; F.refaz(); $('.dentro textarea', F).focus(); guarda(); } }), F); };
  const ment = (m, i) => simples('Mentoria: ' + m.titulo.toLowerCase(), () => limpo(m.botao), () => [campo('Título', m, 'titulo', { max: 24, foco: '#mentorias' }), campo('Texto', m, 'texto', { area: 1, max: 190, foco: '#mentorias' }), campo('Frase', m, 'frase', { area: 1, max: 110, foco: '#mentorias' }), campo('Texto do link', m, 'botao', { max: 34, foco: '#mentorias' }), campo('Mensagem que já chega escrita no WhatsApp', m, 'mensagem', { area: 1, max: 160 })], '#mentorias');
  $('#mesa').replaceChildren(pc, el('div', { className: 'sec' }, el('h2', { textContent: 'Seus links' }), el('span', { className: 'nota', textContent: 'Arraste para mudar a ordem.' })), el('button', { type: 'button', className: 'ouro mais', textContent: '+ Adicionar link', onclick: novo }), links,
    el('div', { className: 'sec' }, el('h2', { textContent: 'Mais conteúdos' }), el('span', { className: 'nota', textContent: 'Ponha o link e o exemplo vira conteúdo.' })), maisL,
    el('details', { className: 'outras' }, el('summary', {}, el('div', {}, el('b', { textContent: 'Outras partes da página' }), el('span', { textContent: 'Mentorias, agenda, frases e funil' })), SETA()),
      ...D.mentorias.map(ment),
      simples('Agenda', () => D.agenda.visivel ? D.datas.filter(d => d.visivel).length + ' datas na página' : 'Escondida', () => [mostrar(D.agenda, '#q-agenda'), campo('Título', D.agenda, 'titulo', { max: 30, foco: '#q-agenda' }), datas()], '#q-agenda'),
      simples('Frases e números', () => D.frases.filter(l => l.visivel).length + ' na página', () => [frases()], '#q-cultura'),
      simples('Meça o seu funil', () => D.funil.visivel ? 'Na página' : 'Escondido', () => [mostrar(D.funil, '#q-funil'), campo('Título', D.funil, 'titulo', { max: 30, foco: '#q-funil' }), campo('Texto', D.funil, 'texto', { area: 1, max: 90, foco: '#q-funil' })], '#q-funil')),
    el('p', { className: 'rodape', hidden: true }, el('button', { type: 'button', className: 'linha', textContent: 'Descartar mudanças', onclick: () => { const antes = copia(D); D = copia(PUB); abertoId = null; monta(); guarda(); avisa('Mudanças descartadas.', 'Desfazer', () => { D = antes; monta(); guarda(); }); } })));
  estado();
}
$('#publicar').onclick = () => {
  if (!zap(D.zap)) return avisa('Falta completar: o seu WhatsApp, com DDD.');
  const on = l => l.visivel !== false, sem = l => !limpo(l.titulo) || l.tipo !== 'video' && (l.era ? limpo(l.link) && !site(l.link) : !site(l.link)), img = l => !l.foto && (!l.era || site(l.link)), ruim = [...D.links, ...D.mais].find(l => on(l) && (sem(l) || img(l)));
  if (ruim) { abertoId = ruim.id; monta(); $('.lista .abre[aria-expanded=true]').scrollIntoView({ block: 'center' }); return avisa(sem(ruim) ? `Falta completar: ${limpo(ruim.titulo) || 'link sem título'}.` : `Falta a imagem de: ${limpo(ruim.titulo)}.`); }
  if (D.frases.some(l => on(l) && !limpo(l.titulo))) return avisa('Falta completar uma frase. Está em “Frases e números”.');
  if (D.agenda.visivel && D.datas.some(l => on(l) && (!limpo(l.titulo) || !limpo(l.quando)))) return avisa('Falta completar uma data. Está em “Agenda”.');
  const era = PUB; PUB = copia(D); try { localStorage.setItem(CHP, JSON.stringify(pagina(PUB))); } catch { PUB = era; return avisa('As imagens passaram do limite da demonstração. Troque uma por outra menor.'); }
  if (guarda(() => { PUB = era; estado(); })) avisa('Publicado! Na demonstração, vale só neste aparelho.');
};
$('#ver').onclick = () => { $('#aviso').hidden = true; $('#previa').classList.add('aberta'); history.pushState({ v: 1 }, ''); previa(); }; $('#fecha').onclick = () => history.back(); addEventListener('popstate', () => $('#previa').classList.remove('aberta'));
$('#abrir').onclick = () => {
  ORIG = le(window.PAGINA); let g; try { g = JSON.parse(localStorage.getItem(CH)); } catch {}
  const ok = g && [g.D, g.PUB].every(x => x && x.versao === ORIG.versao && Array.isArray(x.links) && Array.isArray(x.mais)); D = ok ? g.D : copia(ORIG); PUB = ok ? g.PUB : copia(ORIG);
  $('#entrar').hidden = true; $('#painel').hidden = false; document.body.className = ''; scrollTo(0, 0); monta(); liga();
};
})();
