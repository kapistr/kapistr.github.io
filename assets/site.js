
(function(){[].slice.call(document.querySelectorAll('[data-copy]')).forEach(function(b){b.addEventListener('click',function(){var url=b.dataset.copy,label=b.textContent;
function done(){b.textContent='Kopyalandı ✓';setTimeout(function(){b.textContent=label},2000)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done,function(){window.prompt('Bağlantı:',url)})}else{window.prompt('Bağlantı:',url)}})})})();
(function(){var nf=document.getElementById('nf-hint');if(!nf)return;var path=location.pathname;if(path.indexOf('/urun/')<0)return;var m=path.split('/').pop().match(/^(.+?)-[0-9]+[.]html$/);if(!m)return;
var q=decodeURIComponent(m[1]).split('-').slice(0,6).join(' '),a=document.createElement('a');a.href=nf.dataset.root+'arama.html?q='+encodeURIComponent(q);
a.textContent='"'+q+'" için ara →';nf.textContent='Bu ürün artık takip listemizde olmayabilir. Benzerlerini bulmak için: ';nf.appendChild(a);nf.hidden=false;})();
(function(){var now=Date.now();[].slice.call(document.querySelectorAll('[data-fresh]')).forEach(function(el){var age=now-Date.parse(el.dataset.fresh);
var ok=age>=-300000&&age<=3600000;if(el.hasAttribute('data-label')){if(ok)el.textContent=el.dataset.label;}else{el.hidden=!ok;}});})();
(function(){var base=document.querySelector('[data-leafbase]');if(!base)return;var a=new URLSearchParams(location.search).get('alt')||'';
if(a&&(' '+base.dataset.leaves+' ').indexOf(' '+a+' ')>=0)location.replace(base.dataset.leafbase+a+'.html');})();
(function(){var r=document.querySelector('details.refine');if(r&&window.innerWidth<760)r.open=false;})();
(function(){var list=document.querySelector('[data-list]');if(!list)return;var cards=[].slice.call(list.querySelectorAll('[data-card]'));var params=new URLSearchParams(location.search);
var filt={alt:params.get('alt')||'',main:'',store:'',brand:params.get('marka')||'',flag:''},lo=0,hi=0,shown=60,sort=document.getElementById('sort'),more=document.getElementById('more');
var brand=document.getElementById('brand'),pmin=document.getElementById('pmin'),pmax=document.getElementById('pmax'),none=document.getElementById('none');
function key(c,k){return parseFloat(c.dataset[k]||'0')}
function has(c,k,v){return (' '+(c.dataset[k]||'')+' ').indexOf(' '+v+' ')>=0}
function pass(c){if(filt.alt&&c.dataset.alt!==filt.alt)return false;if(filt.main&&c.dataset.main!==filt.main)return false;if(filt.store&&!(has(c,'shops',filt.store)||c.dataset.store===filt.store))return false;
if(filt.brand&&c.dataset.brand!==filt.brand)return false;var p=key(c,'price');if((lo||hi)&&!p)return false;if(lo&&p<lo)return false;if(hi&&p>hi)return false;
if(filt.flag==='drop'&&!(c.dataset.today==='1'&&key(c,'change')<0))return false;if(filt.flag==='good'&&c.dataset.verdict!=='good')return false;
if(filt.flag==='multi'&&key(c,'stores')<2)return false;return true}
function apply(){var order=cards.slice();var s=sort?sort.value:'';
if(s==='drop')order.sort(function(a,b){return key(a,'change')-key(b,'change')});else if(s==='cheap')order.sort(function(a,b){return (key(a,'price')||1e12)-(key(b,'price')||1e12)});
else if(s==='dear')order.sort(function(a,b){return key(b,'price')-key(a,'price')});else if(s==='stores')order.sort(function(a,b){return key(b,'stores')-key(a,'stores')});
var n=0;order.forEach(function(c){list.appendChild(c);var ok=pass(c);if(ok)n++;c.hidden=!ok||n>shown;});
if(more)more.hidden=n<=shown;var cnt=document.getElementById('count');if(cnt)cnt.textContent=n;if(none)none.hidden=n>0;
[].slice.call(document.querySelectorAll('[data-f]')).forEach(function(x){x.classList.toggle('on',filt[x.dataset.f]===x.dataset.v)});}
[].slice.call(document.querySelectorAll('[data-f]')).forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();var k=b.dataset.f;filt[k]=filt[k]===b.dataset.v?'':b.dataset.v;shown=60;apply();});});
if(brand){if(filt.brand)brand.value=filt.brand;brand.addEventListener('change',function(){filt.brand=brand.value;shown=60;apply();});}
function price(){lo=parseFloat(pmin&&pmin.value)||0;hi=parseFloat(pmax&&pmax.value)||0;shown=60;apply();}
[pmin,pmax].forEach(function(x){if(x)x.addEventListener('input',function(){clearTimeout(x.t);x.t=setTimeout(price,300);});});
if(sort)sort.addEventListener('change',apply);if(more)more.addEventListener('click',function(){shown+=60;apply();});apply();})();
(function(){document.querySelectorAll('[data-gallery]').forEach(function(g){
var main=g.querySelector('.gallery-main'),thumbs=Array.from(g.querySelectorAll('[data-photo]')),dialog=g.querySelector('dialog'),large=dialog&&dialog.querySelector('img'),idx=0;
if(!main)return;
function show(i){if(!thumbs.length)return;idx=(i+thumbs.length)%thumbs.length;main.src=thumbs[idx].dataset.photo;main.alt=thumbs[idx].dataset.alt;
if(large){large.src=main.src;large.alt=main.alt;}thumbs.forEach(function(t,n){t.setAttribute('aria-pressed',n===idx?'true':'false')});
g.querySelectorAll('[data-photo-count]').forEach(function(c){c.textContent=(idx+1)+' / '+thumbs.length});}
thumbs.forEach(function(t,i){t.addEventListener('click',function(){show(i)})});
g.querySelectorAll('[data-photo-step]').forEach(function(b){b.addEventListener('click',function(){show(idx+Number(b.dataset.photoStep))})});
g.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(idx+(e.key==='ArrowRight'?1:-1))}});
var open=g.querySelector('.gallery-open');if(open&&dialog)open.addEventListener('click',function(){large.src=main.src;large.alt=main.alt;if(dialog.showModal)dialog.showModal()});
if(dialog)dialog.addEventListener('click',function(e){if(e.target===dialog)dialog.close()});
});})();
(function(){
/* 0.34.0 search: Turkish letters folded (kılıf = kilif), a few spelling twins (pad = ped, t-shirt = tişört), every query word must
   start a word of the product, results grouped by category (user: "ped" shows hygiene pads and thermal pads separately). */
var TR={'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'},SYN={pad:'ped',pads:'ped',tshirt:'tisort',tshirts:'tisort'};
function fold(s){return String(s||'').toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g,function(c){return TR[c]}).replace(/t-shirt/g,'tshirt')}
function words(s){return fold(s).split(/[^a-z0-9]+/).filter(Boolean).map(function(w){return SYN[w]||w})}
function score(it,qw){if(!it._w)it._w=words(it.n+' '+it.b+' '+it.l+' '+it.m);var s=0;
for(var i=0;i<qw.length;i++){var best=0;for(var j=0;j<it._w.length;j++){var w=it._w[j];if(w===qw[i]){best=3;break}if(w.indexOf(qw[i])===0)best=2}if(!best)return 0;s+=best}
return s+(it.p==='stokta yok'?0:0.5)}
function search(items,q){var qw=words(q);if(!qw.length)return [];var out=[];
items.forEach(function(it){var s=score(it,qw);if(s)out.push([s,it])});out.sort(function(a,b){return b[0]-a[0]||a[1].n.length-b[1].n.length});return out.map(function(x){return x[1]})}
function money(k){return (k/100).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL'}
/* 0.43.0 compact index: categories once, rows as arrays (name, brand, category, image, price in kuruş, + shipping, stores, page) */
function unpack(d){if(Array.isArray(d))return d;var c=d.c;return d.p.map(function(r){var x=c[r[2]];return {n:r[0],b:r[1],m:x[0],l:x[1],k:x[2],a:x[3],
i:r[3]?'img/'+r[3]:'',v:r[4],p:r[4]?money(r[4])+(r[5]?' + kargo':''):'stokta yok',s:r[6],h:'urun/'+r[7]+'.html',id:+String(r[7]).split('-').pop(),x:r[5]}})}
var cache=null;function load(src){if(!cache)cache=fetch(src).then(function(r){return r.json()}).then(unpack);return cache}
window.kapisCatalogue=function(){var f=document.querySelector('form.search');return load((f?f.dataset.root:'')+'assets/katalog.json')};
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function card(it,root){var a=el('a','card catalog-card');a.href=root+it.h;a.style.textDecoration='none';var pic=el('span','pic');
if(it.i){var image=el('img');image.src=root+it.i;image.alt=it.n;image.loading='lazy';image.decoding='async';pic.appendChild(image)}
else{var ph=el('span','ph');ph.appendChild(el('b','',it.b));pic.appendChild(ph)}
var body=el('span','body');body.appendChild(el('span','meta category',it.l));var title=el('h3','',it.n);title.title=it.n;body.appendChild(title);body.appendChild(el('span','price',it.p));body.appendChild(el('span','meta stores',it.s+' mağazada'));body.appendChild(el('span','chart-slot'));
a.appendChild(pic);a.appendChild(body);return a}
var form=document.querySelector('form.search'),root=form?form.dataset.root:'',input=document.getElementById('q'),src=root+'assets/katalog.json';
var box=document.getElementById('results');
if(box){var params=new URLSearchParams(location.search),q=(params.get('q')||'').trim(),only=params.get('alt')||'';if(input)input.value=q;var head=document.getElementById('qhead');
if(!q){head.textContent='Aramak istediğin ürünü yukarıya yaz.'}
else load(src).then(function(items){var hits=search(items,q);var groups={},order=[];
hits.forEach(function(it){var k=it.a;if(!groups[k]){groups[k]={m:it.m,l:it.l,k:it.k,a:it.a,items:[]};order.push(k)}groups[k].items.push(it)});
order.sort(function(x,y){return groups[y].items.length-groups[x].items.length});
function link(alt){return 'arama.html?q='+encodeURIComponent(q)+(alt?'&alt='+alt:'')}
if(!hits.length){head.textContent='"'+q+'" için ürün bulunamadı.';return}
if(only&&groups[only]){var g=groups[only];head.textContent='"'+q+'" · '+g.m+' › '+g.l+' ('+g.items.length+')';
var back=el('a','chip','← Tüm sonuçlar');back.href=link('');box.appendChild(back);var grid=el('div','grid');g.items.slice(0,120).forEach(function(it){grid.appendChild(card(it,''))});box.appendChild(grid);return}
head.textContent='"'+q+'" için '+hits.length+' ürün, '+order.length+' kategoride';
var chips=el('div','filters');order.forEach(function(k){var g=groups[k],c=el('a','chip');c.href=link(k);c.textContent=g.l+' ';c.appendChild(el('span','cnt',String(g.items.length)));chips.appendChild(c)});box.appendChild(chips);
box.appendChild(el('h2','','En uygun sonuçlar'));var top=el('div','grid');hits.slice(0,8).forEach(function(it){top.appendChild(card(it,''))});box.appendChild(top);
if(order.length>1){box.appendChild(el('h2','','Kategorilere göre'));order.forEach(function(k){var g=groups[k],sec=el('section','group'),h=el('h3','',g.m+' › '+g.l+' ');h.appendChild(el('span','cnt',g.items.length+' ürün'));
var more=el('a','',' Tümünü gör →');more.href=link(k);h.appendChild(more);sec.appendChild(h);var grid=el('div','grid');g.items.slice(0,4).forEach(function(it){grid.appendChild(card(it,''))});sec.appendChild(grid);box.appendChild(sec)})}
}).catch(function(){document.getElementById('qhead').textContent='Arama dizini yüklenemedi.'})}
/* suggestions while typing (all pages) */
if(input&&form){var ac=el('div','ac');ac.hidden=true;form.appendChild(ac);var timer=null;
function show(){var q=input.value.trim();if(q.length<2){ac.hidden=true;return}load(src).then(function(items){var hits=search(items,q),seen={},cats=[];
hits.forEach(function(it){if(!seen[it.a]&&cats.length<3){seen[it.a]=1;cats.push(it)}});ac.innerHTML='';
cats.forEach(function(it){var a=el('a','acat');a.href=root+'kategori/'+it.k+'/'+it.a+'.html';a.textContent=it.m+' › '+it.l;ac.appendChild(a)});
hits.slice(0,6).forEach(function(it){var a=el('a','aprod');a.href=root+it.h;a.appendChild(el('span','',it.n));a.appendChild(el('b','',it.p));ac.appendChild(a)});
if(hits.length){var all=el('a','aall','"'+q+'" için '+hits.length+' sonucun tümü →');all.href=root+'arama.html?q='+encodeURIComponent(q);ac.appendChild(all)}
ac.hidden=!hits.length})}
input.setAttribute('autocomplete','off');input.addEventListener('input',function(){clearTimeout(timer);timer=setTimeout(show,150)});
input.addEventListener('focus',function(){load(src);show()});input.addEventListener('blur',function(){setTimeout(function(){ac.hidden=true},200)});
input.addEventListener('keydown',function(e){if(e.key==='Escape')ac.hidden=true})}
})();
/* 0.44.0 "Takip listem": product ids in this browser's localStorage only (key kapis.takip); nothing is sent anywhere */
(function(){var KEY='kapis.takip';
function get(){try{var l=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(l)?l:[]}catch(e){return null}}
function put(l){try{localStorage.setItem(KEY,JSON.stringify(l.slice(0,200)));return true}catch(e){return false}}
window.kapisWatch={get:get,put:put};
var b=document.querySelector('[data-watch]');if(!b||get()===null)return;var id=+b.dataset.watch;
function has(){return (get()||[]).some(function(x){return x.id===id})}
function draw(){var on=has();b.textContent=on?'★ Takip listende (çıkar)':'☆ Takip listeme ekle';b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')}
b.hidden=false;var note=document.querySelector('.watchnote');if(note)note.hidden=false;draw();
b.addEventListener('click',function(){var was=has(),l=(get()||[]).filter(function(x){return x.id!==id});
if(!was)l.unshift({id:id,p:+b.dataset.price||0,x:+b.dataset.plus||0,t:Date.now()});put(l);draw();});})();
(function(){var box=document.getElementById('watchlist');if(!box||!window.kapisWatch)return;var W=window.kapisWatch,list=W.get();
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
if(list===null){box.textContent='Bu tarayıcı yerel depolamaya izin vermiyor (gizli sekme olabilir); takip listesi burada kullanılamıyor.';return}
if(!list.length){box.textContent='Listen boş. Bir ürün sayfasında "Takip listeme ekle" düğmesine dokun; ürün burada görünür.';return}
window.kapisCatalogue().then(function(items){var by={};items.forEach(function(it){by[it.id]=it});box.textContent='';var wrap=el('div','wlist');
list.forEach(function(w){var it=by[w.id],row=el('div','wrow'),th=el('span','th');
if(it&&it.i){var im=el('img');im.src=it.i;im.alt='';im.loading='lazy';th.appendChild(im)}row.appendChild(th);
var name=el(it?'a':'span','t',it?it.n:'Bu ürün artık sitede listelenmiyor');if(it)name.href=it.h;row.appendChild(name);
var pr=el('span','wp');if(it){pr.appendChild(el('b','',it.p));
if(w.p&&it.v&&(w.x||0)===(it.x||0)){var d=(it.v-w.p)*100/w.p,t=Math.abs(d).toFixed(1).replace('.',',');
pr.appendChild(el('small','chg '+(d<=-0.5?'down':d>=0.5?'up':'flat'),d<=-0.5?'▼ %'+t+' eklediğinden beri':d>=0.5?'▲ %'+t+' eklediğinden beri':'eklediğinden beri aynı'))}}
row.appendChild(pr);var x=el('button','chip','Çıkar');x.type='button';
x.addEventListener('click',function(){W.put((W.get()||[]).filter(function(y){return y.id!==w.id}));row.remove();if(!wrap.children.length)box.textContent='Listen boş.'});
row.appendChild(x);wrap.appendChild(row)});box.appendChild(wrap);
box.appendChild(el('p','note','Değişim, ürünü eklediğin andaki sayfa fiyatına göredir. Fiyatlar kendi son okumalarımızdır.'))
}).catch(function(){box.textContent='Ürün listesi yüklenemedi; bağlantını kontrol edip sayfayı yenile.'})})();
/* 0.44.0 similar products: today's prices from the search index, cheaper ones first, loaded when the section comes into view */
(function(){var box=document.querySelector('[data-similar]');if(!box||!window.kapisCatalogue)return;
function fill(){window.kapisCatalogue().then(function(items){var by={};items.forEach(function(it){by[it.id]=it});var me=by[+box.dataset.self]||{},own=me.v||0;
var rows=[].slice.call(box.querySelectorAll('[data-sim]'));
rows.forEach(function(a){var it=by[+a.dataset.sim],sp=a.querySelector('.sp');if(!it||!sp)return;var b=document.createElement('b');b.textContent=it.p;sp.appendChild(b);
var d=own&&it.v&&(it.x||0)===(me.x||0)?Math.round((own-it.v)*100/own):0;a.dataset.d=d;
if(d>=1){var s=document.createElement('small');s.className='cheaper';s.textContent='%'+d+' daha ucuz';sp.appendChild(s)}});
rows.sort(function(a,b){var x=+(a.dataset.d||0),y=+(b.dataset.d||0);return ((y>0)-(x>0))||(Math.abs(x)-Math.abs(y))}).forEach(function(a){box.appendChild(a)})})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting})){io.disconnect();fill()}},{rootMargin:'300px'});io.observe(box)}else fill();})();
/* 0.44.0 price history: 30 days / 90 days / whole record */
(function(){var bs=[].slice.call(document.querySelectorAll('[data-range]'));bs.forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.range;
bs.forEach(function(x){var on=x.dataset.range===k;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false')});
[].slice.call(document.querySelectorAll('[data-panel]')).forEach(function(p){p.hidden=p.dataset.panel!==k})})})})();
/* 0.45.0 price history chart: the price of the day under the pointer (mouse or finger); a day we did not read shows nothing */
(function(){var MON=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'],NS='http://www.w3.org/2000/svg';
function money(k){return (k/100).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL'}
function bind(svg){if(svg.dataset.bound)return;svg.dataset.bound='1';
var g=svg.dataset.geo.split(',').map(Number),L=g[0],T=g[1],W=g[2],H=g[3],N=g[4],lo=g[5],hi=g[6];
var v=svg.dataset.v.split(',').map(function(s){return s===''?null:+s}),start=new Date(svg.dataset.start+'T12:00:00');
var fig=svg.parentNode,tip=document.createElement('div');tip.className='ctip';tip.hidden=true;fig.appendChild(tip);
var line=document.createElementNS(NS,'line');line.setAttribute('class','cross');line.setAttribute('y1',T);line.setAttribute('y2',T+H);line.style.display='none';svg.appendChild(line);
var dot=document.createElementNS(NS,'circle');dot.setAttribute('class','crossdot');dot.setAttribute('r','4.5');dot.style.display='none';svg.appendChild(dot);
function hide(){tip.hidden=true;line.style.display='none';dot.style.display='none'}
function show(e){var r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal,mx=(e.clientX-r.left)*vb.width/r.width,i=Math.round((mx-L)/W*N),best=-1;
for(var k=0;k<=2&&best<0;k++){if(i-k>=0&&i-k<=N&&v[i-k]!=null)best=i-k;else if(i+k>=0&&i+k<=N&&v[i+k]!=null)best=i+k}
if(best<0||mx<L-12||mx>L+W+12){hide();return}
var x=L+best*W/N,y=T+(hi-v[best])*H/(hi-lo),d=new Date(start.getTime()+best*864e5),fr=fig.getBoundingClientRect();
line.setAttribute('x1',x);line.setAttribute('x2',x);line.style.display='';dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.style.display='';
tip.style.left=(r.left-fr.left+x*r.width/vb.width)+'px';tip.style.top=(r.top-fr.top+y*r.height/vb.height)+'px';tip.textContent='';
var b=document.createElement('b');b.textContent=money(v[best]);tip.appendChild(b);tip.appendChild(document.createTextNode(' · '+String(d.getDate()).padStart(2,'0')+' '+MON[d.getMonth()]+' '+d.getFullYear()));tip.hidden=false}
svg.addEventListener('pointermove',show);svg.addEventListener('pointerdown',show);svg.addEventListener('pointerleave',hide)}
window.kapisChart=function(root){[].slice.call((root||document).querySelectorAll('svg.chart[data-v]')).forEach(bind)};window.kapisChart();})();
/* 0.45.0 (user): resting the mouse on a card's small price line for 2 seconds opens the product's 30-day chart beside the card;
   it closes when the mouse leaves the card and the window. On a phone a tap opens it and a tap elsewhere closes it. The chart
   is taken from the product page itself, so it is the same drawing and the cards carry nothing extra. */
(function(){var WAIT=2000,pop=null,owner=null,timer=null,leave=null,cache={};
function load(href){if(!cache[href])cache[href]=fetch(href).then(function(r){if(!r.ok)throw new Error('http');return r.text()}).then(function(t){
var p=new DOMParser().parseFromString(t,'text/html').querySelector('.hpanel[data-panel="30"]');if(!p)throw new Error('none');return p.innerHTML});return cache[href]}
function close(){clearTimeout(timer);timer=null;clearTimeout(leave);if(owner)owner.classList.remove('waiting');if(pop){pop.remove();pop=null}owner=null}
function place(card){if(!pop)return;var r=card.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,vw=document.documentElement.clientWidth,vh=innerHeight;
if(vw<720){pop.classList.add('sheet');return}
var left=r.right+12+w<=vw-8?r.right+12:(r.left-12-w>=8?r.left-12-w:Math.max(8,(vw-w)/2));
pop.style.left=left+'px';pop.style.top=Math.min(Math.max(8,r.top),Math.max(8,vh-h-8))+'px'}
function open(spark){var card=spark.closest('.card')||spark,href=spark.dataset.chart;close();owner=spark;
pop=document.createElement('div');pop.className='cpop';pop.setAttribute('role','dialog');
var head=document.createElement('div');head.className='cpop-head';var a=document.createElement('a');a.href=href;a.textContent=((card.querySelector('h3')||{}).textContent||'').trim();head.appendChild(a);
var x=document.createElement('button');x.type='button';x.className='cpop-x';x.setAttribute('aria-label','Kapat');x.textContent='✕';x.addEventListener('click',close);head.appendChild(x);
var body=document.createElement('div');body.className='cpop-body';body.textContent='Fiyat geçmişi yükleniyor…';
var more=document.createElement('a');more.className='cpop-more';more.href=href;more.textContent='Ürün sayfası →';
pop.appendChild(head);pop.appendChild(body);pop.appendChild(more);
pop.addEventListener('pointerenter',function(){clearTimeout(leave)});pop.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')leave=setTimeout(close,250)});
document.body.appendChild(pop);place(card);
load(href).then(function(html){if(owner!==spark)return;body.innerHTML=html;if(window.kapisChart)window.kapisChart(body);place(card)},
function(){if(owner!==spark)return;body.textContent='Grafik şu an yüklenemedi; ürün sayfasından bakabilirsin.'})}
[].slice.call(document.querySelectorAll('[data-chart]')).forEach(function(spark){var card=spark.closest('.card')||spark;
spark.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse'||(pop&&owner===spark))return;load(spark.dataset.chart).catch(function(){});
spark.classList.remove('waiting');void spark.offsetWidth;spark.classList.add('waiting');clearTimeout(timer);timer=setTimeout(function(){spark.classList.remove('waiting');open(spark)},WAIT)});
spark.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&owner!==spark){clearTimeout(timer);spark.classList.remove('waiting')}});
card.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&owner===spark)leave=setTimeout(close,250)});
card.addEventListener('pointerenter',function(){if(owner===spark)clearTimeout(leave)});
spark.addEventListener('click',function(e){e.preventDefault();if(owner===spark&&pop)close();else open(spark)});
spark.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(spark)}})});
document.addEventListener('pointerdown',function(e){if(pop&&!pop.contains(e.target)&&!(owner&&owner.contains(e.target)))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
addEventListener('scroll',function(){if(pop&&!pop.classList.contains('sheet'))close()},{passive:true});addEventListener('resize',function(){if(pop&&!pop.classList.contains('sheet'))close()});})();
