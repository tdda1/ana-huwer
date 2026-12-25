/* Leva os dados do painel para a página. */
const PADRAO={
 capa:{foto:'',l1:'Gestão do lar para mulheres',l2:'com vida profissional ativa'},
 manuais:{f:{rotulo:'Fórmula da Limpeza',link:'https://chk.eduzz.com/D0R8YE619Y'},m:{rotulo:'Manual A Casa',link:'https://chk.eduzz.com/8017QXPQ07'}},
 posts:[{id:'guarda-roupa',foto:'img/guarda-roupa.webp',nome:'Guarda-roupa',fala:'A roupa volta para a cadeira,',on:true},{id:'cozinha',foto:'img/cozinha.webp',nome:'Cozinha',fala:'a bancada acumula objetos',on:true},{id:'gavetas',foto:'img/gavetas.webp',nome:'Gavetas e armários',fala:'e encontrar um utensílio exige abrir vários armários.',on:true},{id:'despensa',foto:'img/despensa.webp',nome:'Despensa',fala:'O caminho é ensinar como devolver cada coisa ao seu endereço.',on:true}],
 retrato:{foto:'',frase:'Uma casa bem gerida não consome a mulher que a conduz.',texto:'Personal Organizer, especialista em Gestão Empresarial e consultora de Gestão do Lar. Também forma funcionárias domésticas e equipes de limpeza.'},
 videos:[{id:'hVjHE03QqJ4',nome:'Como deixar de ser a única pessoa que sabe onde fica tudo na sua casa?',min:'50',foto:'img/video-1.webp'},{id:'ioACyBj_dR4',nome:'Como transformar aquele canto da bagunça em um espaço funcional',min:'7',foto:'img/video-2.webp'},{id:'fGMcE9Mrml4',nome:'O cuidado da casa tem pesado?',min:'14',foto:'img/video-3.webp'}],
 carta:{titulo:'Cada casa é única. Me conta da sua?',texto:'São nove perguntas para marcar uma consultoria gratuita com a Ana.',botao:'Responder à Ana',link:'https://form.jotform.com/242335990730054'},
 marca:{titulo:'Este lugar está livre',texto:'156 mil pessoas acompanham a Ana. Se a sua marca cuida bem de uma casa, ela cabe aqui.',botao:'Propor uma parceria',zap:'',com:{on:false,nome:'',foto:'',link:''}},
 redes:{insta:'https://www.instagram.com/anahuwer.organizer/',yt:'https://www.youtube.com/@anahuwerpersonalorganizer'}
};
function aplica(w,D){
 const d=w.document,q=s=>d.querySelector(s),no=(t,p,...f)=>{const e=d.createElement(t);Object.assign(e,p);e.append(...f);return e},tx=(e,v)=>{if(e.textContent!==v)e.textContent=v},im=(e,v)=>{if(e.getAttribute('src')!==v)e.src=v};
 const solta=(e,v)=>{if(e.getAttribute('aria-label')!==v){e.textContent=v;w.CASA.solta(e)}};
 const cs=d.querySelectorAll('.abre p span');tx(cs[0],D.capa.l1);tx(cs[1],D.capa.l2);{const e=q('.abre img');D.capa.foto?im(e,D.capa.foto):/^img.ana/.test(e.getAttribute('src'))||(e.src='img/ana.webp',w.rosto&&w.rosto())}
 const ms=d.querySelectorAll('.manual');['f','m'].forEach((k,i)=>{tx(ms[i].firstElementChild,D.manuais[k].rotulo);ms[i].setAttribute('aria-label',D.manuais[k].rotulo);ms[i].href=D.manuais[k].link});
 const f=q('.fala'),vis=D.posts.filter(x=>x.on),sp=JSON.stringify(vis.map(x=>[x.id,x.foto]));
 if(f.dataset.s!==sp){f.dataset.s=sp;d.querySelectorAll('.post').forEach(e=>e.remove());f.replaceChildren();vis.forEach(x=>{const g=no('figure',{className:'i post'},no('img',{src:x.foto,alt:'Post da Ana: '+x.nome}));g.dataset.id=x.id;q('[data-i=retrato]').before(g);const s=no('span',{className:'f solta',textContent:x.fala});f.append(s);w.CASA.solta(s)})}
 vis.forEach((x,i)=>solta(f.children[i],x.fala));
 im(q('[data-i=retrato] img'),D.retrato.foto||'img/retrato.webp');solta(q('.bio b'),D.retrato.frase);tx(q('.bio p'),D.retrato.texto);
 D.videos.forEach((x,i)=>{const a=q(`[data-i=v${i+1}]`),t=q(`[data-i=v${i+1}t]`),n=x.min==1?'minuto':'minutos';a.href='https://www.youtube.com/watch?v='+x.id;a.setAttribute('aria-label','Vídeo: '+x.nome);im(a.querySelector('img'),x.foto);if(i==2)t.firstElementChild.replaceChildren(...(x.min?[x.min,no('br',{}),n]:[]));else tx(t,x.min?(i?'':'Uma conversa de ')+x.min+' '+n:'')});
 const c=q('.carta');tx(c.children[0],D.carta.titulo);tx(c.children[1],D.carta.texto);tx(c.children[2],D.carta.botao);c.href=D.carta.link;
 const m=q('.marca'),x=D.marca.com;solta(m.children[0],D.marca.titulo);tx(m.children[1],D.marca.texto);tx(m.children[2],D.marca.botao);
 let p=m.querySelector('.peca');if(!p){p=no('span',{className:'peca'},no('small',{textContent:'Publicidade'}),no('img',{alt:''}),no('u',{}));m.append(p)}
 m.classList.toggle('com',x.on);const pi=p.children[1];pi.hidden=!x.foto;if(x.foto){im(pi,x.foto);pi.alt=x.nome}tx(p.children[2],x.nome||'Nome da marca');
 m.href=x.on?(x.link||'#'):D.marca.zap?'https://wa.me/55'+D.marca.zap:'https://ig.me/m/anahuwer.organizer';
 const r=d.querySelectorAll('.fecha a');r[0].href=D.redes.insta;r[1].href=D.redes.yt;w.CASA.refaz();
}
