/* Painel da Ana: a página fica na tela e cada capítulo pende do barbante. Nesta demonstração tudo fica guardado só neste navegador. */
(()=>{
const $=s=>document.querySelector(s),copia=x=>JSON.parse(JSON.stringify(x)),corpo=document.body,parado=matchMedia('(prefers-reduced-motion:reduce)').matches,largo=matchMedia('(min-width:900px)');
const el=(t,p={},...f)=>{const e=document.createElement(t);for(const[k,v]of Object.entries(p))k in e?e[k]=v:e.setAttribute(k,v);e.append(...f.filter(x=>x!=null&&x!==false));return e};
const CH='ana-historia-v11',VAZIO={v:{},fora:[],novos:[]};
const le=()=>{try{const x=JSON.parse(localStorage.getItem(CH));return x&&x.v&&x.fora&&x.novos?x:null}catch{return null}},poe=v=>{try{localStorage.setItem(CH,JSON.stringify(v));return true}catch{return false}};
const tela=$('#tela'),gav=$('#gaveta'),dentro=$('#dentro'),nota=$('#nota'),varal=$('#varal'),pecas=$('#pecas'),aqui=$('#aqui');
let pub=le()||copia(VAZIO),D=copia(pub),W=null,doc=null,aberto=null,erros=new Set,sala='capa',tocou=false,andando=0,passo=0;
/* ---- o que pode mudar em cada capítulo */
const t=(k,nome,sel,o)=>({k,nome,sel,tipo:'texto',max:60,...o}),h=(k,sel,o)=>({k,nome:'Título',sel,tipo:'titulo',area:1,max:70,...o}),l=(k,nome,sel,o)=>({k,nome,sel,tipo:'link',...o}),f=(k,sel,o)=>({k,nome:'Trocar a foto',sel,tipo:'foto',...o}),v=(k,sel,o)=>({k,nome:'Link do vídeo no YouTube',sel,tipo:'video',...o});
const QUANDO=t('data','Quando foi','.data span',{max:26}),comodo=i=>({id:'s'+i,alvo:`.semana>div:nth-child(${i})`,nome:k=>k(`s${i}leg`).replace(/^Dia \d+, /,'').replace(/^(o|a) /,'').replace(/^./,x=>x.toUpperCase()),campos:[f(`s${i}foto`,`.semana>div:nth-child(${i}) img`),t(`s${i}leg`,'Legenda',`.semana>div:nth-child(${i}) .leg`,{max:34}),v(`s${i}v`,`.semana>div:nth-child(${i}) a`,{foto:`s${i}foto`,limpa:[`s${i}leg`]})]});
const SALAS=[
{id:'capa',nome:'Capa',sel:'.abre',fixo:1,partes:[{campos:[f('foto','.ana img',{recorte:1}),t('nome','Seu nome','.nome b',{max:16}),t('papel','O que você faz','.nome span',{max:28}),h('frase','h1',{nome:'Frase de abertura',simples:1,max:56})]}]},
{id:'c1',nome:'Cômoda',sel:'.c1',partes:[{campos:[QUANDO,h('titulo','h2'),t('texto','Texto','p',{area:1,max:180}),f('foto','.q img'),v('v','.q',{foto:'foto',limpa:['leg','min']}),t('leg','Nome do vídeo','.leg span:first-child',{max:50}),t('min','Duração','.leg span:last-child',{max:14,livre:1})]}]},
{id:'c2',nome:'Camiseta',sel:'.c2',partes:[{campos:[QUANDO,h('titulo','h2'),t('texto','Texto','p',{area:1,max:200}),f('foto','.q img'),v('v','.q',{foto:'foto'})]}]},
{id:'c3',nome:'Blusa de lã',sel:'.c3',partes:[{campos:[QUANDO,h('titulo','h2'),t('texto','Texto','p',{area:1,max:200}),f('foto','.q img'),v('v','.q',{foto:'foto'})]}]},
{id:'lares',nome:'Lares',sel:'.lares',partes:[{campos:[t('n','Quantos lares','.n',{max:5}),h('titulo','h2'),t('texto','Sobre você','p',{area:1,max:240}),f('foto','.q img'),t('leg','Depoimento','a.leg',{area:1,max:70}),l('link','Link do depoimento','a.leg')]}]},
{id:'semana',nome:'Cômodos',sel:'.c4',partes:[{nome:()=>'Um cômodo por semana',campos:[QUANDO,h('titulo','h2')]},comodo(1),comodo(2),comodo(3),comodo(4)]},
{id:'manuais',nome:'Manuais',sel:'.c5',partes:[{nome:()=>'Manuais',campos:[QUANDO,h('titulo','h2'),f('foto','.q img')]},
 {id:'m1',alvo:'p:nth-of-type(1)',nome:k=>k('m1'),campos:[t('m1','Nome do manual','p:nth-of-type(1) a',{max:40}),l('m1l','Link de compra','p:nth-of-type(1) a'),t('m1t','Frase antes do nome','p:nth-of-type(1) span:first-child',{area:1,max:120})]},
 {id:'m2',alvo:'p:nth-of-type(2)',nome:k=>k('m2'),campos:[t('m2','Nome do manual','p:nth-of-type(2) a',{max:40}),l('m2l','Link de compra','p:nth-of-type(2) a'),t('m2t','Frase antes do nome','p:nth-of-type(2) span:first-child',{area:1,max:120})]}]},
{id:'hoje',nome:'Hoje',sel:'.hoje',partes:[{nome:()=>'Hoje',campos:[QUANDO,h('titulo','h2')]},...[1,2].map(i=>({id:'p'+i,alvo:`.dois a:nth-child(${i})`,nome:()=>['Post da esquerda','Post da direita'][i-1],campos:[f(`p${i}`,`.dois a:nth-child(${i}) img`),l(`p${i}l`,'Link do post',`.dois a:nth-child(${i})`)]}))]},
{id:'convite',nome:'Convite',sel:'.falta',fixo:1,partes:[{campos:[QUANDO,h('titulo','h2',{simples:1,max:40}),t('texto','Texto','p',{area:1,max:110}),t('botao','Texto do link','em',{max:26}),l('link','Link do formulário',':scope')]}]},
{id:'redes',nome:'Redes',sel:'footer',fixo:1,partes:[{campos:[l('insta','Instagram','a:nth-of-type(1)'),l('yt','YouTube','a:nth-of-type(2)'),t('nome','Nome completo','small',{max:60})]}]}];
const NOVO=n=>({id:n.id,nome:'Capítulo novo',novo:n,partes:[{campos:[QUANDO,h('titulo','h2'),t('texto','Texto','p',{area:1,max:200}),f('foto','.q img'),v('v','.q',{livre:1})]}]});
/* ---- a página: guarda o que veio pronto e aplica só o que mudou */
const nos={},pronto={},visto={};
const chave=(s,k)=>s.id+'.'+k,acha=(s,c)=>c.sel===':scope'?nos[s.id]:nos[s.id].querySelector(c.sel);
const ler=(s,c)=>{const e=acha(s,c);return c.tipo==='foto'?e.getAttribute('src'):c.tipo==='link'?e.getAttribute('href'):c.tipo==='video'?e.dataset.v||'':c.tipo==='titulo'&&!c.simples?e.getAttribute('aria-label'):e.textContent.replace(/ /g,' ')};
const valor=(s,k)=>D.v[chave(s,k)]??pronto[chave(s,k)]??'';
const grava=(s,k,x)=>{const c=chave(s,k);if(x===pronto[c])delete D.v[c];else D.v[c]=x};
/* a mesma arrumação de palavras da página */
function alinha(e,txt){e.setAttribute('aria-label',txt);e.replaceChildren();txt.trim().split(/\s+/).forEach((p,i)=>{const s=doc.createElement('span'),k=i*37%11-5;s.className='w';s.ariaHidden='true';s.textContent=p;s.style.cssText=`--x:${(i%3-1)*5}px;--y:${(i*53%9-2)*6}px;--r:${k*1.7}deg`;e.append(s,' ')})}
function pinta(s,c){const q=chave(s,c.k),x=valor(s,c.k);if(visto[q]===x)return;visto[q]=x;const e=acha(s,c),original=x===pronto[q];
 if(c.tipo==='foto'){e.src=x;if(c.recorte){const corte=x.startsWith('data:image/png');e.classList.toggle('cheia',!original&&!corte);e.classList.toggle('corte',!original&&corte)}else{e.style.objectFit='cover';e.style.aspectRatio=e.getAttribute('width')+'/'+e.getAttribute('height')}}
 else if(c.tipo==='link')e.setAttribute('href',x);
 else if(c.tipo==='video'){if(x){e.dataset.v=x;e.setAttribute('href','https://www.youtube.com/watch?v='+x)}else{delete e.dataset.v;e.removeAttribute('href')}}
 else if(c.tipo==='titulo'&&!c.simples)alinha(e,x);
 else e.textContent=x}
const TODAS=()=>{const i=SALAS.findIndex(s=>s.id==='hoje');return[...SALAS.slice(0,i),...D.novos.map(NOVO),...SALAS.slice(i)]};
const campos=s=>s.partes.flatMap(p=>p.campos);
const solta=e=>{if(e.children.length)[...e.childNodes].forEach(x=>{if(x.nodeType===3&&x.textContent.trim()){const y=doc.createElement('span');x.replaceWith(y);y.append(x)}})};
function prepara(s,n){nos[s.id]=n;n.querySelectorAll('p,.leg,.data').forEach(solta);for(const c of campos(s))visto[chave(s,c.k)]=pronto[chave(s,c.k)]=ler(s,c)}
function molde(s){const n=nos.molde.cloneNode(true),poeT=(q,x)=>n.querySelector(q).textContent=x;poeT('.data span',s.novo.data);poeT('p','Conte o que aconteceu.');alinha(n.querySelector('h2'),'Escreva o título deste capítulo.');const a=n.querySelector('.q'),i=a.querySelector('img');delete a.dataset.v;a.removeAttribute('href');a.removeAttribute('aria-label');i.src=s.novo.foto;i.alt='';i.loading='eager';i.style.objectFit='cover';i.style.aspectRatio='900/716';return n}
function leva(){if(!W)return;const l=TODAS();for(const s of l)if(!nos[s.id])prepara(s,molde(s));
 for(const id in nos)if(id!=='molde'&&(D.fora.includes(id)||!l.some(s=>s.id===id)))nos[id].remove();
 let antes=nos.capa;for(const s of l){if(D.fora.includes(s.id))continue;const n=nos[s.id];if(s.id!=='capa'&&antes.nextElementSibling!==n)antes.after(n);antes=n}
 for(const s of l)for(const c of campos(s))pinta(s,c);
 W.eval('costura()');pendura();barra()}
/* ---- o varal */
let desenho='';
const rotulo=s=>s.novo?valor(s,'data')||s.nome:s.nome;
function pendura(){const l=TODAS(),d=JSON.stringify([l.map(s=>[s.id,rotulo(s)]),D.fora]);if(d!==desenho){desenho=d;
 pecas.replaceChildren(...l.map(s=>el('button',{type:'button','data-sala':s.id,className:D.fora.includes(s.id)?'fora-da-pagina':'','aria-label':rotulo(s)+(D.fora.includes(s.id)?', fora da página':''),onclick:()=>{if(D.fora.includes(s.id)||(sala===s.id&&!aberto&&!andando))abre(s.id);else{fecha();anda(s)}}},el('span',{textContent:rotulo(s)}))),
 el('button',{type:'button',id:'mais',onclick:()=>nova.click()},el('span',{textContent:'Pôr mais um'})))}
 corda();marca();posicao()}
const nova=el('input',{type:'file',id:'nova',accept:'image/*',hidden:true,'aria-label':'Foto do capítulo novo'});corpo.append(nova);
nova.onchange=async()=>{if(!nova.files[0])return;try{const foto=await lerFoto(nova.files[0]),id='n'+Date.now(),d=new Date().toLocaleDateString('pt-BR',{month:'long',year:'numeric'});D.novos.push({id,foto,data:d[0].toUpperCase()+d.slice(1)});leva();abre(id)}catch(e){barra(typeof e==='string'?e:'Não consegui abrir essa imagem.')}nova.value=''};
const altura=x=>17+Math.sin(x/74)*4.5+Math.sin(x/31)*1.4;
function corda(){const w=Math.max(pecas.offsetWidth,varal.clientWidth);$('#corda').setAttribute('width',w);let d='M-4 '+altura(-4).toFixed(1);for(let x=8;x<=w+12;x+=12)d+=`L${x} ${altura(x).toFixed(1)}`;$('#corda').querySelectorAll('path').forEach(p=>p.setAttribute('d',d));for(const b of pecas.children)b.style.setProperty('--t',altura(b.offsetLeft+b.offsetWidth/2).toFixed(1)+'px')}
function marca(){[...pecas.children].forEach((b,i)=>{const a=b.dataset.sala===sala;if(b.dataset.sala)b.setAttribute('aria-current',String(a));b.style.transform=`rotate(${a?0:[1.6,-1.2,2.1,-1.9,1.1,-2.2][i%6]}deg)`;if(a&&varal.scrollWidth>varal.clientWidth)varal.scrollTo({left:b.offsetLeft-varal.clientWidth/2+b.offsetWidth/2,behavior:parado?'auto':'smooth'})})}
const topo=e=>{let y=0;for(;e;e=e.offsetParent)y+=e.offsetTop;return y},maximo=()=>doc.documentElement.scrollHeight-W.innerHeight;
const chega=(s,alvo)=>Math.round(Math.max(0,Math.min(maximo(),s.id==='capa'?0:s.id==='redes'?1e9:alvo?topo(alvo)-70:topo(nos[s.id])+(s.id==='convite'?-60:44))));
function posicao(){if(!W||!pecas.children.length)return;const l=TODAS().filter(s=>!D.fora.includes(s.id)),y=W.scrollY,P=l.map(s=>chega(s)),X=l.map(s=>{const b=pecas.querySelector(`[data-sala="${s.id}"]`);return b.offsetLeft+b.offsetWidth/2});let x=X.at(-1);for(let i=1;i<P.length;i++)if(y<=P[i]){x=X[i-1]+(X[i]-X[i-1])*Math.max(0,(y-P[i-1])/((P[i]-P[i-1])||1));break}
 aqui.style.transform=`translate(${x.toFixed(1)}px,${altura(x).toFixed(1)}px)`;if(!andando&&!aberto){let k=Math.max(0,l.findIndex(s=>s.id===sala));P.forEach((p,i)=>{if(Math.abs(p-y)<Math.abs(P[k]-y)-2)k=i});if(l[k].id!==sala){sala=l[k].id;marca()}}}
/* ---- andar pela história */
function anda(s,alvo,ms){if(!W)return Promise.resolve();sala=s.id;marca();const y0=W.scrollY,y1=chega(s,alvo),d=Math.abs(y1-y0),dur=parado||d<4?0:ms||Math.min(1500,420+d*.16),eu=andando=++passo;
 return new Promise(ok=>{if(!dur){W.scrollTo(0,y1);andando=0;pisca();return ok()}const t0=performance.now(),q=n=>{if(eu!==andando)return ok();const t=Math.min(1,(n-t0)/dur),e=t<.5?4*t*t*t:1-(-2*t+2)**3/2;W.scrollTo(0,y0+(y1-y0)*e);if(t<1)requestAnimationFrame(q);else{andando=0;pisca();ok()}};requestAnimationFrame(q)})}
function pisca(){if(!W||aberto)return;const c=doc.body.classList;c.remove('pisca');doc.body.offsetWidth;c.add('pisca')}
/* ---- campos */
const url=x=>{x=x.trim();if(!x)return null;if(!/^https?:\/\//i.test(x))x='https://'+x;try{const u=new URL(x);return/^https?:$/.test(u.protocol)&&/\.[a-z]{2,}$/i.test(u.hostname)?u.href:null}catch{return null}};
const idYt=x=>(x.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/|live\/)([\w-]{11})(?![\w-])/)||[])[1];
const capaYt=id=>new Promise(ok=>{const l=['maxresdefault','hq720','mqdefault'];(function vai(i){const u=`https://i.ytimg.com/vi/${id}/${l[i]}.jpg`,m=new Image;m.onload=()=>m.naturalWidth>200?ok(u):i<2?vai(i+1):ok(null);m.onerror=()=>i<2?vai(i+1):ok(null);m.src=u})(0)});
function lerFoto(arq,recorte){return new Promise((ok,erro)=>{const u=URL.createObjectURL(arq),i=new Image;i.onerror=()=>erro('Não consegui abrir essa imagem.');i.onload=()=>{const k=Math.min(1,(recorte?1500:1100)/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);if(recorte&&i.naturalWidth<1080)return erro('Essa foto tem '+i.naturalWidth+' px de largura e perderia nitidez na capa. Envie uma com 1080 px ou mais.');if(Math.max(i.naturalWidth,i.naturalHeight)<600)return erro('Essa imagem é pequena. Envie uma com 600 px ou mais.');
 const p=x.getImageData(0,0,c.width,c.height).data;let vazio=0,a=c.width,b=c.height,A=-1,B=0;for(let j=3,q=0;j<p.length;j+=4,q++)if(p[j]<20)vazio++;else{const X=q%c.width,Y=q/c.width|0;if(X<a)a=X;if(X>A)A=X;if(Y<b)b=Y;if(Y>B)B=Y}if(A<0)return erro('Essa imagem está vazia.');if(vazio/(p.length/4)<=.005)return ok(c.toDataURL('image/jpeg',.86));
 const s=document.createElement('canvas'),r=s.getContext('2d');if(recorte){s.width=A-a+1;s.height=B-b+1;r.drawImage(c,-a,-b);return ok(s.toDataURL('image/png'))}s.width=c.width;s.height=c.height;r.fillStyle='#e5dccd';r.fillRect(0,0,s.width,s.height);r.drawImage(c,0,0);ok(s.toDataURL('image/jpeg',.86))};i.src=u})}
const acharItem=id=>{for(const s of TODAS())for(const p of s.partes)if((p.id?s.id+'/'+p.id:s.id)===id)return{s,p,id};return null};
const nomeDe=(s,p)=>p.nome?p.nome(k=>valor(s,k)):rotulo(s);
let n=0,crescem=[];
function formulario({s,p,id}){const fo=el('form',{onsubmit:e=>{e.preventDefault();document.activeElement.blur()}}),ac=el('div',{className:'acoes'}),acao=(txt,fz)=>{const b=el('button',{type:'button',className:'fio',textContent:txt});b.onclick=()=>fz(b);ac.append(b)};
 for(const c of p.campos){const eid='c'+n++,em=el('em',{id:eid,role:'alert'}),q=chave(s,c.k);
  if(c.tipo==='foto'){const i=el('input',{type:'file',accept:'image/*','aria-label':c.nome}),x=valor(s,c.k);i.onchange=async()=>{if(!i.files[0])return;try{grava(s,c.k,await lerFoto(i.files[0],c.recorte));leva();abre(id)}catch(e){em.textContent=typeof e==='string'?e:'Não consegui abrir essa imagem.'}i.value=''};
   fo.append(el('label',{className:'foto','data-k':c.k},el('img',{src:/^(data:|https?:)/.test(x)?x:'../'+x,alt:''}),el('span',{textContent:c.nome}),i,em));if(x!==pronto[q])acao('Voltar à foto anterior',()=>{grava(s,c.k,pronto[q]);leva();abre(id)});continue}
  const i=el(c.area?'textarea':'input',{value:c.tipo==='video'?(valor(s,c.k)?'https://youtu.be/'+valor(s,c.k):''):valor(s,c.k),maxLength:c.tipo==='link'||c.tipo==='video'?300:c.max,'aria-describedby':eid});if(c.area){i.rows=1;i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();i.blur()}}}else i.type=c.tipo==='link'||c.tipo==='video'?'url':'text';if(i.type==='url')i.autocapitalize='off';
  const cresce=()=>{if(c.area){i.style.height='auto';i.style.height=i.scrollHeight+1+'px'}};crescem.push(cresce);
  const erra=m=>{em.textContent=m;i.setAttribute('aria-invalid','true');erros.add(q);barra()},certo=()=>{em.textContent='';i.removeAttribute('aria-invalid');erros.delete(q)};
  const manda=async()=>{cresce();const x=i.value.replace(/\n/g,' ');
   if(c.tipo==='link'){const u=url(x);if(!u)return erra('Confira o endereço do link.');certo();grava(s,c.k,u===pronto[q]+'/'?pronto[q]:u);return leva()}
   if(c.tipo==='video'){if(!x.trim()&&c.livre){certo();grava(s,c.k,'');return leva()}const y=idYt(x);if(!y)return erra('Cole o link de um vídeo do YouTube.');certo();if(y===valor(s,c.k))return barra();grava(s,c.k,y);if(c.foto){if(y===pronto[q])for(const k of[c.foto,...(c.limpa||[])])grava(s,k,pronto[chave(s,k)]);else{for(const k of c.limpa||[])grava(s,k,k==='min'?'':'Vídeo novo');leva();const u=await capaYt(y);if(u&&valor(s,c.k)===y)grava(s,c.foto,u)}}leva();if(aberto===id)abre(id);return}
   if(!x.trim()&&!c.livre)return erra('Escreva alguma coisa aqui.');certo();grava(s,c.k,x);leva();dentro.querySelector('h2').textContent=nomeDe(s,p)};
  if(i.type==='url')i.onchange=manda;else i.oninput=manda;fo.append(el('label',{'data-k':c.k},c.nome,i,em))}
 if(!p.id&&!s.fixo){if(s.novo){const k=D.novos.findIndex(x=>x.id===s.id),troca=o=>()=>{[D.novos[k],D.novos[k+o]]=[D.novos[k+o],D.novos[k]];leva();abre(id)};if(k>0)acao('Pôr antes',troca(-1));if(k<D.novos.length-1)acao('Pôr depois',troca(1));
   acao('Apagar',b=>{if(!b.dataset.c){b.dataset.c=1;b.textContent='Apagar mesmo';return}for(const q in D.v)if(q.startsWith(s.id+'.'))delete D.v[q];D.novos.splice(k,1);D.fora=D.fora.filter(x=>x!==s.id);fecha();sala='hoje';leva();anda(SALAS.find(x=>x.id==='hoje'))})}
  if(D.fora.includes(s.id))acao('Pôr de volta',()=>{D.fora=D.fora.filter(x=>x!==s.id);leva();abre(id)});else acao('Tirar da página',()=>{D.fora.push(s.id);limpa(id);leva();abre(id)})}
 if(ac.children.length)fo.append(ac);return fo}
