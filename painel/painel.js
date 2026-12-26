/* Painel da Ana: uma lista, uma ficha e o botão Salvar. Nesta demonstração tudo fica guardado só neste navegador. */
(()=>{
const $=s=>document.querySelector(s),copia=x=>JSON.parse(JSON.stringify(x)),corpo=document.body,largo=matchMedia('(min-width:900px)');
const el=(t,p={},...f)=>{const e=document.createElement(t);for(const[k,v]of Object.entries(p))k in e&&k!=='list'?e[k]=v:e.setAttribute(k,v);e.append(...f.filter(x=>x!=null&&x!==false));return e};
const CH='ana-painel-v12',MEIO=['c1','c2','c3','lares','semana','manuais','hoje'],VAZIO={v:{},fora:[],novos:[],ordem:MEIO};
const le=()=>{try{const x=JSON.parse(localStorage.getItem(CH));return x&&x.v&&x.fora&&x.novos&&x.ordem?x:null}catch{return null}},poe=v=>{try{localStorage.setItem(CH,JSON.stringify(v));return true}catch{return false}};
/* ---- o que pode mudar em cada parte */
const t=(k,nome,sel,o)=>({k,nome,sel,tipo:'texto',max:60,...o}),h=(sel,o)=>({k:'titulo',nome:'Título',sel,tipo:'titulo',area:1,max:70,...o}),l=(k,nome,sel,o)=>({k,nome,sel,tipo:'link',...o}),f=(k,sel,o)=>({k,nome:'Foto',sel,tipo:'foto',...o}),v=(k,sel,o)=>({k,nome:'Link do vídeo no YouTube',sel,tipo:'video',...o});
const QUANDO=t('data','Quando foi','.data span',{max:26}),comodo=i=>{const d=`.semana>div:nth-child(${i})`;return{nome:'Cômodo '+i,campos:[f(`s${i}foto`,d+' img'),t(`s${i}leg`,'Legenda',d+' .leg',{max:34}),v(`s${i}v`,d+' a',{foto:`s${i}foto`})]}},manual=i=>{const d=`p:nth-of-type(${i})`;return{nome:'Manual '+i,campos:[t('m'+i,'Nome do manual',d+' a',{max:40}),l(`m${i}l`,'Link de compra',d+' a'),t(`m${i}t`,'Frase antes do nome',d+' span:first-child',{area:1,max:120,cola:1})]}},post=i=>{const d=`.dois a:nth-child(${i})`;return{nome:'Post '+i,campos:[f('p'+i,d+' img'),l(`p${i}l`,'Link do post',d)]}};
const PARTES={
capa:{nome:'Capa',sel:'.abre',sub:'frase',foto:'foto',fixo:1,grupos:[{campos:[f('foto','.ana img',{recorte:1}),t('nome','Seu nome','.nome b',{max:16}),t('papel','O que você faz','.nome span',{max:28}),{...h('h1',{nome:'Frase de abertura',simples:1,max:56}),k:'frase'}]}]},
c1:{nome:'Primeiro vídeo',sel:'.c1',foto:'foto',grupos:[{campos:[f('foto','.q img'),QUANDO,h('h2'),t('texto','Texto','p',{area:1,max:180}),v('v','.q',{foto:'foto'}),t('leg','Nome do vídeo','.leg span:first-child',{max:50}),t('min','Duração do vídeo','.leg span:last-child',{max:14,livre:1})]}]},
c2:{nome:'Vídeo da camiseta',sel:'.c2',foto:'foto',grupos:[{campos:[f('foto','.q img'),QUANDO,h('h2'),t('texto','Texto','p',{area:1,max:200}),v('v','.q',{foto:'foto'})]}]},
c3:{nome:'Vídeo da blusa de lã',sel:'.c3',foto:'foto',grupos:[{campos:[f('foto','.q img'),QUANDO,h('h2'),t('texto','Texto','p',{area:1,max:200}),v('v','.q',{foto:'foto'})]}]},
lares:{nome:'Lares e depoimento',sel:'.lares',sub:o=>valor(o,'lares','n')+' '+valor(o,'lares','titulo'),foto:'foto',grupos:[{campos:[f('foto','.q img'),t('n','Quantos lares','.n',{max:5}),h('h2'),t('texto','Sobre você','p',{area:1,max:240}),t('leg','Texto do depoimento','a.leg',{area:1,max:70}),l('link','Link do depoimento','a.leg')]}]},
semana:{nome:'Vídeos dos cômodos',sel:'.c4',foto:'s1foto',grupos:[{campos:[QUANDO,h('h2')]},comodo(1),comodo(2),comodo(3),comodo(4)]},
manuais:{nome:'Manuais à venda',sel:'.c5',foto:'foto',grupos:[{campos:[f('foto','.q img'),QUANDO,h('h2')]},manual(1),manual(2)]},
hoje:{nome:'Posts do Instagram',sel:'.hoje',foto:'p1',grupos:[{campos:[QUANDO,h('h2')]},post(1),post(2)]},
convite:{nome:'Convite para a consultoria',sel:'.falta',fixo:1,desenho:1,grupos:[{campos:[QUANDO,h('h2',{simples:1,max:40}),t('texto','Texto','p',{area:1,max:110}),t('botao','Texto do link','em',{max:26}),l('link','Link do formulário',':scope')]}]},
redes:{nome:'Redes sociais',sel:'footer',fixo:1,letra:'@',sub:()=>'Instagram e YouTube',grupos:[{campos:[l('insta','Instagram','a:nth-of-type(1)'),l('yt','YouTube','a:nth-of-type(2)'),t('nome','Nome completo','small',{max:60})]}]}};
const NOVO={nome:'Capítulo novo',novo:1,foto:'foto',grupos:[{campos:[f('foto','.q img',{livre:1}),QUANDO,h('h2'),t('texto','Texto','p',{area:1,max:200}),v('v','.q',{foto:'foto',livre:1})]}]};
const parte=id=>PARTES[id]||NOVO,campos=p=>p.grupos.flatMap(g=>g.campos),ids=o=>['capa',...o.ordem,'convite','redes'];
/* ---- o que veio pronto na página */
const limpo=x=>x.replaceAll(String.fromCharCode(160),' ').trim(),acha=(raiz,c)=>c.sel===':scope'?raiz:raiz.querySelector(c.sel);
const solta=raiz=>raiz.querySelectorAll('p,.leg,.data').forEach(e=>{if(e.children.length)[...e.childNodes].forEach(x=>{if(x.nodeType===3&&x.textContent.trim()){const y=e.ownerDocument.createElement('span');x.replaceWith(y);y.append(x)}})});
const pronto={},base=(async()=>{const d=new DOMParser().parseFromString(await(await fetch('../index.html')).text(),'text/html');for(const[id,p]of Object.entries(PARTES)){const raiz=d.querySelector(p.sel);solta(raiz);for(const c of campos(p)){const e=acha(raiz,c);pronto[id+'.'+c.k]=c.tipo==='foto'?e.getAttribute('src'):c.tipo==='link'?e.getAttribute('href'):c.tipo==='video'?e.dataset.v:limpo(e.textContent)}}})();
let D=le()||copia(VAZIO);
const valor=(o,id,k)=>o.v[id+'.'+k]??pronto[id+'.'+k]??'',grava=(o,id,k,x)=>{const q=id+'.'+k;if(x===(pronto[q]??''))delete o.v[q];else o.v[q]=x};
const nomeDe=(o,id)=>PARTES[id]?PARTES[id].nome:valor(o,id,'titulo')||'Capítulo novo',src=x=>/^(data:|https?:)/.test(x)?x:'../'+x;
/* ---- a lista */
const avisa=x=>document.querySelectorAll('.nota').forEach(e=>e.textContent=x);
const CASA='<svg viewBox="0 0 34 34" aria-hidden="true"><path stroke-dasharray="4 3" d="M3 14L17 3l14 11v17H3Z"/></svg>';
function lista(){$('#itens').replaceChildren(...ids(D).map(id=>{const p=parte(id),ft=p.foto&&valor(D,id,p.foto),fora=D.fora.includes(id),sub=PARTES[id]?typeof p.sub==='function'?p.sub(D):valor(D,id,p.sub||'titulo'):valor(D,id,'data');let m;if(ft)m=el('img',{src:src(ft),alt:'',width:64,height:64});else{m=el('i',{ariaHidden:'true'});if(p.desenho||p.novo)m.innerHTML=CASA;else m.textContent=p.letra}
 return el('li',{},el('a',{href:'#'+id,'aria-current':String(rota===id)},m,el('span',{},el('b',{textContent:nomeDe(D,id)}),el('span',{textContent:sub}),fora&&el('em',{textContent:'Fora da página'}))))}));
 $('#volta-tudo').hidden=JSON.stringify(D)===JSON.stringify(VAZIO)}
/* ---- a ficha */
const url=x=>{x=x.trim();if(!x)return null;if(!/^https?:\/\//i.test(x))x='https://'+x;try{const u=new URL(x);return/^https?:$/.test(u.protocol)&&/\.[a-z]{2,}$/i.test(u.hostname)?u.href:null}catch{return null}};
const idYt=x=>(x.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/|live\/)([\w-]{11})(?![\w-])/)||[])[1];
const capaYt=id=>new Promise(ok=>{const l=['maxresdefault','hq720','mqdefault'];(function vai(i){const u=`https://i.ytimg.com/vi/${id}/${l[i]}.jpg`,m=new Image;m.onload=()=>m.naturalWidth>200?ok(u):i<2?vai(i+1):ok(null);m.onerror=()=>i<2?vai(i+1):ok(null);m.src=u})(0)});
function lerFoto(arq,recorte){return new Promise((ok,erro)=>{const u=URL.createObjectURL(arq),i=new Image;i.onerror=()=>erro('Não consegui abrir essa imagem.');i.onload=()=>{const k=Math.min(1,(recorte?1500:1100)/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);if(recorte&&i.naturalWidth<1080)return erro('Essa foto tem '+i.naturalWidth+' px de largura e perderia nitidez na capa. Envie uma com 1080 px ou mais.');if(Math.max(i.naturalWidth,i.naturalHeight)<600)return erro('Essa imagem é pequena. Envie uma com 600 px ou mais.');
 const p=x.getImageData(0,0,c.width,c.height).data;let vazio=0,a=c.width,b=c.height,A=-1,B=0;for(let j=3,q=0;j<p.length;j+=4,q++)if(p[j]<20)vazio++;else{const X=q%c.width,Y=q/c.width|0;if(X<a)a=X;if(X>A)A=X;if(Y<b)b=Y;if(Y>B)B=Y}if(A<0)return erro('Essa imagem está vazia.');if(vazio/(p.length/4)<=.005)return ok(c.toDataURL('image/jpeg',.86));
 const s=document.createElement('canvas'),r=s.getContext('2d');if(recorte){s.width=A-a+1;s.height=B-b+1;r.drawImage(c,-a,-b);return ok(s.toDataURL('image/png'))}s.width=c.width;s.height=c.height;r.fillStyle='#e5dccd';r.fillRect(0,0,s.width,s.height);r.drawImage(c,0,0);ok(s.toDataURL('image/jpeg',.86))};i.src=u})}
let rota='',mudou=false,salva=null,num=0,espera=[];
function ficha(id){const novo=id==='novo',R=copia(D);if(novo){id='n'+Date.now();R.novos.push(id);R.ordem.splice(Math.max(0,R.ordem.indexOf('hoje')),0,id);const d=new Date().toLocaleDateString('pt-BR',{month:'long',year:'numeric'});R.v[id+'.data']=d[0].toUpperCase()+d.slice(1)}
 const p=parte(id),checa=[],fotos={},mexeu=()=>{mudou=true;avisa('')};mudou=false;espera=[];
 const campo=c=>{const er=el('em',{className:'erro',id:'e'+ ++num,role:'alert'}),x=valor(R,id,c.k),q=id+'.'+c.k;
  if(c.tipo==='foto'){const im=el('img',{alt:''}),i=el('input',{type:'file',accept:'image/*','aria-label':'Trocar a foto','aria-describedby':er.id}),v0=el('button',{type:'button',className:'fio',textContent:'Voltar à foto original'}),txt=el('span');
   const mostra=y=>{if(y)im.src=src(y);else im.removeAttribute('src');im.hidden=!y;txt.textContent=y?'Trocar a foto':'Escolher a foto';v0.hidden=!pronto[q]||y===pronto[q]},poeF=y=>{grava(R,id,c.k,y);mostra(y);er.textContent=''};fotos[c.k]=poeF;mostra(x);
   v0.onclick=()=>{poeF(pronto[q]);mexeu()};i.onchange=async()=>{const a=i.files[0];if(!a)return;try{const y=await lerFoto(a,c.recorte);poeF(y);mexeu()}catch(e){er.textContent=typeof e==='string'?e:'Não consegui abrir essa imagem.'}i.value=''};
   return el('div',{className:'foto','data-k':c.k},im,el('div',{},el('label',{},txt,i),v0),er)}
  const eLink=c.tipo==='link'||c.tipo==='video',i=el(c.area?'textarea':'input',{value:c.tipo==='video'&&x?'https://youtu.be/'+x:x,maxLength:eLink?300:c.max,'aria-describedby':er.id});if(c.area){i.rows=1;i.onkeydown=e=>{if(e.key==='Enter')e.preventDefault()}}else{i.type=eLink?'url':'text';if(eLink){i.autocapitalize='off';i.autocomplete='off'}}
  const cresce=()=>{if(c.area){i.style.height='auto';i.style.height=i.scrollHeight+2+'px'}};espera.push(cresce);
  const ok=()=>{const y=i.value.replace(/\n/g,' ').trim();let m='',g=y;
   if(c.tipo==='link'){g=url(y);if(!g)m='Confira o endereço do link.';else if(g===pronto[q]+'/')g=pronto[q]}
   else if(c.tipo==='video'){g=y?idYt(y):'';if(!g&&(y||!c.livre))m='Cole o link de um vídeo do YouTube.'}
   else if(!y&&!c.livre)m='Escreva alguma coisa aqui.';
   er.textContent=m;m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid');if(!m)grava(R,id,c.k,g);return m?i:null};checa.push(ok);
  i.oninput=()=>{cresce();mexeu();if(er.textContent)ok()};
  if(eLink)i.onchange=()=>{const antes=valor(R,id,c.k);if(ok()||c.tipo!=='video')return;const y=valor(R,id,c.k);if(!y||y===antes||!c.foto)return;if(y===pronto[q])return fotos[c.foto](pronto[id+'.'+c.foto]);
   busca=capaYt(y).then(u=>{if(u&&valor(R,id,c.k)===y)fotos[c.foto](u)})};
  return el('label',{className:'campo','data-k':c.k},el('b',{textContent:c.nome}),i,er)};
 let busca=null;
 const fim=[];if(!p.fixo){
  const lugar=el('select',{onchange:()=>{const o=R.ordem.filter(x=>x!==id);o.splice(lugar.value==='capa'?0:o.indexOf(lugar.value)+1,0,id);R.ordem=o;mexeu()}},...['capa',...R.ordem.filter(x=>x!==id)].map(x=>el('option',{value:x,textContent:'Depois de: '+nomeDe(R,x)})));lugar.value=R.ordem.indexOf(id)?R.ordem[R.ordem.indexOf(id)-1]:'capa';
  fim.push(el('label',{className:'campo','data-k':'lugar'},el('b',{textContent:'Lugar na página'}),lugar),el('label',{className:'ajuste'},el('input',{type:'checkbox',checked:!R.fora.includes(id),onchange:e=>{R.fora=R.fora.filter(x=>x!==id);if(!e.target.checked)R.fora.push(id);mexeu()}}),el('b',{textContent:'Mostrar na página'})));
  if(p.novo&&!novo)fim.push(el('button',{type:'button',className:'fio apagar',textContent:'Apagar este capítulo',onclick:async()=>{if(await pergunta('Apagar este capítulo?','Ele sai da lista e da página.',['Apagar','Cancelar'])!=='Apagar')return;for(const q in D.v)if(q.startsWith(id+'.'))delete D.v[q];for(const k of['novos','ordem','fora'])D[k]=D[k].filter(x=>x!==id);poe(D);mudou=false;ir('');avisa('Capítulo apagado.')}}))}
 salva=async()=>{const erros=checa.map(x=>x()).filter(Boolean);if(erros.length){erros[0].focus();erros[0].scrollIntoView({block:'center'});return false}if(busca)await Promise.race([busca,new Promise(r=>setTimeout(r,2500))]);
  if(!poe(R)){avisa('As fotos passaram do espaço deste aparelho. Use uma foto menor.');return false}D=R;mudou=false;return true};
 const nome=novo?'Capítulo novo':nomeDe(D,id),fo=el('form',{noValidate:true,autocomplete:'off',onsubmit:async e=>{e.preventDefault();if(!await salva())return;const hora=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}).replace(':','h');if(largo.matches&&!novo){lista();ficha(id)}else ir(largo.matches?id:'');avisa('Salvo às '+hora+'.')}},
  el('header',{},el('button',{type:'button',id:'voltar',className:'fio',textContent:'Voltar',onclick:()=>ir('')}),el('h2',{textContent:nome,tabIndex:-1}),el('p',{className:'nota',role:'status'}),el('button',{className:'papel',id:'salvar',textContent:'Salvar'})),
  el('div',{className:'campos'},el('h1',{textContent:nome,tabIndex:-1}),...p.grupos.flatMap(g=>g.nome?[el('fieldset',{},el('legend',{textContent:g.nome}),...g.campos.map(campo))]:g.campos.map(campo)),...(fim.length?[el('fieldset',{className:'ajustes'},...fim)]:[])));
 $('#ficha').replaceChildren(fo);espera.forEach(x=>x())}
/* ---- perguntas */
function pergunta(titulo,texto,botoes){const d=$('#pergunta');d.querySelector('h2').textContent=titulo;d.querySelector('p').textContent=texto;return new Promise(ok=>{d.returnValue='';d.querySelector('div').replaceChildren(...botoes.map((b,i)=>el('button',{type:'button',className:i?'fio':'papel',textContent:b,onclick:()=>d.close(b)})));d.onclose=()=>ok(d.returnValue);d.showModal()})}
$('#volta-tudo').onclick=async()=>{if(await pergunta('Desfazer todas as mudanças?','A página volta a ser como era no começo.',['Desfazer','Cancelar'])!=='Desfazer')return;D=copia(VAZIO);poe(D);mudou=false;ir('');troca();avisa('A página voltou ao começo.')};
/* ---- a página com as mudanças */
function alinha(doc,e,txt){e.setAttribute('aria-label',txt);e.replaceChildren();txt.split(/\s+/).forEach((p,i)=>{const s=doc.createElement('span'),k=i*37%11-5;s.className='w';s.ariaHidden='true';s.textContent=p;s.style.cssText=`--x:${(i%3-1)*5}px;--y:${(i*53%9-2)*6}px;--r:${k*1.7}deg`;e.append(s,' ')})}
function aplica(w){const doc=w.document,nos={};doc.head.append(Object.assign(doc.createElement('style'),{textContent:'.ana img.cheia{inset:0;width:100%;height:100%;margin:0;object-fit:cover;object-position:50% 18%}.ana img.corte{max-height:94%;object-fit:contain;object-position:50% 100%}'}));
 const molde=doc.querySelector('.c2').cloneNode(true);solta(molde);for(const[id,p]of Object.entries(PARTES)){nos[id]=doc.querySelector(p.sel);solta(nos[id])}for(const id of D.novos)nos[id]=molde.cloneNode(true);
 let antes=nos.capa;for(const id of D.ordem){if(D.fora.includes(id)){nos[id].remove();continue}antes.after(nos[id]);antes=nos[id]}
 for(const id of ids(D))for(const c of campos(parte(id))){const q=id+'.'+c.k;if(PARTES[id]&&!(q in D.v))continue;const x=valor(D,id,c.k),e=acha(nos[id],c);
  if(c.tipo==='foto'){if(!x){e.closest('.q').remove();continue}e.src=x;e.loading='eager';if(!PARTES[id])e.alt='';if(c.recorte)e.classList.add(x.startsWith('data:image/png')?'corte':'cheia');else{e.style.objectFit='cover';e.style.aspectRatio=e.getAttribute('width')+'/'+e.getAttribute('height')}}
  else if(c.tipo==='link')e.setAttribute('href',x);
  else if(c.tipo==='video'){if(!e)continue;e.setAttribute('aria-label','Assistir ao vídeo');if(x){e.dataset.v=x;e.href='https://www.youtube.com/watch?v='+x}else{delete e.dataset.v;e.removeAttribute('href');e.removeAttribute('aria-label')}}
  else if(c.tipo==='titulo'&&!c.simples)alinha(doc,e,x);else e.textContent=c.cola?x+' ':x}
 doc.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener'});w.eval('costura()');doc.querySelectorAll('img').forEach(i=>i.complete||i.addEventListener('load',()=>w.eval('costura()'),{once:true}))}
function ver(){const i=el('iframe',{title:'Sua página',src:'../index.html'});i.onload=()=>aplica(i.contentWindow);$('#ver').append(i);$('#ver').hidden=false;$('#painel').inert=true;$('#fecha-ver').focus({preventScroll:true})}
$('#fecha-ver').onclick=()=>history.length>1&&veio?history.back():ir('');
/* ---- caminhos: o voltar do aparelho também funciona */
let veio=false,rolagem=0;const ir=x=>{if(location.hash.slice(1)===x)return troca();if(x)location.hash=x;else{history.pushState(null,'',location.pathname+location.search);troca()}};
async function troca(){let x=location.hash.slice(1);if(x!=='ver'&&x!=='novo'&&x&&!ids(D).includes(x))x='';
 if(mudou&&x!==rota){history.pushState(null,'','#'+rota);if($('#pergunta').open)return;const r=await pergunta('Salvar antes de sair?','Você mudou esta parte e ainda não salvou.',['Salvar','Sair sem salvar']);if(r==='Salvar'){if(!await salva())return}else if(r==='Sair sem salvar')mudou=false;else return;return ir(x)}
 const tinha=$('#ver iframe');if(tinha){tinha.remove();$('#ver').hidden=true;$('#painel').inert=false}
 if(x==='ver'){veio=true;return ver()}
 if(tinha&&x===rota&&$('#ficha form'))return;
 if(!rota&&!largo.matches)rolagem=scrollY;const era=rota;rota=x||(largo.matches?'capa':'');avisa('');corpo.classList.toggle('na-ficha',!!rota);
 lista();if(rota){ficha(rota);scrollTo(0,0);if(x)$(largo.matches?'#ficha h2':'#ficha h1').focus({preventScroll:true})}else{$('#ficha').replaceChildren();scrollTo(0,rolagem);if(era)$(`#itens a[href="#${era}"]`)?.focus({preventScroll:true})}}
addEventListener('hashchange',troca);addEventListener('popstate',()=>{if(!location.hash)troca()});largo.addEventListener('change',()=>{if(!mudou&&!corpo.classList.contains('fora'))troca()});
addEventListener('beforeunload',e=>{if(mudou)e.preventDefault()});addEventListener('resize',()=>espera.forEach(x=>x()));
$('#abrir').onclick=async()=>{await base;corpo.classList.remove('fora');$('#entrar').hidden=true;$('#painel').hidden=false;troca();document.fonts.ready.then(()=>espera.forEach(x=>x()))};
corpo.dataset.pronto=1;
})();
