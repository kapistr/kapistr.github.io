
(function(){var box=document.getElementById('kc'),C=window.kapisCompare;if(!box||!C||!window.kapisCatalogue)return;
var home=document.getElementById('kc-home'),H=document.getElementById('kc-h'),P=document.getElementById('kc-p'),MAX=C.max,items=[],by={},ids=[],leaf='',data=null,days={},diff=false,picking=false,query='',h0=H.textContent,p0=P.textContent,t0=document.title;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined&&x!==null)e.textContent=x;return e}
function fold(s){return String(s||'').replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase().replace(/[çğıöşü]/g,function(c){return {'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u'}[c]}).replace(/[^a-z0-9]+/g,' ').trim()}
function money(k){return (k/100).toLocaleString('tr-TR',{maximumFractionDigits:0})+' TL'}
function shortName(n,m){n=String(n).replace(/\s+/g,' ');if(n.length<=m)return n;return n.slice(0,m).replace(/\s+\S*$/,'').replace(/[ ,\-\/(]+$/,'')+'…'}
function pic(it,cls){var s=el('span',cls);if(it.i){var im=el('img');im.src=it.i;im.alt='';im.loading='lazy';s.appendChild(im)}return s}
function rec(id){return data&&data.p[id]||[[],[]]}
function facts(id){return rec(id)[0].slice(0,9).filter(function(c){return !/^(Renk|Malzeme|Garanti|Genişlik|Yükseklik|Derinlik|Üretim yeri)$/.test(data.d[c[0]][1])}).slice(0,4).map(function(c){var l=data.d[c[0]][1],t=c[1];return /^(Var|Yok|\d+)$/.test(t)?l+': '+t:t}).join(' · ')}
function save(push){var q=ids.length?'?u='+ids.join('-'):leaf?'?k='+leaf:'';C.put(ids.map(function(i){return {id:i,a:by[i].a,n:by[i].n,i:by[i].i}}));try{history[push?'pushState':'replaceState'](null,'',location.pathname+q)}catch(e){}}
function need(a){if(data&&leaf===a)return Promise.resolve();leaf=a;data=null;return fetch('assets/ozellik/'+a+'.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){data=d}).catch(function(){data={d:[],o:[],p:{},l:''}})}
function add(id){if(ids.indexOf(id)>=0||ids.length>=MAX)return;ids.push(id);picking=false;query='';need(by[id].a).then(function(){save(true);draw();window.scrollTo({top:Math.max(0,box.getBoundingClientRect().top+window.scrollY-12),behavior:'smooth'})})}
function drop(id){ids=ids.filter(function(x){return x!==id});save(true);draw()}
/* rows: {g group, l label, d direction, c [[text, number]|null, ...]} */
function rows(){var out=[],now=ids.map(function(i){return by[i]});
var pr=now.map(function(it){return it.v?[money(it.v)+(it.x?' + kargo':''),it.v/100]:null});out.push({g:'Fiyat',l:'En ucuz mağaza fiyatı',d:'-',c:pr,price:1});
var lo=ids.map(function(i){var d=days[i];return d?[money(d[0]),d[0]/100]:null}),hi=ids.map(function(i){var d=days[i];return d?[money(d[1])]:null});
if(lo.some(Boolean)){out.push({g:'Fiyat',l:'Son 30 günün en düşüğü',d:'=',c:lo});out.push({g:'Fiyat',l:'Son 30 günün en yükseği',d:'=',c:hi})}
out.push({g:'Fiyat',l:'Takip ettiğimiz mağaza',d:'=',c:now.map(function(it){return [String(it.s)]})});
data.d.forEach(function(r,i){var c=ids.map(function(id){var f=rec(id)[0].filter(function(x){return x[0]===i})[0];return f?[f[1],f[2]]:null});if(c.some(Boolean))out.push({g:r[0],l:r[1],d:r[2],c:c})});
data.o.forEach(function(l,i){var c=ids.map(function(id){var f=rec(id)[1].filter(function(x){return x[0]===i})[0];return f?[f[1]]:null}),n=c.filter(Boolean).length;if(n>=Math.min(2,ids.length))out.push({g:data.g?data.g[i]:'Diğer özellikler',l:l,d:'=',c:c})});
var at={},n=0,Z={'Boyut, garanti ve diğer':900,'Diğer özellikler':901};out.forEach(function(r,i){if(!(r.g in at))at[r.g]=Z[r.g]||n++;r.k=i});out.sort(function(a,b){return at[a.g]-at[b.g]||a.k-b.k});
out.forEach(function(r){var k=r.c.filter(Boolean),nums=r.c.filter(function(x){return x&&typeof x[1]==='number'}).map(function(x){return x[1]});
r.same=k.length<2||k.every(function(x){return typeof x[1]==='number'&&typeof k[0][1]==='number'?x[1]===k[0][1]:fold(x[0])===fold(k[0][0])});
r.best=null;if(r.d!=='='&&nums.length>1){var b=r.d==='+'?Math.max.apply(null,nums):Math.min.apply(null,nums);if(nums.some(function(n){return n!==b}))r.best=b}
r.yes=k.every(function(x){return /^(Var|Yok)$/.test(x[0])})});return out}
function summary(rs){if(ids.length<2)return null;var wrap=el('div','kc-sum'),marked=rs.filter(function(r){return r.best!==null}),wins=ids.map(function(_,i){return marked.filter(function(r){return r.c[i]&&r.c[i][1]===r.best})});
if(!marked.length)return null;var top=Math.max.apply(null,wins.map(function(w){return w.length})),one=wins.filter(function(w){return w.length===top}).length===1;wrap.style.setProperty('--n',ids.length);
ids.forEach(function(id,i){var w=wins[i],s=el('div','kc-s'+(one&&w.length===top?' top':''));s.appendChild(el('b','',shortName(by[id].n,60)));
s.appendChild(el('em','',w.length?'Ölçülebilen '+marked.length+' farkın '+w.length+' tanesinde önde':'Ölçülebilen farklarda öne geçmiyor'));
if(w.length){var u=el('ul');w.slice(0,6).forEach(function(r){u.appendChild(el('li','',r.l+(r.yes?'':': '+r.c[i][0])))});if(w.length>6)u.appendChild(el('li','','ve '+(w.length-6)+' özellik daha'));s.appendChild(u)}wrap.appendChild(s)});return wrap}
function head(id){var it=by[id],h=el('th'),b=el('div','kc-hd');h.scope='col';var im=pic(it,'kc-hi');b.appendChild(im);var a=el('a','kc-hn',it.n);a.href=it.h;a.title=it.n;b.appendChild(a);
var p=el('span','kc-hp',it.v?money(it.v):'stokta yok');if(it.v&&it.x)p.appendChild(el('small','',' + kargo'));b.appendChild(p);var g=el('a','kc-go','Mağazaları gör');g.href=it.h;b.appendChild(g);
var x=el('button','kc-hx','×');x.type='button';x.title='Karşılaştırmadan çıkar';x.setAttribute('aria-label',it.n+' ürününü çıkar');x.addEventListener('click',function(){drop(id)});b.appendChild(x);h.appendChild(b);return h}
function board(rs){var t=el('table','kc-t'),cg=el('colgroup'),n=ids.length,more=n<MAX;t.style.setProperty('--n',n);var c0=el('col','l');cg.appendChild(c0);for(var k=0;k<n+(more?1:0);k++)cg.appendChild(el('col'));t.appendChild(cg);
var th=el('thead'),tr=el('tr');tr.appendChild(el('th','kc-c',data.l||by[ids[0]].l));ids.forEach(function(id){tr.appendChild(head(id))});
if(more){var ac=el('th','kc-ac'),ab=el('button','kc-add','+ Ürün ekle');ab.type='button';ab.addEventListener('click',openPick);ac.appendChild(ab);tr.appendChild(ac)}th.appendChild(tr);t.appendChild(th);
var tb=el('tbody'),last=null,shown=0;rs.forEach(function(r){if(diff&&r.same&&!r.price)return;shown++;
if(r.g!==last){last=r.g;var gr=el('tr','kc-g'),gh=el('th','',r.g);gh.colSpan=n+1+(more?1:0);gr.appendChild(gh);tb.appendChild(gr)}
var row=el('tr'),l=el('th','',r.l);l.scope='row';row.appendChild(l);var nums=r.c.filter(function(x){return x&&typeof x[1]==='number'}).map(function(x){return x[1]}),mx=Math.max.apply(null,nums),mn=Math.min.apply(null,nums);
r.c.forEach(function(v){var d=el('td');if(!v)d.appendChild(el('span','kc-no','bilgi yok'));else{d.appendChild(el('span','kc-v',v[0]));if(r.best!==null&&v[1]===r.best)d.className='kc-best';
if(r.best!==null&&!r.yes&&typeof v[1]==='number'&&mx>0){var m=el('div','kc-m'),i=el('i');i.style.width=Math.max(4,Math.round(r.d==='+'?v[1]*100/mx:(v[1]>0?mn*100/v[1]:100)))+'%';m.appendChild(i);d.appendChild(m)}}row.appendChild(d)});
if(more){row.appendChild(el('td','kc-ac'))}tb.appendChild(row)});t.appendChild(tb);return t}
// what we know most about, sold in more than one store, comes first
function known(p){return data.p[p.id]?data.p[p.id][0].length:0}
function near(){var first=ids.length?by[ids[0]]:null,q=fold(query).split(' ').filter(Boolean),l=items.filter(function(it){return it.a===leaf&&it.v&&ids.indexOf(it.id)<0});
if(q.length)l=l.filter(function(it){var f=it._f||(it._f=' '+fold(it.n)+' ');return q.every(function(w){return f.indexOf(w)>=0})});
l.sort(function(a,b){var x=data.p[a.id]?0:1,y=data.p[b.id]?0:1;if(x!==y)return x-y;return first&&first.v?Math.abs(Math.log(a.v/first.v))-Math.abs(Math.log(b.v/first.v)):(b.s>1)-(a.s>1)||known(b)-known(a)||(b.rc||0)-(a.rc||0)||b.s-a.s});return l}
function list(host){host.textContent='';var l=near();if(!l.length){host.appendChild(el('p','note','Bu kategoride aradığın gibi başka ürün yok.'));return}
l.slice(0,query?40:18).forEach(function(it){var b=el('button','kc-r');b.type='button';b.appendChild(pic(it,'kc-ph'));var t=el('span','kc-rt');t.appendChild(el('b','',shortName(it.n,90)));var f=facts(it.id);if(f)t.appendChild(el('small','',f));t.appendChild(el('strong','',money(it.v)));b.appendChild(t);b.addEventListener('click',function(){add(it.id)});host.appendChild(b)})}
function openPick(){picking=true;draw();var i=box.querySelector('.kc-pick input');if(i){i.scrollIntoView({block:'center',behavior:'smooth'});i.focus({preventScroll:true})}}
function picker(title){var p=el('section','kc-pick');p.appendChild(el('h2','',title));var i=el('input');i.type='search';i.placeholder='Ürün adı ya da marka yaz';i.setAttribute('aria-label','Kategoride ürün ara');i.value=query;var h=el('div','kc-l');
i.addEventListener('input',function(){query=i.value;list(h)});p.appendChild(i);p.appendChild(h);list(h);return p}
function chip(text,fn,on){var b=el('button','chip'+(on?' on':''),text);b.type='button';b.addEventListener('click',function(){fn(b)});return b}
function draw(){box.textContent='';home.hidden=!!(ids.length||leaf);
if(!ids.length){if(!leaf){H.textContent=h0;H.className='';P.textContent=p0;P.hidden=false;document.title=t0;return}var nm=(items.filter(function(x){return x.a===leaf})[0]||{}).l||'Ürün';H.textContent=nm+' karşılaştırma';H.className='';P.textContent='İlk ürünü seç; sonra yanına aynı kategoriden bir, iki ya da üç ürün daha ekleyeceksin.';
var bk=el('div','kc-bar');bk.appendChild(chip('← Bütün kategoriler',function(){leaf='';data=null;save(true);draw()}));box.appendChild(bk);box.appendChild(picker(nm+' seç'));return}
var rs=rows();H.textContent=ids.map(function(i){return shortName(by[i].n,ids.length>2?26:36)}).join(' ile ');H.className='kc-two';P.hidden=ids.length>1;P.textContent=ids.length>1?'':'Bir ürün daha ekle, farkları yan yana görelim.';document.title=H.textContent+' karşılaştırması';
var bar=el('div','kc-bar');if(ids.length<MAX)bar.appendChild(chip('+ Ürün ekle',openPick));
if(ids.length>1){bar.appendChild(chip('Yalnız farkları göster',function(){diff=!diff;draw()},diff));bar.appendChild(chip('Bağlantıyı kopyala',function(b){var u=location.href.split('#')[0];function ok(){b.textContent='Kopyalandı ✓';setTimeout(function(){b.textContent='Bağlantıyı kopyala'},2000)}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,function(){window.prompt('Bağlantı:',u)});else window.prompt('Bağlantı:',u)}))}
bar.appendChild(chip('Baştan başla',function(){ids=[];leaf='';data=null;diff=false;picking=false;save(true);draw()}));box.appendChild(bar);
if(picking||ids.length<2)box.appendChild(picker(ids.length<2?'Neyle karşılaştıralım?':'Hangi ürünü ekleyelim?'));
var s=summary(rs);if(s)box.appendChild(s);box.appendChild(board(rs));
box.appendChild(el('p','note','Özellikler mağaza sayfalarından, üreticinin kendi bilgilerinden (Open Icecat dâhil) ve ürün adından alınır; yanlış ya da eksik yazılmış olabilir. Satın almadan önce mağaza sayfasını kontrol et. Fiyatlar son okumalarımızdır.'))}
function start(){var q=new URLSearchParams(location.search),u=(q.get('u')||'').split('-').map(Number).filter(function(x){return by[x]}),k=q.get('k')||'';ids=[];leaf='';data=null;diff=false;picking=false;query='';
if(!u.length&&!k&&!location.search)u=(C.get()||[]).map(function(x){return x.id}).filter(function(x){return by[x]});
u=u.filter(function(x,i){return u.indexOf(x)===i&&by[x].a===by[u[0]].a}).slice(0,MAX);
var a=u.length?by[u[0]].a:/^[a-z0-9-]+$/.test(k)&&items.some(function(x){return x.a===k})?k:'';
if(!a){draw();return}need(a).then(function(){ids=u;if(ids.length)save(false);draw()})}
[].slice.call(document.querySelectorAll('[data-kc-cat]')).forEach(function(c){c.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();ids=[];need(c.dataset.kcCat).then(function(){save(true);draw();window.scrollTo(0,0)})})});
box.appendChild(el('p','note','Yükleniyor…'));
Promise.all([window.kapisCatalogue(),fetch('assets/fiyat30.json').then(function(r){return r.ok?r.json():{}}).catch(function(){return {}})]).then(function(r){items=r[0];days=r[1]||{};items.forEach(function(it){by[it.id]=it});start();window.addEventListener('popstate',start)})
.catch(function(){box.textContent='';box.appendChild(el('p','note','Ürün listesi yüklenemedi; bağlantını kontrol edip sayfayı yenile.'))})})();