const limpa=id=>{const x=id&&acharItem(id);for(const q of[...erros])if(!x||x.p.campos.some(c=>chave(x.s,c.k)===q))erros.delete(q)};
const alvoDe=({s,p})=>p.alvo?nos[s.id].querySelector(p.alvo):nos[s.id];
function abre(id,k){const it=acharItem(id);if(!it)return;tocou=true;if(aberto&&aberto!==id)limpa(aberto);const novaG=!aberto,mesma=aberto===id;aberto=id;nota.textContent='';sala=it.s.id;marca();crescem=[];
 const irmas=it.s.partes.length>1?it.s.partes.filter(p=>p!==it.p):[],rola=mesma?dentro.scrollTop:0;
 dentro.replaceChildren(el('h2',{textContent:nomeDe(it.s,it.p)}),...(irmas.length?[el('div',{className:'irmas'},...irmas.map(p=>el('button',{type:'button',className:'fio',textContent:nomeDe(it.s,p),onclick:()=>abre(p.id?it.s.id+'/'+p.id:it.s.id)})))]:[]),formulario(it));crescem.forEach(x=>x());dentro.scrollTop=rola;
 gav.inert=false;corpo.classList.add('aberta');const fora=D.fora.includes(it.s.id);escolhe(fora?null:it);if(novaG)$('#puxador').focus({preventScroll:true});barra();
 const campo=k&&dentro.querySelector(`[data-k="${k}"]`);if(campo)dentro.scrollTop=Math.max(0,campo.offsetTop-dentro.offsetTop-90);
 if(fora)return;const c=k&&it.p.campos.find(x=>x.k===k),e=c?acha(it.s,c):it.p.alvo?alvoDe(it):null,y=chega(it.s,e);if(Math.abs(W.scrollY-y)>40)anda(it.s,e).then(()=>{if(aberto===id)enquadra(it,e)});else enquadra(it,e)}
