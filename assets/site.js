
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
i:r[3]?'img/'+r[3]:'',v:r[4],p:r[4]?money(r[4])+(r[5]?' + kargo':''):'stokta yok',s:r[6],h:'urun/'+r[7]+'.html',id:+String(r[7]).split('-').pop(),x:r[5],c:r[8]||0}})}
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
/* 0.58.0: the assistant's "Tümünü gör" keeps its price limit (min/max in TL), cheapest first */
var mn=Math.max(0,parseInt(params.get('min')||'0',10)||0),mx=Math.max(0,parseInt(params.get('max')||'0',10)||0);
function tlx(n){return n.toLocaleString('tr-TR')+' TL'}
var rng=mn&&mx?' · '+tlx(mn)+'–'+tlx(mx)+' arası':mn?' · '+tlx(mn)+' ve üstü':mx?' · '+tlx(mx)+' ve altı':'';
if(!q){head.textContent='Aramak istediğin ürünü yukarıya yaz.'}
else load(src).then(function(items){var hits=search(items,q);var groups={},order=[];
if(mn||mx){hits=hits.filter(function(it){return it.v>0&&(!mn||it.v>=mn*100)&&(!mx||it.v<=mx*100)}).sort(function(a,b){return a.v-b.v});
var off=el('a','chip','× Fiyat sınırını kaldır');off.href='arama.html?q='+encodeURIComponent(q)+(only?'&alt='+only:'');box.appendChild(off)}
hits.forEach(function(it){var k=it.a;if(!groups[k]){groups[k]={m:it.m,l:it.l,k:it.k,a:it.a,items:[]};order.push(k)}groups[k].items.push(it)});
order.sort(function(x,y){return groups[y].items.length-groups[x].items.length});
function link(alt){return 'arama.html?q='+encodeURIComponent(q)+(alt?'&alt='+alt:'')+(mn?'&min='+mn:'')+(mx?'&max='+mx:'')}
if(!hits.length){head.textContent='"'+q+'"'+rng+' için ürün bulunamadı.';return}
if(only&&groups[only]){var g=groups[only];head.textContent='"'+q+'" · '+g.m+' › '+g.l+rng+' ('+g.items.length+')';
var back=el('a','chip','← Tüm sonuçlar');back.href=link('');box.appendChild(back);var grid=el('div','grid');g.items.slice(0,120).forEach(function(it){grid.appendChild(card(it,''))});box.appendChild(grid);return}
head.textContent='"'+q+'"'+rng+' için '+hits.length+' ürün, '+order.length+' kategoride';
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
/* 0.53.0 Kapış asistanı (yapılacaklar 7, ikinci sürüm): a chat box on every page that answers from our own catalogue
   (katalog.json) and our own site facts (asistan.json), in the visitor's browser. It understands free sentences: words
   that match no product are ignored ("arıyorum", "peki"), Turkish endings are tried ("işlemciler" = işlemci), a follow-up
   keeps the last product ("peki 18 bin üstü var mı?"), and questions about the site (takip listesi, alarm, Telegram,
   Instagram, WhatsApp, kargo, üyelik, mağazalar…) get a short answer with a link. Nothing the visitor types leaves the
   browser: no server, no AI service, no log. 0.55.0: the Telegram bot uses the same rules in Python (app/bot_assistant.py);
   change both together. */
(function(){
var form=document.querySelector('form.search');if(!form||document.querySelector('.kbot'))return;var root=form.dataset.root||'';
var FILLER={hediye:1,hediyelik:1,annem:1,babam:1,esim:1,kardesim:1,cocugum:1,ogrenci:1,ogrenciyim:1,toplayacagim:1,toplamak:1,alacagim:1,olsun:1,tl:1,lira:1,en:1,kac:1,para:1,fiyat:1,fiyati:1,fiyatlari:1,fiyatlar:1,nerede:1,bul:1,bulur:1,oner:1,onerir:1,onerin:1,oneri:1,
istiyorum:1,istiyom:1,ariyorum:1,ariyom:1,aramak:1,bakiyorum:1,lazim:1,almak:1,alacagim:1,bana:1,bir:1,icin:1,ile:1,ve:1,veya:1,mi:1,mu:1,
misin:1,musun:1,ne:1,kadar:1,var:1,yok:1,alti:1,altinda:1,ustu:1,uzeri:1,uzerinde:1,uzerindeki:1,arasi:1,arasinda:1,den:1,dan:1,olan:1,
urun:1,urunler:1,urunleri:1,goster:1,listele:1,hangi:1,iyi:1,uygun:1,bin:1,max:1,maks:1,peki:1,ya:1,de:1,da:1,daha:1,acaba:1,lutfen:1,
merhaba:1,selam:1,simdi:1,su:1,bu:1,o:1,tane:1,adet:1,model:1,modeli:1,tavsiye:1,mevcut:1,olur:1,olabilir:1,ucuz:1,ucuzu:1,pahali:1,
pahalisi:1,uygunu:1,ucuzlu:1,indirim:1,indirimli:1,indirimde:1,dusen:1,dusenler:1,dusmus:1,ucuzlayan:1,bugun:1,neler:1,nedir:1,sey:1,
performans:1,performansli:1,performansa:1,fp:1,olarak:1,dusunursek:1,hangisi:1,uyumlu:1,uyum:1,elimdeki:1,elimde:1,bendeki:1,bende:1,kullandigim:1,evdeki:1,sahip:1,oldugum:1};
/* 0.58.0: "elimdeki 5080'e uygun işlemci" names a product the visitor owns; it is not searched and we say we cannot compare fit or performance */
var OWNC={elimdeki:1,elimde:1,bendeki:1,bende:1,kullandigim:1,evdeki:1,sahip:1},OWNSTOP={var:1,icin:1,ile:1,uygun:1,uyumlu:1,en:1,hangi:1,hangisi:1,ne:1,ama:1,ve:1,olur:1,model:1,oldugum:1,mi:1,ki:1,e:1,a:1,ye:1,ya:1};
var ACCQ=/(^|\s)(kilif\w*|kapak\w*|sarj\w*|kablo\w*|adaptor\w*|koruyucu\w*|stand\w*|tutucu\w*|canta\w*|aksesuar\w*|kordon\w*|kayis\w*|film\w*|pil\w*|batarya\w*|toner\w*|kartus\w*|filtre\w*)(\s|$)/;
var NOTE_FIT='Elindeki ürünle uyumu ya da performansı kıyaslayamıyorum; performans ölçümü tutmuyoruz. Liste elindeki ürünü hesaba katmıyor; uyum için ürün sayfasındaki özelliklere (soket, bağlantı, güç) bak.';
function owned(tk){var own={},fit=false,i,j,n;
 for(i=0;i<tk.length;i++){var w=tk[i];
  if(OWNC[w]){fit=true;j=i+1;if(tk[j]==='oldugum')j++;for(n=0;j<tk.length&&n<4&&!OWNSTOP[tk[j]];j++,n++)own[tk[j]]=1}
  var uy=/^(uyumlu\w*|eslesir|eslesen|yakisir|yakisan)$/.test(w);
  if((uy||w==='uygun')&&i>0){var k=i-1,head='';
   if(/^(e|a|ye|ya|ile)$/.test(tk[k])&&k>0)head=tk[--k];
   else if(tk[k].replace(/(na|ne|ya|ye|a|e)$/,'')!==tk[k]||uy)head=tk[k];
   if(head&&!OWNSTOP[head]&&!FILLER[head]){var part=[head];for(j=k-1;j>=0&&part.length<3;j--){if(OWNSTOP[tk[j]]||FILLER[tk[j]]||OWNC[tk[j]])break;part.push(tk[j])}
    /* "uygun" alone is everyday Turkish ("oyuna uygun laptop"): only a model number makes it about an owned product */
    if(uy||part.some(function(x){return /\d/.test(x)})){fit=true;part.forEach(function(x){own[x]=1})}}}}
 var rest=tk.filter(function(w){return !own[w]}).join(' ');
 if(ACCQ.test(' '+rest+' '))return {own:{},fit:false};   /* "iphone 15 uyumlu kılıf" is a product search */
 return {own:own,fit:fit}}
var SUFFIX=['larinin','lerinin','lardan','lerden','larda','lerde','lara','lere','nda','nde','larinda','lerinde','larini','lerini','larin','lerin','lari','leri','lar','ler','sini','sunu','nin','nun','ini','unu','in','un','ni','nu','den','dan','ten','tan','de','da','te','ta','yi','yu','si','su','i','u','e','a'];
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function link(text,href){var a=el('a','',text);a.href=/^https?:/.test(href)?href:root+href;if(/^https?:/.test(href)){a.target='_blank';a.rel='noopener'}return a}
function tl(k){return Math.round(k/100).toLocaleString('tr-TR')+' TL'}
function num(s){return parseFloat(String(s).replace(/\./g,'').replace(',','.'))}
var info={stores:[],bot:'',mains:[]};var infoLoad=null;
function loadInfo(){if(!infoLoad)infoLoad=fetch(root+'assets/asistan.json').then(function(r){return r.json()}).then(function(d){info=d;return d}).catch(function(){return info});return infoLoad}

/* ---- the catalogue's own words: a query word counts only if some product word starts with it ---- */
var vocab=null;
var vocabItems=[];
function buildVocab(items){vocabItems=items;var seen={};items.forEach(function(it){if(!it._w)it._w=words(it.n+' '+it.b+' '+it.l+' '+it.m);var j=fold(it.n).replace(/(\d)\.(\d{3})\b/g,'$1$2').match(/\d+\s*(tb|gb|mb|hz|w|mah|inc|inch|mm|cm|lt|l|kg|ml)\b/g);if(j)j.forEach(function(x){it._w.push(x.replace(/\s+/g,''))});if(/\bm\.?2\b/.test(fold(it.n)))it._w.push('m2');it._w.forEach(function(w){seen[w]=1})});vocab=Object.keys(seen).sort()}
function known(w){if(w.length<2)return false;var lo=0,hi=vocab.length;while(lo<hi){var mid=(lo+hi)>>1;if(vocab[mid]<w)lo=mid+1;else hi=mid}return lo<vocab.length&&vocab[lo].indexOf(w)===0}
function stem(w){var c=[w];SUFFIX.forEach(function(s){if(w.length>s.length+2&&w.slice(-s.length)===s)c.push(w.slice(0,-s.length))});for(var i=0;i<c.length;i++)if(catVocab.indexOf(c[i])>=0)return c[i];for(i=0;i<c.length;i++)if(known(c[i]))return c[i];return ''}

/* ---- site questions ---- */
var FAQ=[
 {k:['takip listesi','takip liste','takip listem','listeme','favori','kaydet','takibe','takip et','izlemek'],a:function(){return ['Bir ürünü takibe almak için ürün sayfasındaki ☆ Takip listeme ekle düğmesine bas. Üyelik gerekmez; liste yalnızca bu cihazdaki tarayıcında durur ve bize gönderilmez.',['★ Takip listem','takip-listem.html']]}},
 {k:['alarm','haber ver','bildirim','dusunce','duserse','hatirlat','uyari'],a:function(){return info.bot?['Ürün sayfasındaki 🔔 Fiyatı düşünce Telegram’dan haber ver düğmesine bas. Telegram botumuz açılır, hedef fiyatı tek dokunuşla seçersin; fiyat o hedefe inince sana bir kez mesaj gelir. Üyelik gerekmez.',['Telegram botunu aç','https://t.me/'+info.bot]]:['Doğrulanmış fırsatları anında almak için Telegram kanalımıza katılabilirsin; tek tek ürün alarmı şu an kapalı.',['Telegram kanalı','https://t.me/kapistr']]}},
 {k:['telegram','kanal'],a:function(){return ['Telegram kanalımız @kapistr: doğruladığımız fırsatlar paylaşımdan hemen önce stok, kargo ve satıcı kontrolüyle anında orada. Katılmak ücretsiz.',['t.me/kapistr','https://t.me/kapistr']]}},
 {k:['instagram','insta'],a:function(){return ['Instagram’da da @kapistr hesabındayız; doğrulanmış fırsatların bir kısmı orada da paylaşılır.',['instagram.com/kapistr','https://www.instagram.com/kapistr/']]}},
 {k:['whatsapp','watsap','vatsap','wp'],a:function(){return ['WhatsApp kanalımız var: Kapış | İndirim ve Fırsatlar. Takip et dersen doğrulanmış fırsatlar WhatsApp’ın Güncellemeler sekmesine gelir; numaran kimseye görünmez. Bir ürünü arkadaşına göndermek için ürün sayfasındaki Paylaş › WhatsApp düğmesi de var.',['WhatsApp kanalı','https://whatsapp.com/channel/0029VbDfZeT3QxRvjDtQct0E']]}},
 {k:['gercek mi','indirimler gercek','indirim gercek','sahte mi','dogru mu','nasil dogrul','dogruluyor','dogrulama','dogrulanmis','guvenilir','guven','sahte','gercek indirim','gercekten indirim'],a:function(){return ['İndirimi mağazanın yazdığı “eski fiyata” göre değil, aynı satıcıda son 10 günde gördüğümüz en düşük fiyata göre hesaplarız. Paylaşmadan hemen önce stok, kargo dâhil toplam, satıcı ve model kontrol edilir; başka mağaza daha ucuzsa paylaşmayız.',['Nasıl doğruluyoruz?','nasil-dogruluyoruz.html']]}},
 {k:['grafik','fiyat gecmis','gecmis fiyat','gecmisi'],a:function(){return ['Her ürün sayfasında kendi okumalarımızla çizilmiş fiyat grafiği var: her günün en düşük fiyatı, mağaza mağaza çizgiler, dönemin en yüksek ve en düşük fiyatı. Fareyle ya da parmakla gezinince o günün fiyatı görünür.']}},
 {k:['kargo','kargo dahil','kargo ucret','kargo haric','kargo bedava'],a:function(){return ['Gösterdiğimiz fiyatlar kargo dâhil toplamdır. Mağaza kargo ücretini göstermiyorsa fiyatın yanında “+ kargo” yazar.']}},
 {k:['satin al','siparis','siparisim','kargom nerede','kargo takip','iade','odeme','sepet','kargom','garanti','fatura'],a:function(){return ['Biz satıcı değiliz: satın alma, ödeme, kargo, iade ve garanti ürünü satan mağazanın kendi sitesinde yapılır. Ürün sayfasındaki mağaza bağlantısı seni doğrudan o sayfaya götürür.']}},
 {k:['uyelik','uye ol','kayit ol','giris yap','sifre','cerez','gizlilik','kisisel veri','verilerim'],a:function(){return ['Kapış’ta üyelik, giriş ya da çerez yok. Arama, filtreler ve bu asistan yalnızca senin tarayıcında çalışır; yazdıkların bir yere gönderilmez.',['Gizlilik','gizlilik.html']]}},
 {k:['ucretsiz','ucret','parali','abonelik'],a:function(){return ['Kapış tamamen ücretsiz: site, Telegram kanalı ve fiyat alarmı için hiçbir ücret ya da üyelik yok.']}},
 {k:['hangi magaza','magazalar','magazalari','hangi site','siteler'],a:function(){return [info.stores.length?'Şu an fiyatlarını okuduğumuz mağazalar: '+info.stores.join(', ')+'. Liste zamanla genişliyor.':'Türkiye’deki büyük teknoloji ve pazaryeri mağazalarının fiyatlarını okuyoruz; liste zamanla genişliyor.']}},
 {k:['guncel','ne siklik','ne zaman guncel','yenilen','son okuma'],a:function(){return ['Fiyatları gün boyunca okuruz; ürün sayfasında her mağazanın son okuma saati yazar. Son 60 dakikada okunan fiyat “güncel” sayılır. Satın almadan önce mağaza sayfasındaki fiyata bakmanı öneririz.']}},
 {k:['iletisim','ulas','hata','yanlis','sikayet','oneri','geri bildirim'],a:function(){return ['Bir hata görürsen ya da önerin varsa Telegram kanalımız üzerinden yazabilirsin; kontrol edip düzeltiriz.',['Telegram kanalı','https://t.me/kapistr']]}},
 {k:['is birligi','isbirligi','reklam','ortaklik','sponsor','magaza sahibi'],a:function(){return ['Mağazalar ve iş ortakları için bilgiler ayrı bir sayfada.',['Mağazalar ve iş ortakları için','is-ortakligi.html']]}},
 {k:['kimsiniz','kapis nedir','kapis ne','hakkinda','ne ise yarar','bu site'],a:function(){return ['Kapış, gerçek indirimleri bulmak için kurulmuş bağımsız bir fiyat takip projesi. Mağaza fiyatlarını sürekli okur, kendi fiyat geçmişimizle doğruladığımız fırsatları paylaşırız.',['Hakkımızda','hakkimizda.html']]}},
 {k:['kategori'],a:function(){return [info.mains&&info.mains.length?'Kategoriler: '+info.mains.join(', ')+'. Üstteki ☰ Kategoriler menüsünden hepsine ulaşabilirsin.':'Üstteki ☰ Kategoriler menüsünden bütün kategorilere ulaşabilirsin.']}},
 {k:['firsatlar','dogrulanmis firsat','paylasilan'],a:function(){return ['Telegram ve Instagram’da paylaştığımız, paylaşımdan hemen önce kontrol edilmiş fırsatların hepsi Fırsatlar sayfasında.',['Doğrulanmış fırsatlar','firsatlar.html']]}},
 {k:['yardim','neler yapabilir','ne yapabilir','nasil kullan','ne sorabilir'],a:function(){return ['Ürün, marka ya da kategori sorabilirsin (“en ucuz SSD”, “20 bin üstü işlemci”, “bugün düşen kulaklıklar”). Takip listesi, fiyat alarmı, Telegram, kargo ya da doğrulama yöntemimizi de sorabilirsin.']}},
 {k:['merhaba','selam','iyi gunler','gunaydin','iyi aksamlar','nasilsin','hey'],a:function(){return ['Merhaba! Ne arıyorsun? Bir ürün, marka ya da kategori yazabilirsin; istersen fiyat da söyle (“20 bin civarı işlemci”). Site hakkında da soru sorabilirsin.']}},
 {k:['kac urun','kac tane urun','kac magaza','urun sayisi'],a:function(){return ['Şu an '+(info.products||'binlerce').toLocaleString('tr-TR')+' ürünün fiyatını '+(info.stores.length||'birçok')+' mağazadan takip ediyoruz.']}},
 {k:['tesekkur','sagol','sag ol','eyvallah','tamamdir'],a:function(){return ['Rica ederim! Başka bir şey ararsan buradayım.']}}
];
function faq(t){var best=null,score=0;FAQ.forEach(function(f){var s=0;f.k.forEach(function(k){if((' '+t+' ').indexOf(' '+k)>=0)s+=k.length});if(s>score){score=s;best=f}});return best}

/* ---- understanding ---- */
var last=null,catVocab=null;
/* everyday names for what the catalogue calls otherwise (used only when the word itself is unknown) */
var SYNW={cpu:'islemci',gpu:'ekran karti',laptop:'dizustu',leptop:'dizustu',notebook:'dizustu',tv:'televizyon',ram:'bellek ram',fare:'mouse',
ps5:'playstation 5',ps4:'playstation 4',cep:'telefon',ceptelefonu:'telefon',airfryer:'fritoz',hdd:'hard disk',pc:'masaustu',bilgisayar:'bilgisayar',
kulaklik:'kulaklik',hoparlor:'hoparlor',supurge:'supurge',powerbank:'powerbank',sarj:'sarj',tablet:'tablet',saat:'saat',monitor:'monitor'};
var CUE=/(^|\s)(peki|ya|baska|bir de|daha|olanlar|olani|olan|olanlari|onlar|bunlar|onlardan|bunlardan|aynisi|onun|bunun|asagisi|asagi|yukarisi|yukari|ondan|bundan)(\s|$)/;
function catWord(w){return catVocab.some(function(x){return x.indexOf(w)===0})}
function parse(text){var t=' '+fold(text)+' ',lo=0,hi=0,near=0,m;
t=t.replace(/(\d+(?:[.,]\d+)?)\s*-\s*(\d+(?:[.,]\d+)?)\s*bin\b/g,function(_,a,b){return Math.round(num(a)*1000)+'-'+Math.round(num(b)*1000)+' tl'});
t=t.replace(/(\d+)\s*-\s*(\d+)\s*k\b/g,function(_,a,b){return (+a*1000)+'-'+(+b*1000)+' tl'}).replace(/(\d{2,})\s*k\b/g,function(_,n){return (+n*1000)+' tl'});
t=t.replace(/(\d+(?:[.,]\d+)?)\s*bin\b/g,function(_,n){return Math.round(num(n)*1000)+' tl'});
var N='(\\d[\\d.,]*)\\s*(?:tl|lira|try)?\\s*';
function cut(re){var x=t.match(re);if(x)t=t.replace(x[0],' ');return x}
if((m=cut(new RegExp('butce\\w*\\s*(?:\\w+\\s+)?'+N)))||(m=cut(new RegExp(N+'(?:\\w+\\s+)?butce\\w*'))))hi=num(m[1]);
else if((m=cut(new RegExp(N+'(?:-|ile|ila|ve)\\s*'+N+'(?:aras\\w*)?')))&&num(m[2])>num(m[1])){lo=num(m[1]);hi=num(m[2])}
else if((m=cut(new RegExp(N+'(?:civar|yaklasik|band|dolay|cevre|seviye|gibi)\\w*')))||(m=cut(new RegExp('(?:yaklasik|ortalama|civari)\\s*'+N))))near=num(m[1]);
else{if((m=cut(new RegExp(N+'(?:alt|asag|dusuk|(?:[dt][ae]n\\s+)?(?:ucuz|az)|[ey]?[ae]?\\s*kadar|max)\\w*'))))hi=num(m[1]);
if((m=cut(new RegExp(N+'(?:ust|uzer|yukari|yuksek|(?:[dt][ae]n\\s+)?(?:fazla|pahali|cok)|min)\\w*'))))lo=num(m[1]);
if(!lo&&!hi&&(m=cut(/(\d[\d.,]*)\s*(?:tl|lira|try)\b/)))near=num(m[1])}
var drop=/(dusen|dusmus|dustu|indirim|ucuzlayan|ucuzlamis)/.test(t);
var cheaper=/daha\s+(ucuz|uygun|hesapli)/.test(t),pricier=/daha\s+(pahali|iyi|ust)/.test(t);
var order=/(en\s+pahali|daha\s+pahali|pahalisi)/.test(t)?-1:(/(en\s+(ucuz|uygun|hesapli)|daha\s+(ucuz|uygun)|uygun\s+fiyat|\bucuz\b|\bucuzu\b|ekonomik|hesapli|butce\s+dostu)/.test(t)?1:0);
/* the visitor's own spelling, to answer in Turkish ("işlemci", not "islemci") */
var orig={};String(text).split(/[\s,.;:!?()"'’]+/).forEach(function(o){var f=fold(o).replace(/[^a-z0-9]/g,'');if(f&&!orig[f])orig[f]=o.toLocaleLowerCase('tr')});
var q=[],shown=[],ignored=[];
t=t.replace(/(\d+)\s*(tb|gb|mb|hz|w|mah|inc|inch|mm|cm|lt|kg|ml)\b/g,'$1$2').replace(/\bm\s?[.]?\s?2\b/g,'m2');
var fit=owned(t.split(/[^a-z0-9]+/).filter(Boolean)),perf=/(^|\s)(performans\w*|fp)(\s|$)/.test(t);
t.split(/[^a-z0-9]+/).filter(Boolean).forEach(function(w){if(fit.own[w]||FILLER[w]||/^(tl|lira|try)$/.test(w))return;
 if(/^\d+$/.test(w)&&w.length<2)return;
 var s=SYNW[w]&&SYNW[w]!==w?SYNW[w]:stem(w);if(s&&FILLER[s])return
 if(s){q.push(s);shown.push(orig[w]||w)}else ignored.push(orig[w]||w)});
if(fit.fit&&!/(^|\s)(en\s+ucuz|ucuz\w*)(\s|$)/.test(t))order=0;   /* "en uygun model" means the best match here, not the cheapest */
return {t:t,q:q.join(' '),shown:shown.join(' '),lo:lo*100,hi:hi*100,near:near*100,drop:drop,order:order,cheaper:cheaper,pricier:pricier,cue:CUE.test(t),ignored:ignored,fit:fit.fit,perf:perf}}

/* ---- conversation ---- */
var btn=el('button','kbot');btn.type='button';btn.setAttribute('aria-label','Kapış asistanını aç');btn.innerHTML='<span class="kbot-ico" aria-hidden="true"></span><span>Asistan</span>';
var panel=el('section','kbot-panel');panel.hidden=true;panel.setAttribute('aria-label','Kapış asistanı');panel.setAttribute('role','dialog');
var head=el('div','kbot-head');var brand=el('div','kbot-brand');brand.appendChild(el('span','kbot-logo','K'));var hb=el('div');hb.appendChild(el('b','','Kapış asistanı'));hb.appendChild(el('small','','Ürün, fiyat ve site hakkında sor'));brand.appendChild(hb);head.appendChild(brand);
var close=el('button','kbot-x','×');close.type='button';close.setAttribute('aria-label','Kapat');head.appendChild(close);
var log=el('div','kbot-log');log.setAttribute('aria-live','polite');var chips=el('div','kbot-chips');
var f=el('form','kbot-form');var inp=el('input');inp.type='text';inp.placeholder='Bir şey sor…';inp.setAttribute('aria-label','Asistana yaz');inp.autocomplete='off';inp.maxLength=200;
var send=el('button','kbot-send');send.type='submit';send.setAttribute('aria-label','Gönder');send.innerHTML='<span aria-hidden="true">➤</span>';f.appendChild(inp);f.appendChild(send);
panel.appendChild(head);panel.appendChild(log);panel.appendChild(chips);panel.appendChild(f);document.body.appendChild(btn);document.body.appendChild(panel);
function bubble(who){var row=el('div','kbot-row '+who);if(who==='bot')row.appendChild(el('span','kbot-av','K'));var b=el('div','kbot-msg');row.appendChild(b);log.appendChild(row);log.scrollTop=log.scrollHeight;return b}
function text(b,s){b.appendChild(el('p','',s))}
function product(it){var a=el('a','kbot-card');a.href=root+it.h;var pic=el('span','kbot-pic');if(it.i){var im=el('img');im.src=root+it.i;im.alt='';im.loading='lazy';pic.appendChild(im)}else pic.appendChild(el('b','',(it.b||'?').slice(0,2)));
a.appendChild(pic);var body=el('span','kbot-cb');body.appendChild(el('span','kbot-name',it.n));var meta=el('span','kbot-meta');meta.appendChild(el('b','',it.p));
if(it.c<0)meta.appendChild(el('span','kbot-drop','▼ %'+Math.abs(it.c)+' bugün'));meta.appendChild(el('span','',it.s+' mağaza'));body.appendChild(meta);a.appendChild(body);return a}
function products(b,list,more){var box=el('div','kbot-cards');list.forEach(function(it){box.appendChild(product(it))});b.appendChild(box);if(more){var a=link(more[0],more[1]);a.className='kbot-all';b.appendChild(a)}}
function limitText(p){return p.near?'yaklaşık '+tl(p.near):(p.lo&&p.hi)?tl(p.lo)+'–'+tl(p.hi)+' arası':(p.hi?tl(p.hi)+' ve altı':(p.lo?tl(p.lo)+' ve üstü':''))}
function priced(list,p){var lo=p.lo,hi=p.hi;if(p.near){lo=Math.round(p.near*0.85);hi=Math.round(p.near*1.15)}
if(lo)list=list.filter(function(it){return it.v>=lo});if(hi)list=list.filter(function(it){return it.v<=hi});return list}
function answer(raw){var me=bubble('me');me.textContent=raw;var b=bubble('bot');b.classList.add('typing');b.appendChild(el('span','kbot-dots'));
Promise.all([window.kapisCatalogue(),loadInfo()]).then(function(r){var items=r[0];if(!vocab)buildVocab(items);
if(!catVocab){var cw={};items.forEach(function(it){words(it.l).forEach(function(w){cw[w]=1})});catVocab=Object.keys(cw)}
setTimeout(function(){b.classList.remove('typing');b.textContent='';reply(b,raw,items);log.scrollTop=Math.max(0,b.parentNode.offsetTop-12)},250)}).catch(function(){b.classList.remove('typing');b.textContent='Ürün listesi yüklenemedi; üstteki arama kutusunu kullanabilirsin.'})}
function more(b,label,href){var a=link(label,href);a.className='kbot-all';b.appendChild(a)}
var leaves=null;
function initLeaves(){if(!leaves){var seen={};leaves=[];vocabItems.forEach(function(it){if(!seen[it.l]){seen[it.l]=1;leaves.push({l:it.l,w:words(it.l)})}})}}
function fullLeaf(qw){initLeaves();var has=function(w){return qw.some(function(q){return w.indexOf(q)===0||q.indexOf(w)===0})};var best=null;leaves.forEach(function(x){if(x.w.every(has)&&(!best||x.w.length>best.w.length))best=x});return best}
function bestLeaf(qw){initLeaves();
 var has=function(w){return qw.some(function(q){return w.indexOf(q)===0||q.indexOf(w)===0})};
 var best=fullLeaf(qw);if(best)return best;
 /* "telefon kılıfı" asks for an accessory, "telefon" for the phone itself: the leaf whose last word is asked wins */
 if(/\b(kilif|kapak|sarj|kablo|adaptor|koruyucu|stand|tutucu|canta|aksesuar)/.test(qw.join(' '))){leaves.forEach(function(x){if(!best&&/aksesuar|kablo|adaptor/.test(x.w.join(' '))&&x.w.some(has))best=x});if(best)return best}
 var count={};vocabItems.forEach(function(it){count[it.l]=(count[it.l]||0)+1});
 leaves.forEach(function(x){if(has(x.w[x.w.length-1])&&(!best||count[x.l]>count[best.l]))best=x});return best}
function findIn(list,q){var qw=words(q);var leaf=bestLeaf(qw);
 if(leaf){var other=qw.filter(function(w){return !leaf.w.some(function(x){return x.indexOf(w)===0||w.indexOf(x)===0})&&!catWord(w)});qw=leaf.w.concat(other);q=qw.join(' ')}
 var hits=search(list,q);
 if(!hits.length&&qw.length>1){var keep=qw.filter(catWord),loose=qw.filter(function(w){return !catWord(w)});for(var i=0;i<loose.length&&!hits.length;i++){var trial=keep.concat(loose.filter(function(_,j){return j!==i}));if(trial.length){hits=search(list,trial.join(' '));if(hits.length)qw=trial}}if(!hits.length&&keep.length){hits=search(list,keep.join(' '));qw=keep}}
 var inCat=hits.filter(function(it){var lw=words(it.l);return qw.some(function(w){return lw.some(function(x){return x.indexOf(w)===0})})});
 /* a category word in the question ("ssd", "işlemci") keeps the answer inside that category */
 var catOnly=inCat.filter(function(it){var lw=words(it.l);return qw.filter(catWord).every(function(w){return lw.some(function(x){return x.indexOf(w)===0})})});
 /* accessories some stores file under the main category (a charger under phones, a sleeve under laptops) are left out
    unless the question asks for one or the category itself is an accessory category */
 var ACC=/\b(sarj aleti|sarj cihazi|sarj adaptoru|sarj istasyonu|sarj kablosu|sarj standi|adaptor|adaptoru|kilif|kilifi|kapak|kapagi|kablo|kablosu|pil|pili|powerbank|ekran koruyucu|koruyucu|temperli|stand|standi|tutucu|tutucusu|canta|cantasi|sleeve|sogutucu|sogutucusu|pad|padi|magsafe|monitoru|kalemi|aparati|yedek|filtre|filtresi|toz torbasi)\b/;
 if(catOnly.length&&!ACC.test(qw.join(' '))){var plain=catOnly.filter(function(it){return !ACC.test(fold(it.n))});if(plain.length>=3&&plain.length>=catOnly.length*0.5)catOnly=plain}   /* where most items carry such words they are the category itself */
 if(catOnly.length&&qw.some(catWord)){var ps=catOnly.map(function(it){return it.v}).filter(Boolean).sort(function(x,y){return x-y}),med=ps[ps.length>>1]||0;var main=catOnly.filter(function(it){return !med||it.v>=med*0.15});return {list:main.length>=3?main:catOnly,label:catOnly[0].l,all:catOnly}}return {list:hits,label:''}}
function reply(b,raw,items){var p=parse(raw);var money=!!(p.lo||p.hi||p.near);var asks=money||p.drop||p.order||p.cheaper||p.pricier;var topic=money?null:faq(p.t);
if(topic){var tw=[];topic.k.forEach(function(k){tw=tw.concat(k.split(' '))});
 var rest=p.q.split(' ').filter(function(w){return w&&!tw.some(function(k){return k.indexOf(w)===0||w.indexOf(k)===0})});
 if(!rest.some(catWord)&&rest.length<=1&&!(p.lo||p.hi||p.near)){var ans=topic.a();text(b,ans[0]);if(ans[1])more(b,ans[1][0],ans[1][1]);return}
 if(!rest.length){p.q='';p.shown=''}}   /* "5.1 kanal soundbar" is a product, "telegram kanalı" is a question */
/* "elimdeki 5080'e en uygun model hangisi?" after an işlemci search: the question is still about işlemci */
if(p.fit&&!p.q){if(last&&last.q){p.q=last.q;p.shown=last.shown;p.cat=last.cat;if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 else{text(b,'Elindeki ürünle uyumu ya da performansı kıyaslayamıyorum; performans ölçümü tutmuyoruz. Ne aradığını yazarsan (örn. “işlemci”, “anakart”) fiyat aralığına göre listelerim.');return}}
/* follow-ups: "peki 18 bin altı?", "daha ucuzu var mı?", "apple olanlar?" continue the last product */
if(last){var newCat=p.q&&p.q.split(' ').some(catWord);
 if(newCat&&last.catq&&p.q){var comb=words(last.catq+' '+p.q),lf=fullLeaf(comb);if(lf&&lf.w.some(function(w){return words(p.q).some(function(q){return w.indexOf(q)===0})})&&lf.w.some(function(w){return words(last.catq).some(function(q){return w.indexOf(q)===0})})){newCat=false;p.cue=true}}
 if(!p.q&&(asks||p.cue)){p.q=last.q;p.shown=last.shown;p.cat=last.cat;if(!money&&!p.cheaper&&!p.pricier){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 else if(p.q&&!newCat&&last.catq&&(p.cue||p.q.split(' ').length<=2)){p.q=last.catq+' '+p.q;p.shown=(last.cat||last.catq)+' · '+p.shown;if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 if(p.cheaper&&last.min){p.hi=last.min-1;p.lo=0;p.near=0;p.order=1}
 if(p.pricier&&last.max){p.lo=last.max+1;p.hi=0;p.near=0;p.order=1}}
if(!p.q&&!asks){text(b,p.ignored.length?'“'+p.ignored.join(' ')+'” ile ilgili bir ürün ya da konu bulamadım. Ürün adı, marka ya da kategori yazabilirsin (örn. “20 bin civarı işlemci”); takip listesi, fiyat alarmı, Telegram gibi site özelliklerini de sorabilirsin.':'Ne aradığını yazar mısın? Örneğin “en ucuz SSD” ya da “20 bin civarı işlemci”.');return}
var all=items.filter(function(it){return it.v>0}),list=all,label=p.cat||'';
if(p.q){var r=findIn(all,p.q);list=r.list;label=r.label||label;if(r.all&&(p.hi||p.near)&&priced(r.list,p).length<1)list=r.all}
if(p.q&&!p.order&&!p.near&&!p.lo&&!p.hi&&!p.drop){var qn=words(p.q);list=list.map(function(it,i){var n=words(it.n);return {it:it,i:i,k:qn.filter(function(w){return n.some(function(x){return x.indexOf(w)===0})}).length}}).sort(function(a,c){return c.k-a.k||a.i-c.i}).map(function(x){return x.it})}
var base=list;list=priced(list,p);
if(p.drop)list=list.filter(function(it){return it.c<0}).sort(function(a,c){return a.c-c.c});
if(p.order)list=list.slice().sort(function(a,c){return p.order*(a.v-c.v)});
else if(p.near)list=list.slice().sort(function(a,c){return Math.abs(a.v-p.near)-Math.abs(c.v-p.near)});
else if(p.lo)list=list.slice().sort(function(a,c){return a.v-c.v});else if(p.hi)list=list.slice().sort(function(a,c){return c.v-a.v});
var extra=label?p.shown.replace(/^.*· /,'').split(' ').filter(function(w){var f=fold(w).replace(/[^a-z0-9]/g,'');return f&&!SYNW[f]&&!catWord(f)&&!catWord(stem(f)||'~')&&fold(label).indexOf(f)<0}).join(' '):'';
var name=label?label+(extra?' · '+extra:''):(p.shown?'“'+p.shown+'”':'');
var what=name?name+(limitText(p)?' · '+limitText(p):'')+(p.drop?' · bugün fiyatı düşen':''):(p.drop?'Bugün fiyatı düşen ürünler'+(limitText(p)?' · '+limitText(p):''):(limitText(p)?limitText(p)+' ürünler':'Ürünler'));
var catq=p.q.split(' ').filter(catWord).join(' ')||(label?words(label).filter(catWord).join(' '):'')||(last&&last.catq)||'';
if(!list.length){
 last={q:p.q,shown:p.shown,cat:label,catq:catq,lo:p.lo,hi:p.hi,near:p.near,min:0,max:0};
 if(p.q&&!base.length){text(b,'“'+p.shown+'” için ürün bulamadım. Daha genel bir kelime ya da kategori adı dene.');return}
 if(p.drop&&!money){text(b,(p.q?name+' için ':'')+'bugün belirgin bir fiyat düşüşü görmedik.');more(b,'Bugün düşenlerin hepsi →','bugun-dusenler.html');return}
 var target=p.near||(p.cheaper?p.hi:0)||(p.pricier?p.lo:0)||p.lo||p.hi,near=base.slice().sort(function(a,c){return Math.abs(a.v-target)-Math.abs(c.v-target)}).slice(0,3);
 var top=base.reduce(function(m,it){return it.v>m?it.v:m},0),bottom=base.reduce(function(m,it){return it.v<m?it.v:m},Infinity);
 text(b,(p.cheaper?name+' için bundan daha ucuzu yok.':p.pricier?name+' için bundan daha pahalısı yok.':what+' için ürün yok.')+(top&&(p.lo||p.near)&&!p.cheaper?' Bu üründe en yüksek fiyat '+tl(top)+'.':'')+(bottom<Infinity&&(p.hi||p.near)&&!p.pricier?' En düşük fiyat '+tl(bottom)+'.':'')+(near.length&&!p.cheaper&&!p.pricier?' En yakınları:':''));
 if(near.length&&!p.cheaper&&!p.pricier)products(b,near,null);if(p.fit)text(b,NOTE_FIT);return}
var shown=list.slice(0,5);
last={q:p.q,shown:p.shown,cat:label,catq:catq,lo:p.lo,hi:p.hi,near:p.near,min:Math.min.apply(null,shown.map(function(it){return it.v})),max:Math.max.apply(null,shown.map(function(it){return it.v}))};
text(b,(name||!p.drop?what+' için '+list.length+' ürün buldum':'Bugün fiyatı düşen '+list.length+' ürün buldum'+(limitText(p)?' ('+limitText(p)+')':''))+(list.length>5?'; '+(p.order===1||p.cheaper?'en ucuz 5’i':p.order===-1?'en pahalı 5’i':p.near?'fiyata en yakın 5’i':'ilk 5’i')+':':':'));
if(p.fit)text(b,NOTE_FIT);else if(p.perf)text(b,'Performans ölçümü tutmuyoruz; fiyatlara ve mağaza sayısına göre listeliyorum.');
else if(/(en\s+iyi|tavsiye|oner)/.test(p.t))text(b,'Ürün kalitesini kıyaslayamıyorum; fiyatlara ve mağaza sayısına göre listeliyorum.');
/* 0.58.0: "Tümünü gör" opens the same category with the same price limit (it used to drop the limit) */
var lo2=p.near?Math.round(p.near*0.85):p.lo,hi2=p.near?Math.round(p.near*1.15):p.hi,one=list.every(function(it){return it.a===list[0].a});
var allq=label?label+(extra?' '+extra:''):(p.shown.replace(/^.*· /,'')||p.q);
var allHref='arama.html?q='+encodeURIComponent(allq)+(label&&one?'&alt='+list[0].a:'')+(lo2?'&min='+Math.floor(lo2/100):'')+(hi2?'&max='+Math.ceil(hi2/100):'');
products(b,shown,p.q&&list.length>5?['Tümünü gör ('+list.length+') →',allHref]:(p.drop&&!p.q?['Bugün düşenlerin hepsi →','bugun-dusenler.html']:null))}
['En ucuz SSD','20 bin üstü işlemci','Bugün düşenler','Fiyat alarmı nasıl kurulur?','Telegram kanalı'].forEach(function(t){var c=el('button','',t);c.type='button';c.addEventListener('click',function(){answer(t)});chips.appendChild(c)});
var greeted=false;function open(){panel.hidden=false;btn.hidden=true;if(!greeted){greeted=true;var b=bubble('bot');text(b,'Merhaba! Ben Kapış asistanı. Bir ürün ararken fiyat sınırı söyleyebilirsin (“20 bin üstü işlemci”), ya da takip listesi, fiyat alarmı, Telegram gibi site özelliklerini sorabilirsin.')}
window.kapisCatalogue();loadInfo();setTimeout(function(){inp.focus()},50)}
window.__kbotReset=function(){last=null};   /* starts a new conversation (used by the page's own tests) */
btn.addEventListener('click',open);close.addEventListener('click',function(){panel.hidden=true;btn.hidden=false;btn.focus()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;btn.hidden=false}});
f.addEventListener('submit',function(e){e.preventDefault();var t=inp.value.trim();if(!t)return;inp.value='';answer(t)});
})();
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

/* 0.56.0 karanlık mod düğmesi: the visitor's choice is kept in localStorage; without one the page follows the device */
(function(){var d=document.documentElement,b=document.querySelector('[data-theme-toggle]'),KEY='kapis.tema';
function saved(){try{var t=localStorage.getItem(KEY);return t==='light'||t==='dark'?t:''}catch(e){return ''}}
function draw(){if(!b)return;var dark=d.getAttribute('data-theme')==='dark';b.textContent=dark?'☀️ Aydınlık':'🌙 Karanlık';
b.setAttribute('aria-pressed',dark?'true':'false');b.title=dark?'Aydınlık görünüme geç':'Karanlık görünüme geç'}
if(b){draw();b.addEventListener('click',function(){var t=d.getAttribute('data-theme')==='dark'?'light':'dark';d.setAttribute('data-theme',t);
/* 0.74.1: a choice equal to the device's setting is not stored, so the page goes on following the device */
var own=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
try{if(t===own)localStorage.removeItem(KEY);else localStorage.setItem(KEY,t)}catch(e){}draw()})}
if(window.matchMedia){var mq=matchMedia('(prefers-color-scheme: dark)'),follow=function(e){if(!saved()){d.setAttribute('data-theme',e.matches?'dark':'light');draw()}};
if(mq.addEventListener)mq.addEventListener('change',follow);else if(mq.addListener)mq.addListener(follow)}})();
