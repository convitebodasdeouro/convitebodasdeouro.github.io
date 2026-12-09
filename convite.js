const porId = id => document.getElementById(id);
const config = conviteConfig;
const form = porId('formulario'), mensagem = porId('resposta');
form.hidden = false; porId('aguarde').hidden = true;
const modoDemo = porId('modo-demo'); if (modoDemo) modoDemo.hidden = true;
const mapaLink = porId('mapa');
if (mapaLink && config.mapa) { mapaLink.href = config.mapa; mapaLink.target = '_blank'; mapaLink.rel = 'noopener noreferrer'; }
let envio;
form.addEventListener('submit', async evento => {
  evento.preventDefault();
  const botao = form.querySelector('button');
  if (botao.disabled) return;
  const nome = form.elements.nome.value.trim();
  if (!nome) {mensagem.textContent='Informe o nome conforme o convite.'; form.elements.nome.focus();return;}
  if (!envio || envio.nome !== nome) envio = {nome, quantidade:1, chave:crypto.randomUUID()};
  botao.disabled = true; form.elements.nome.readOnly = true;
  mensagem.dataset.estado = 'enviando'; mensagem.textContent='Registrando sua presença…';
  let timer; const controle = new AbortController();
  try {
    if (config.formulario) {
      timer = setTimeout(()=>controle.abort(),45000);
      const resp = await fetch(config.formulario,{method:'POST',credentials:'omit',signal:controle.signal,headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(envio)});
      if(!resp.ok) throw Error('HTTP'); const recibo=await resp.json();
      if(recibo.ok!==true || recibo.chave!==envio.chave) throw Error('Recibo');
    } else { await new Promise(resolve=>setTimeout(resolve,550)); }
    form.hidden=true;mensagem.dataset.estado='confirmado';
    const titulo=document.createElement('strong'), despedida=document.createElement('small');
    titulo.textContent='Presença confirmada!';despedida.textContent='Nos vemos dia '+config.dataCurta+'!';
    mensagem.replaceChildren(titulo,despedida);
  } catch {mensagem.dataset.estado='erro';mensagem.textContent='Não recebemos a confirmação. Tente novamente nesta página.';botao.textContent='Tentar novamente';botao.disabled=false;form.elements.nome.readOnly=false;}
  finally {clearTimeout(timer);}
});
// O link do local deste modelo está no HTML. A configuração RSVP permanece independente.