function escolhe(it){if(!W)return;doc.querySelectorAll('.escolhida').forEach(e=>e.classList.remove('escolhida'));doc.body.classList.remove('pisca');if(it)alvoDe(it).classList.add('escolhida')}
/* no celular a página sobe o que for preciso para a peça continuar à vista */
function enquadra(it,e){if(largo.matches){tela.style.transform='';return}e=e||alvoDe(it);const r=e.getBoundingClientRect(),livre=innerHeight-gav.offsetHeight-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tecla'))||0),meio=r.height>livre-24?r.top+(livre-24)/2:(r.top+r.bottom)/2;tela.style.transform=`translateY(${Math.max(-Math.max(0,tela.offsetHeight-livre),Math.min(0,livre/2-meio))}px)`}
function fecha(){if(!aberto)return;limpa(aberto);aberto=null;corpo.classList.remove('aberta');gav.inert=true;tela.style.transform='';escolhe(null);barra()}
varal.addEventListener('wheel',e=>{if(!e.deltaX&&varal.scrollWidth>varal.clientWidth){e.preventDefault();varal.scrollLeft+=e.deltaY}},{passive:false});
$('#puxador').onclick=()=>{fecha();pecas.querySelector('[aria-current=true]')?.focus({preventScroll:true})};addEventListener('keydown',e=>{if(e.key==='Escape'&&aberto)$('#puxador').click()});
let py=null;$('#puxador').addEventListener('pointerdown',e=>{py=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)});$('#puxador').addEventListener('pointermove',e=>{if(py!==null&&!largo.matches){gav.style.transition='none';gav.style.transform=`translateY(${Math.max(0,e.clientY-py)}px)`}});for(const x of['pointerup','pointercancel'])$('#puxador').addEventListener(x,e=>{if(py===null)return;const d=e.clientY-py;py=null;gav.style.transition='';gav.style.transform='';if(d>60)fecha()});
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{const k=Math.max(0,innerHeight-visualViewport.height-visualViewport.offsetTop);document.documentElement.style.setProperty('--tecla',(k>90&&!largo.matches?k:0)+'px');if(aberto&&k>90)setTimeout(()=>{const it=aberto&&acharItem(aberto);if(it&&!D.fora.includes(it.s.id))enquadra(it)},60)});
/* ---- publicar */
const ordena=o=>JSON.stringify([Object.entries(o.v).sort(),o.fora.slice().sort(),o.novos]),mudou=()=>ordena(D)!==ordena(pub);
function barra(aviso){const m=mudou(),e=erros.size;$('#publicar').hidden=!m;$('#publicar').disabled=e>0;$('#descarta').hidden=!m&&!e;if(aviso||e||m)nota.textContent=aviso||(e?'Falta corrigir um campo.':'');else if(nota.textContent==='Falta corrigir um campo.')nota.textContent='';mede()}
function mede(){document.documentElement.style.setProperty('--base',$('#base').offsetHeight+'px')}
new ResizeObserver(()=>{mede();if(W){corda();posicao()}}).observe($('#base'));
$('#descarta').onclick=()=>{const x=aberto;fecha();erros.clear();D=copia(pub);if(!acharItem(sala))sala='hoje';leva()};
$('#publicar').onclick=()=>{if(!poe(D))return barra('As imagens passaram do espaço deste aparelho. Use imagens menores.');pub=copia(D);fecha();barra('Publicado às '+new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}).replace(':','h')+', só nesta demonstração.')};
addEventListener('beforeunload',e=>{if(mudou())e.preventDefault()});
/* ---- a página carrega */
tela.onload=()=>{const w=tela.contentWindow;if(!w.document.querySelector('.falta'))return;W=w;doc=w.document;doc.head.append(Object.assign(doc.createElement('style'),{textContent:`html{scrollbar-width:none}.cap,.abre,.falta,footer{cursor:pointer}
.ana img.cheia{inset:0;width:100%;height:100%;margin:0;object-fit:cover;object-position:50% 18%}.ana img.corte{max-height:94%;object-fit:contain;object-position:50% 100%}
:is(.cap,.abre)::after{content:"";position:absolute;inset:-4px 7px -22px;border:2px solid #0000;pointer-events:none;z-index:5}:is(.cap,.abre).escolhida::after{border-color:#96532f}.fora h1{opacity:0}h1{transition:opacity .5s}
.escolhida:not(.cap,.abre){outline:2px solid #96532f;outline-offset:-8px}:is(.semana>div,.dois a,p).escolhida{outline-offset:7px}
@keyframes vem{0%,100%{outline-color:transparent;border-color:transparent}35%{outline-color:#96532f;border-color:#96532f}}.pisca :is(.falta,footer){outline:2px solid transparent;outline-offset:-8px;animation:vem 1.5s ease}.pisca :is(.cap,.abre)::after{animation:vem 1.5s ease}`}));
 doc.documentElement.classList.add('fora');nos.molde=doc.querySelector('.c2').cloneNode(true);solta(nos.molde.querySelector('.data'));for(const s of SALAS)prepara(s,doc.querySelector(s.sel));
 leva();corpo.classList.add('pronta');w.addEventListener('scroll',posicao,{passive:true});w.addEventListener('resize',()=>{w.eval('costura()');posicao()});for(const x of['wheel','touchstart'])w.addEventListener(x,()=>{andando=0;if(aberto&&!largo.matches)fecha()},{passive:true});
 doc.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();let m=null;for(const s of TODAS()){if(D.fora.includes(s.id)||!nos[s.id].contains(e.target))continue;for(const p of s.partes){if(p.alvo&&!nos[s.id].querySelector(p.alvo).contains(e.target))continue;const c=p.campos.find(c=>c.sel!==':scope'&&acha(s,c)?.contains(e.target));if(!m||p.alvo||c)m={id:p.id?s.id+'/'+p.id:s.id,k:c&&c.k}}}if(m)abre(m.id,m.k)},true)};
$('#abrir').onclick=async()=>{corpo.classList.remove('fora');doc&&doc.documentElement.classList.remove('fora');mede();await anda(SALAS[1],null,1700);if(!tocou&&!mudou())barra('Toque no que você quer mudar.');nota.textContent=tocou?nota.textContent:'Toque no que você quer mudar.';mede();pecas.querySelector('[aria-current=true]')?.focus({preventScroll:true})};
tela.src='../index.html';
})();
