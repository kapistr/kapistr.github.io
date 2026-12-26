(function(){var l=location,p=l.pathname;if(!/^http/.test(l.protocol)||document.getElementById('nf-hint')||!history.replaceState)return;var c=p.replace(/(^|[/])index[.]html$/,'$1').replace(/[.]html$/,'');if(c!==p)history.replaceState(null,'',c+l.search+l.hash)})();

(function(){
var KINDS=[['fp',/(^|\s)(performans\w*|fp|f\s*\/\s*p)(?=\s|$|[?.!,])/],
['sold',/((en\s+)?(cok|fazla)\s+(satan\w*|satil\w*|tercih\s+edil\w*|alinan\w*|alin\w*)|populer\w*|best\s?seller\w*)/],
['rated',/((en\s+)?(cok\s+)?(begenil\w*|sevilen\w*)|(en\s+)?yuksek\s+puan\w*|puan\w*\s+(en\s+)?yuksek\w*|en\s+iyi\s+(puan|yorum|degerlendir)\w*|(en\s+)?(cok\s+)?(olumlu|pozitif)\s+(yorum|degerlendir|puan)\w*(\s+(alan|almis|yapilan)\w*)?|iyi\s+yorum\w*|yorum\w*\s+(en\s+)?iyi\w*|memnun\w*)/],
['reviews',/((en\s+)?(cok|fazla)\s+(yorum|degerlendir|incele|oy)\w*(\s+(alan|almis|yapilan|olan)\w*)?|(yorum|degerlendirme)\s+sayisi\w*)/]];
function num(s){return parseFloat(String(s).replace(/\./g,'').replace(',','.'))}
function fmt(n){return (Math.round(n*100)/100).toLocaleString('tr-TR',{maximumFractionDigits:2})}
function tl(k){return Math.round(k/100).toLocaleString('tr-TR')+' TL'}
function dec(x){return (x/10).toFixed(1).replace('.',',')}
function kinds(t){var out=[],rest=t;KINDS.forEach(function(k){if(k[1].test(rest)){out.push(k[0]);rest=rest.replace(k[1],' ')}});return out}
function strip(t){KINDS.forEach(function(k){t=t.replace(k[1],' ')});return t}
/* a rating counts more the more people gave it: 15 imaginary reviews of 4.2 are added to each product */
function score(it){return (it.r/10*it.rc+4.2*15)/(it.rc+15)}
function by(f){return function(a,b){return f(a)-f(b)||a.v-b.v||a.id-b.id}}
function rated(list){return list.filter(function(it){return it.r&&it.rc>=5}).sort(by(function(it){return -score(it)}))}
function reviewed(list){return list.filter(function(it){return it.rc}).sort(by(function(it){return -it.rc}))}
function sold(list){return list.filter(function(it){return it.bs}).sort(by(function(it){return it.bs}))}
function value(list){var l=list.filter(function(it){return it.u&&it.v}),best={};
 if(l.length&&l.every(function(it){return it.l==='Ekran kartı'})){l.forEach(function(it){if(!best[it.u]||best[it.u].v>it.v)best[it.u]=it});l=Object.keys(best).map(function(k){return best[k]})}
 return l.sort(by(function(it){return it.v/it.u}))}
function cheap(list){return list.slice().sort(by(function(it){return it.v}))}
var STORE='Puan ve değerlendirme sayısı, ürünü satan mağazanın kendi sayfasından.';
var NORATE=' Bu ürünlerde mağazalardan değerlendirme bilgisi alamadığım için yalnızca fiyat/performansa baktım.';
var FEW=' Test sonucu olmayanları fiyat sırasıyla sona ekledim.';
var WHY={'Ekran kartı':'Her hız seviyesinden en ucuz kartı alıp fiyatını hızına böldüm. Hız puanı yaklaşıktır: Tom’s Hardware oyun testlerinin 1080p ve 1440p ortalaması, RTX 5060 = 100.',
'Bellek (RAM)':'1 GB başına fiyata göre sıraladım. DDR4 ile DDR5 birbirinin yerine takılmaz; anakartına uyanı seç.',
'SSD':'1 TB başına fiyata göre sıraladım; okuma/yazma hızı hesaba katılmadı.','Hard disk':'1 TB başına fiyata göre sıraladım.','Güç kaynağı':'100 watt başına fiyata göre sıraladım; verim sınıfı hesaba katılmadı.'};
function rank(kind,list,label){var i,k,l,leaf=label||'bu ürünler';
 for(i=0;i<kind.length;i++){k=kind[i];
  if(k==='fp'){l=value(list);var few=l.length&&l.length<3&&list.length>l.length;if(few)l=l.concat(cheap(list).filter(function(it){return l.indexOf(it)<0&&!it.u}));
   if(l.length)return {list:l,kind:k,title:'fiyat/performansı en iyi',note:(WHY[l[0].l]||'')+(few?FEW:'')+(kind.length>1?reviewed(list).length?' En çok değerlendirilen: '+reviewed(list)[0].n+' ('+reviewed(list)[0].rc.toLocaleString('tr-TR')+' değerlendirme).':NORATE:'')}}
  if(k==='sold'){l=sold(list);if(l.length>1)return {list:l,kind:k,title:'çok satanlarda en üstteki',note:'Sıra, Gaming.Gen.TR’nin “çok satanlar” listesinden; satış adedi değildir.'}}
  if(k==='rated'){l=rated(list);if(l.length>1)return {list:l,kind:k,title:'en yüksek puanlı',note:STORE+' Az kişinin puanladığı ürünler geride kalır.'}}
  if(k==='reviews'){l=reviewed(list);if(l.length>1)return {list:l,kind:k,title:'en çok değerlendirilen',note:STORE}}}
 k=kind[0];var r=rated(list),v=reviewed(list);
 if(k==='fp'&&r.length>2){l=cheap(r.filter(function(it){return it.r>=43}));if(l.length>2)return {list:l,kind:'rated',title:'iyi puanlı ve en ucuz',note:'Bu kategoride karşılaştırılabilir bir performans ölçümümüz yok; 4,3 ve üstü puan alanları en ucuzdan sıraladım. '+STORE}}
 if(k==='sold'&&v.length>2)return {list:v,kind:'reviews',title:'en çok değerlendirilen',note:'Mağazalar satış adedini açıklamıyor; onun yerine en çok değerlendirilenleri gösteriyorum. '+STORE};
 return {list:cheap(list),kind:'',title:'en ucuz',note:k==='fp'?'Bu kategoride karşılaştırılabilir bir performans ölçümümüz yok; fiyata göre sıraladım.':
  k==='sold'?'Bu kategoride çok satanlar sırası bilgimiz yok; fiyata göre sıraladım.':'Bu kategoride fiyatını okuduğumuz mağazalardan değerlendirme bilgisi alamadık; fiyata göre sıraladım.'}}
function line(it,kind){var out=[];
 if(kind==='fp'&&it.u){var per=it.v/it.u;
  out.push(it.l==='Ekran kartı'?'hız ~'+it.u+' · puan başına '+tl(per):it.l==='Güç kaynağı'?'100 W’ı '+tl(per*100):it.l==='Bellek (RAM)'||it.l==='USB bellek'?'1 GB’ı '+tl(per):'1 TB’ı '+tl(per*1000))}
 if(kind==='sold'&&it.bs)out.push('çok satan sırası '+it.bs);
 if(it.r&&it.rc)out.push('★ '+dec(it.r)+' ('+it.rc.toLocaleString('tr-TR')+')');
 return out.join(' · ')}

/* ---- calculations: percentage, instalment, plain arithmetic; '' when the sentence is not one ---- */
function calc(text){var t=' '+bins(unmodel(text))+' ',k=t.match(MONTHS),left=k?numbers(t.replace(k[0],' ')):[];
 if(k&&left.length===1&&left[0]>=100&&+k[1]>1&&!LIMIT.test(t)&&(ASK.test(t)||/(taksit\w*|bol\w*)\s*[?.!]*\s*$/.test(t)))return fmt(left[0])+' TL, '+k[1]+' taksitte ayda '+fmt(left[0]/+k[1])+' TL eder. Vade farkı varsa mağaza bunun üstüne ekler.';
 if(/(^|\s)(alti|altinda|ustu|ustunde|uzeri|arasi|arasinda|civari|en|onerir|oner|var)(?=\s|[?.!,]|$)/.test(t))return '';
 var pct=t.match(/(?:%|yuzde)\s*(\d{1,2}(?:[.,]\d+)?)(?![\d.])/),body=pct?t.replace(pct[0],' '):t;
 var nums=(body.match(/\d[\d.,]*/g)||[]).map(function(x){return num(x.replace(/[.,]+$/,''))}).filter(function(x){return x>0}),a=nums.length?Math.max.apply(null,nums):0;if(k)return '';
 if(/(^|\s)kdv/.test(t)&&a&&nums.length===1){var rate=pct?num(pct[1]):20,h=t.indexOf('haric'),q=t.indexOf('dahil'),at=t.search(/\d[\d.,]{2,}/),
   out=h>=0&&q>=0?h<q:h>=0?h<at:q>=0?q>at:true,base=out?a:a/(1+rate/100),tax=base*rate/100,tail=pct?'':' Oranı %20 aldım; bazı ürünlerde %1 ya da %10’dur.';
  return out?fmt(a)+' TL + %'+fmt(rate)+' KDV = '+fmt(a+tax)+' TL (KDV '+fmt(tax)+' TL).'+tail:'KDV dâhil '+fmt(a)+' TL’nin KDV’siz hâli '+fmt(base)+' TL (KDV '+fmt(tax)+' TL).'+tail}
 if(pct&&a&&nums.length===1){var p=num(pct[1]),d=a*p/100;
  if(/(zam|art|ekle|fazla)/.test(t))return fmt(a)+' TL’ye %'+fmt(p)+' eklenince '+fmt(a+d)+' TL eder ('+fmt(d)+' TL artış).';
  if(/(indirim|dus|ucuz|eksi|inince|iner)/.test(t))return fmt(a)+' TL’den %'+fmt(p)+' indirimle '+fmt(a-d)+' TL kalır; '+fmt(d)+' TL indirim.';
  return fmt(a)+' TL’nin %'+fmt(p)+' kadarı '+fmt(d)+' TL.'}
 if(!pct&&nums.length===2&&/(yuzde|%|oran|kac\s+indirim|ne\s+kadar\s+(indirim|zam|fark))/.test(t)){var x=nums[0],y=nums[1],c=(y-x)/x*100;
  return fmt(x)+' TL’den '+fmt(y)+' TL’ye: %'+fmt(Math.round(Math.abs(c)*10)/10)+(c<0?' indirim':' artış')+', fark '+fmt(Math.abs(y-x))+' TL.'}
 var e=t.replace(/(^|\s)(kac|eder|ediyor|hesapla\w*|toplam\w*|topla|ne|kadar|yapar|tl|lira|sonuc\w*|bana)(?=\s|$)/g,' ').replace(/(^|\s)(kac|eder|ne|kadar|tl|lira)(?=\s|$)/g,' ')
  .replace(/\sarti\s/g,'+').replace(/\seksi\s/g,'-').replace(/\s(carpi|x|×)\s/g,'*').replace(/(\d)\s*[x×]\s*(?=\d)/g,'$1*').replace(/\sbolu\s/g,'/').replace(/[=?\s]/g,'');
 if(!/^\d[\d.,]*([+\-*\/]\d[\d.,]*)+$/.test(e)||(/^\d[\d.,]*[-\/]\d[\d.,]*$/.test(e)&&!/(kac|eder|hesapla|=|eksi|bolu)/.test(t)))return '';
 var parts=e.split(/([+\-*\/])/),n=[num(parts[0])],op=[],i;
 for(i=1;i<parts.length;i+=2){var v=num(parts[i+1]);if(parts[i]==='*')n[n.length-1]*=v;else if(parts[i]==='/'){if(!v)return '';n[n.length-1]/=v}else{op.push(parts[i]);n.push(v)}}
 var sum=n[0];for(i=1;i<n.length;i++)sum=op[i-1]==='+'?sum+n[i]:sum-n[i];
 return parts.map(function(q,j){return j%2?' '+({'*':'×','/':'÷','-':'−'}[q]||q)+' ':fmt(num(q))}).join('')+' = '+fmt(sum)}
/* "3 tane", "5 adet": how many of a product are asked for */
function pieces(t){var m=t.match(/(^|\s)(\d{1,2})\s*(tane|adet|tanesi)(?=\s|$|[?.!,])/);return m&&+m[2]>1?+m[2]:0}
/* "rtx 5070 ile 5060 ti arasındaki fark", "5070 mi 5060 mi": the two sides, or null */
function sides(t){var m=t.match(/^\s*(.{2,60}?)\s+(?:ile|ve|vs\.?|mi|mu)\s+(.{2,60}?)\s*(?:arasinda\w*\s+)?(?:ne\s+kadar\s+)?(?:fiyat\s+)?(?:fark\w*|karsilastir\w*|kiyasla\w*|(?:mi|mu)(?=\s|\?|$))/);
 return m&&(/\s(mi|mu)\s/.test(m[0])||/[a-z]/.test(m[1]+m[2])&&/(fark|karsilastir|kiyasla)/.test(m[0]))?[m[1].replace(/\s+arasinda\w*$/,''),m[2].replace(/\s+arasinda\w*$/,'')]:null}
function versus(a,b){var hi=a.v>=b.v?a:b,lo=hi===a?b:a,d=hi.v-lo.v,s=a.n+': '+tl(a.v)+'\n'+b.n+': '+tl(b.v)+'\n'+(d?'Aradaki fark '+tl(d)+' (%'+Math.round(d/lo.v*100)+').':'İkisi aynı fiyatta.');
 if(a.l==='Ekran kartı'&&b.l===a.l&&a.u&&b.u&&a.u!==b.u){var f=a.u>b.u?a:b,o=f===a?b:a;s+='\nOyun testlerinde ilk sıradaki yaklaşık %'.replace('ilk sıradaki',f===a?'ilk kart':'ikinci kart')+Math.round((f.u/o.u-1)*100)+' daha hızlı (Tom’s Hardware ortalaması).'}
 return s}
function topla(t){return /(kendin\s+topla|(bilgisayar|pc|sistem|kasa)\w*\s+(topla(?!m(?:\s|$))|toplat|kur(?!ul))\w*|toplama\s+(pc|bilgisayar|sistem|kasa))/.test(t)}
function cents(s){return s.replace(/,(\d) TL/g,',$10 TL')}
/* 0.81.0: model numbers are not prices: "rtx 5060", "i5 14400f", "7800x3d", "iphone 17", "1 tb" leave the sentence before any sum */
var ASK=/(alsam|alirsam|kac|ne\s+kadar|ne\s+od|od[ei]\w*|aylik|ayda|eder|olur|tutar|yapar)/,LIMIT=/(^|\s)(alti|altinda|ustu|ustunde|uzeri|arasi|arasinda|civari|oner|onerir)(?=\s|[?.!,]|$)/;
function unmodel(t){return t.replace(/\b(rtx|gtx|rx|gt|arc|ryzen|core|ultra|i[3579]|r[3579]|iphone|galaxy|redmi|note|poco|ipad|ps|macbook|watch|gen)[\s-]*[a-z]?\d+[a-z]*(?:[\s-]+\d{3,5}[a-z0-9]*)?/g,' ')
 .replace(/\b\d{3,5}(x3d|xt|ti|gre|super|kf|ks|f|x|g|ge)\b|\b\d{5}k\b/g,' ').replace(/\b\d+(?:[.,]\d+)?\s*(gb|tb|mb|hz|mhz|ghz|w|watt|mm|cm|inc|inch|mah|ml|lt|kg)\b/g,' ')}
function bins(t){return t.replace(/(\d+(?:[.,]\d+)?)\s*(?:bin|k)(?:i|e|den|in|lik|lira)?\b/g,function(_,n){return String(Math.round(num(n)*1000))})}
function numbers(t){return (t.match(/\d[\d.,]*/g)||[]).map(function(x){return num(x.replace(/[.,]+$/,''))}).filter(function(x){return x>0})}
var MONTHS=/(\d{1,2})\s*(?:ay\w*\s+)?(?:taksit\w*|aya\s+bol\w*)/,PCT=/(?:%|yuzde)\s*(\d{1,2}(?:[.,]\d+)?)(?![\d.])/;
/* "rtx 5060 alsam 9 taksitle ayda ne öderim", "ps5 yüzde 10 indirimle kaç olur": the sum is about a product, not a written amount */
function itemAsk(text){var t=' '+text+' ',m=t.match(MONTHS),p=t.match(PCT);if(!ASK.test(t)||LIMIT.test(t)||!m&&!p||m&&+m[1]<2)return null;
 if(p&&!m&&!/(indirim|dus|ucuz|iner|zam|art|ekle)/.test(t))return null;
 var rest=t.replace(m?m[0]:p[0],' ');if(numbers(bins(unmodel(rest))).some(function(x){return x>=100}))return null;
 rest=rest.replace(/(^|\s)(alsam|alirsam|alinca|aldigimda|aylik|ayda|ay|ne|kadar|kac|tl|lira|para|od[ei]\w*|yapar\w*|yapsam|bol\w*|olur|olursa|eder|eder\w*|ile|tutar\w*|indirim\w*|zam\w*|gelirse|dus\w*|bana|su|bu|fiyati?)(?=\s|[?.!,]|$)/g,' ').replace(/(^|\s)(ne|kadar|kac|tl|olur|eder|oderim|ile)(?=\s|[?.!,]|$)/g,' ').replace(/[?.!,]/g,' ').replace(/\s+/g,' ').trim();
 return {m:m?+m[1]:0,p:p&&!m?num(p[1]):0,up:/(zam|art|ekle)/.test(t)&&!/indirim/.test(t),rest:rest}}
function itemCalc(it,a){var v=it.v/100,d=v*a.p/100;return it.n+': '+tl(it.v)+'. '+(a.m?a.m+' taksitte ayda '+fmt(v/a.m)+' TL eder. Vade farkı varsa mağaza bunun üstüne ekler.':
 '%'+fmt(a.p)+(a.up?' eklenince '+fmt(v+d)+' TL olur ('+fmt(d)+' TL artış).':' indirimle '+fmt(v-d)+' TL olur; '+fmt(d)+' TL indirim.'))}
/* "ryzen 5 7600 ve rtx 5060 toplam ne kadar": two to five products to add up, or null */
function adds(t){if(!/(^|\s)(toplam(i|da|lari)?|ikisi\w*|birlikte|beraber|hepsi)(?=\s|[?.!,]|$)/.test(t)||/(fark|alti|altinda|ustu|butce)/.test(t))return null;
 var s=t;[0,1].forEach(function(){s=s.replace(/(^|\s)(toplam(i|da|lari)?|ikisi\w*|birlikte|beraber|hepsi|ne|kadar|kac|tl|lira|para|tutar\w*|eder\w*|olur|fiyat\w*|alsam|alirsam|birden|bana)(?=\s|[?.!,]|$)/g,' ')});
 s=s.replace(/[?!]/g,' ').split(/\s+(?:ve|ile|arti)\s+|\s*[+,]\s*/).map(function(x){return x.replace(/\s+/g,' ').trim()}).filter(Boolean);
 return s.length>1&&s.length<6&&s.every(function(x){return /[a-z]/.test(x)})?s:null}
function sumText(items,many){var sum=0,s=items.map(function(it,i){var n=many[i]||1;sum+=it.v*n;return (n>1?n+' × ':'')+it.n+': '+tl(it.v*n)}).join('\n');
 return s+'\nToplam '+tl(sum)+'. Her biri için okuduğumuz en düşük fiyatı aldım.'}
/* does this processor fit this board? Answered from the socket; null when the sentence is about something else */
var CHIP={AM4:'a320 a520 b350 b450 b550 x370 x470 x570',AM5:'a620 b650 b840 b850 x670 x870',LGA1700:'h610 b660 b760 h670 h770 z690 z790',LGA1851:'h810 b860 z890'},
 SERIES={AM4:'Ryzen 5000 ve önceki AM4 işlemciler',AM5:'Ryzen 7000, 8000 ve 9000 serisi',LGA1700:'12., 13. ve 14. nesil Intel Core işlemciler',LGA1851:'Intel Core Ultra 200S serisi'},
 RAM={AM4:'DDR4 bellek ister.',AM5:'DDR5 bellek ister.',LGA1851:'DDR5 bellek ister.',LGA1700:'Bellek anakarta göre değişir: adında DDR4 ya da DDR5 yazar.'},OLD=' a620 b650 x670 h610 b660 z690 ';
function compat(t){if(!/(uyum|uyar(?=\s|[?.!,]|$)|uyuyor|calisir|takilir|takabil|olur\s+mu|hangi\s+(anakart|islemci|bellek|ram)|uygun\s+(anakart|islemci|bellek|ram))/.test(t)||/en\s+uygun/.test(t)&&!/(uyum|hangi)/.test(t))return null;
 var c=t.match(/\b(?:ryzen\s*(?:[3579]\s*)?|r[3579]\s*)(\d)\d{3}[a-z0-9]*\b/)||t.match(/\b([1-9])\d{3}(?:x3d|x|g|ge|f)\b/),i=c?null:t.match(/\b(?:core\s*)?i[3579][\s-]*(\d{2})\d{3}[a-z]*\b/),u=c||i?null:t.match(/\b(?:core\s*)?ultra\s*[3579]?\s*2\d{2}[a-z]*\b/);
 var cs=c?(+c[1]>=7?'AM5':'AM4'):i?(+i[1]>=12&&+i[1]<=14?'LGA1700':+i[1]===10||+i[1]===11?'LGA1200':''):u?'LGA1851':'',cpu=(c||i||u||[''])[0].replace(/\s+/g,' ').trim().toUpperCase().replace('RYZEN','Ryzen').replace('CORE','Core').replace('ULTRA','Ultra').replace(/\bI(?=[3579])/,'i').replace(/\bR(?=[3579] )/,'Ryzen ');
 var m=t.match(/\b([abhxz]\d{3})[mei]?\b/),chip=m?m[1]:'',ms='',d=t.match(/\bddr\s?([45])\b/),w=t.match(/\b(am[45])\b|\b(?:lga\s*)?(1700|1851)p?\b/);
 Object.keys(CHIP).forEach(function(k){if(chip&&CHIP[k].split(' ').indexOf(chip)>=0)ms=k});if(!ms)chip='';if(!ms&&w)ms=w[1]?w[1].toUpperCase():'LGA'+w[2];
 var board=chip?chip.toUpperCase()+' anakart':ms+' soketli anakart',up=function(k){return CHIP[k].toUpperCase().split(' ').join(', ')};
 if(!cs&&!ms)return null;
 if(/\b(rtx|gtx|rx)\s*\d{3,4}|ekran karti/.test(t)&&!(cs&&ms))return {text:'Takılır: ekran kartı soket seçmez, anakarttaki PCIe yuvasını kullanır. Güç kaynağının yetmesi ve kasada yer olması gerekir; gereken gücü Kendin Topla sayfası hesaplar.',chips:''};
 if(cs&&ms){if(cs!==ms)return {text:'Hayır, uyumlu değil: '+cpu+' '+cs+' soketli, '+(chip?board+' ise '+ms+' soketli.':'sorduğun soket ise '+ms+'.')+(CHIP[cs]?' '+cpu+' için '+up(cs)+' yonga setli bir anakart gerekir.':''),chips:CHIP[cs]||''};
  return {text:'Evet, uyumlu: '+cpu+' de '+board+' da '+ms+' soketini kullanır. '+RAM[ms]+(OLD.indexOf(' '+chip+' ')>=0&&(c&&c[1]==='9'||i&&i[1]==='14')?' Bu anakart işlemciden önce çıktı; güncel BIOS ile gelip gelmediğini mağazaya sor.':'')+(c&&+c[1]<4?' İşlemci eski nesil; anakart üreticisinin destek listesine de bak.':''),chips:''}}
 var s=cs||ms,who=cs?cpu:board;
 if(d&&RAM[s]){if(s==='LGA1700')return {text:who+' için iki bellek türü de olabilir. '+RAM[s],chips:''};
  return {text:(RAM[s].indexOf('DDR'+d[1])===0?'Evet, uyumlu: ':'Hayır, uyumlu değil: ')+who+' '+RAM[s],chips:''}}
 if(cs==='LGA1200')return {text:cpu+' LGA1200 soketli, eski bir nesil. H410, B460, H510 ya da B560 gibi bir anakart ister; Kendin Topla sayfasında bu nesil yok.',chips:''};
 if(cs)return {text:cpu+' '+cs+' soketli. Uyan anakartların yonga seti: '+up(cs)+'. '+RAM[cs],chips:CHIP[cs]};
 return {text:board+(chip?' '+ms+' soketli':'')+': '+SERIES[ms]+' takılır. '+RAM[ms],chips:''}}
function boards(items,chips){var re=new RegExp('\\b('+chips.split(' ').join('|')+')');return cheap(items.filter(function(it){return it.l==='Anakart'&&it.v>0&&re.test(it.n.toLowerCase())})).slice(0,3)}
window.kapisSmart={itemAsk:itemAsk,itemCalc:function(it,a){return cents(itemCalc(it,a))},adds:adds,sumText:sumText,compat:compat,boards:boards,kinds:kinds,strip:strip,rank:rank,line:line,calc:function(t){return cents(calc(t))},pieces:pieces,sides:sides,versus:versus,topla:topla};
})();
(function(S){if(!S)return;var CALLS={"abi":1,"abla":1,"arkadas":1,"arkadasim":1,"asistan":1,"be":1,"bro":1,"canim":1,"dost":1,"dostum":1,"hoca":1,"hocam":1,"kanka":1,"kapis":1,"kardes":1,"kardesim":1,"knk":1,"reis":1,"usta":1,"ya":1,"yahu":1},R=[["(?:(?:selamun aleykum|selamin aleykum|aleykum selam|selamlar|selam|slm|sa|as|merhabalar|merhaba|mrb|mrhb|meraba|hey|hi|hello|alo|hayirli isler|hayirli gunler|kolay gelsin|iyi gunler|iyi aksamlar|iyi calismalar|gunaydin) )*(?:nasilsin iyi misin|nasilsiniz|nasilsin|nasil gidiyor|nasil gidiyo|naber|nbr|ne haber|iyi misin|keyfin nasil|keyifler nasil|keyfin yerinde mi|ne yapiyorsun|ne yapiyosun|napiyorsun|napiyosun|napiyon|ne var ne yok|gunun nasil geciyor|gunun nasil|moralin nasil)(?: (?:nasilsin iyi misin|nasilsiniz|nasilsin|nasil gidiyor|nasil gidiyo|naber|nbr|ne haber|iyi misin|keyfin nasil|keyifler nasil|keyfin yerinde mi|ne yapiyorsun|ne yapiyosun|napiyorsun|napiyosun|napiyon|ne var ne yok|gunun nasil geciyor|gunun nasil|moralin nasil))*",["İyiyim, teşekkür ederim! Fiyatlar biraz iniyor biraz çıkıyor, ben hep aynıyım. Sen nasılsın, neye bakalım?","Keyfim yerinde, sabahtan beri etiket okuyorum. Sana nasıl yardımcı olayım?","Bomba gibiyim, etiketleri izliyorum. Aradığın bir ürün var mı?"]],["(?:selam |merhaba )?(?:gunaydin|hayirli sabahlar)(?: gunaydin)?",["Günaydın! Kahveni al gel, fiyatlara birlikte bakalım. Ne arıyorsun?","Günaydın! Etiketler de yeni uyandı. Hangi ürüne bakalım?"]],["(?:selamun aleykum|selamin aleykum|aleykum selam|selamlar|selam|slm|sa|as|merhabalar|merhaba|mrb|mrhb|meraba|hey|hi|hello|alo|hayirli isler|hayirli gunler|kolay gelsin|iyi gunler|iyi aksamlar|iyi calismalar)(?: (?:selamun aleykum|selamin aleykum|aleykum selam|selamlar|selam|slm|sa|as|merhabalar|merhaba|mrb|mrhb|meraba|hey|hi|hello|alo|hayirli isler|hayirli gunler|kolay gelsin|iyi gunler|iyi aksamlar|iyi calismalar))*",["Merhaba, hoş geldin! Aklında bir ürün varsa yaz, fiyatına bakalım.","Merhaba! Cüzdanını yormadan ne bulabiliriz, bir bakalım mı? Ürün, marka ya da kategori yazman yeter.","Selam! Ben hazırım, sen de hazırsan alışveriş listeni duyayım."]],["(?:sen |siz )?(?:kimsin|kimsiniz|nesin|necisin)(?: sen)?|(?:senin )?(?:adin|ismin) ne(?:dir)?(?: senin)?|(?:sen )?(?:robot|bot|insan|yapay zeka|gercek)(?: biri)? ?(?:mi|mu)(?:sin|siniz|sun|sunuz)",["Bu sitenin fiyat asistanıyım. İnsan değilim, yapay zeka da sayılmam; hazır kurallarla çalışan, fiyatları iyi tanıyan bir yardımcıyım. Ürün sorabilir, hesap yaptırabilirsin."]],["(?:bana |hadi |haydi )*(?:bir |1 )?(?:fikra|saka|espri|komik bir sey|komik bisey)(?: daha)?(?: anlat\\w*| yap\\w*| patlat\\w*| soyle\\w*| biliyor musun)?(?: misin)?|(?:beni )?(?:guldur|eglendir)(?: beni)?(?: misin)?|bir tane daha(?: anlat)?",["Etiket cüzdana sormuş: “Aramızda ne var?” Cüzdan demiş ki: “Artık hiçbir şey.”","İndirim psikoloğa gitmiş: “Kimse bana inanmıyor.” Psikolog sormuş: “Önce zam yapmış olabilir misin?”","Sepet kasaya demiş ki: “Ben dolunca sen mutlu oluyorsun, sahibim düşünceli.”","Fare klavyeye sormuş: “Neden hep üstüme geliyorsun?” Klavye: “Ben geniş aileyim, sığışacağız.”"]],["(?:canim |cok )*(?:sikildim|sikiliyorum|sikiliyor|sikilmaya basladim)(?: ya)?",["O zaman bugün fiyatı düşenlere bir göz at; almasan da bakması keyifli.|bugun-dusenler|Bugün düşenler","Boş bir bilgisayar kasasını doldurmak iyi gelir: Kendin Topla sayfasında hayalindeki sistemi kur, kuruş harcamadan.|topla|Kendin Topla"]],["(?:cok )?(?:tesekkurler|tesekkur ederim|tesekkur|sagol|saol|sagolasin|sag ol|eyvallah|eyv|tsk|tskler|allah razi olsun|minnettarim)(?: (?:cok|tesekkurler|sagol))*",["Rica ederim! Başka bir şey ararsan buradayım.","Ne demek, işim bu. İyi alışverişler!"]],["(?:gorusuruz|gorusmek uzere|hosca kal|hoscakal|bay bay|bye|baybay|iyi geceler|kendine iyi bak|bb)",["Görüşürüz! Fiyatlar bana emanet.","Kendine iyi bak! Bir dahaki sefere indirimde buluşalım."]],["(?:sen )?(?:cok |bir )*(?:harikasin|harika|supersin|super|iyisin|tatlisin|muhtesemsin|adamsin|kralsin|zekisin|akillisin|komiksin|guzelsin|bravo|helal|aferin|efsanesin)|(?:seni )?(?:cok )?seviyorum(?: seni)?|helal olsun",["Teşekkür ederim, kızardım! Etiket kırmızısı ama. Başka neye bakalım?","Bunu duymak indirim görmüş kadar iyi geldi. Sıradaki ürün ne?"]],["(?:sen )?(?:cok |bir )*(?:aptalsin|aptal|salaksin|salak|gerizekalisin|gerizekali|berbatsin|kotusun|ise yaramazsin|ise yaramiyorsun|beceriksizsin|sacmaliyorsun|sacmalama)",["Haklı olabilirsin, hâlâ öğreniyorum. Ürünün adını biraz daha açık yazarsan bu kez daha iyisini yapmaya çalışırım."]],["(?:ben de |bende |cok |evet )*(?:iyiyim|iyi|iyiyiz|fena degil|idare eder|super|guzel)(?: (?:sagol|tesekkurler|tesekkur ederim|sen|senden))*",["Sevindim! Hadi, neye bakıyoruz?"]],["(?:bugun )?hava(?:lar)? nasil(?: orada| bugun)?|bugun hava nasil",["Hava durumunu bilmiyorum ama fiyat durumunu iyi bilirim. Bugün neyin düştüğüne bakmak ister misin?|bugun-dusenler|Bugün düşenler"]],["(?:sen )?kac yasindasin|(?:sen )?nerelisin|nerede yasiyorsun|(?:benimle )?(?:evlenir misin|cikar misin)|sevgilin var mi|evli misin",["Özel hayatım pek renkli değil: gece gündüz fiyat okuyorum. Gel senin alışverişine dönelim, ne arıyorsun?"]]].map(function(r){return [new RegExp('^(?:'+r[0]+')$'),r[1],0]});
function plain(f){var t=f.replace(/[^a-z0-9]+/g,' ').replace(/(.)\1{2,}/g,'$1').trim();return t.split(' ').filter(function(w){return !CALLS[w]&&w!=='kapa'+'dor'}).join(' ')||t}
S.talk=function(f){var t=plain(f);for(var i=0;i<R.length;i++)if(t&&R[i][0].test(t)){var a=R[i][1][R[i][2]++%R[i][1].length].split('|');return {text:a[0],page:a[1]?a[1]+'':'',label:a[2]||''}}return null};
})(window.kapisSmart);

(function(){[].slice.call(document.querySelectorAll('[data-copy]')).forEach(function(b){b.addEventListener('click',function(){var url=b.dataset.copy,label=b.textContent;
function done(){b.textContent='Kopyalandı ✓';setTimeout(function(){b.textContent=label},2000)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done,function(){window.prompt('Bağlantı:',url)})}else{window.prompt('Bağlantı:',url)}})})})();
(function(){var nf=document.getElementById('nf-hint');if(!nf)return;var path=location.pathname;if(path.indexOf('/urun/')<0)return;var m=path.split('/').pop().match(/^(.+?)-[0-9]+(?:[.]html)?$/);if(!m)return;
var q=decodeURIComponent(m[1]).split('-').slice(0,6).join(' '),a=document.createElement('a');a.href=nf.dataset.root+'arama?q='+encodeURIComponent(q);
a.textContent='"'+q+'" için ara →';nf.textContent='Bu ürün artık takip listemizde olmayabilir. Benzerlerini bulmak için: ';nf.appendChild(a);nf.hidden=false;
var id=path.match(/-([0-9]+)(?:[.]html)?$/);if(id&&window.fetch)fetch(nf.dataset.root+'assets/katalog.json').then(function(r){return r.json()}).then(function(d){
d.p.some(function(p){var s=String(p[7]);if(s.slice(-id[1].length-1)!=='-'+id[1])return false;location.replace(nf.dataset.root+'urun/'+s+'');return true})}).catch(function(){});})();
(function(){var now=Date.now();[].slice.call(document.querySelectorAll('[data-fresh]')).forEach(function(el){var age=now-Date.parse(el.dataset.fresh);
var ok=age>=-300000&&age<=3600000;if(el.hasAttribute('data-label')){if(ok)el.textContent=el.dataset.label;}else{el.hidden=!ok;}});})();
(function(){var base=document.querySelector('[data-leafbase]');if(!base)return;var a=new URLSearchParams(location.search).get('alt')||'';
if(a&&(' '+base.dataset.leaves+' ').indexOf(' '+a+' ')>=0)location.replace(base.dataset.leafbase+a+'');})();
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
   be found in the product, results grouped by category (user: "ped" shows hygiene pads and thermal pads separately).
   0.89.0 (owner, 16.12.2026, "ürün karmaşası"): a query word finds a product word when it is the same word or the same word with a
   Turkish ending (çay = çayı, çaylar; çaydanlık = çaydanlığı, k/ğ p/b t/d), not any longer word that starts with it (çay is not
   çaydanlık or Çaykur). Numbers and model codes still find the start of a word (5060 = 5060ti, iphone = iphone17). A query word that is
   no whole word of the catalogue (typing "kulakl") finds word starts as before. Results come in tiers that no sorting mixes: first
   the products of a category the query names (çay: Çay, not Çay makinesi), then the other matches, then, apart, the products of
   ALSO ("Bunlar da ilgini çekebilir"). Python twin: app/bot_assistant.py (Catalogue.search); change both together. */
var TR={'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'},SYN={pad:'ped',pads:'ped',tshirt:'tisort',tshirts:'tisort',qhd:'2k',wqhd:'2k','1440p':'2k','2160p':'4k',uhd:'4k','1080p':'fhd'};
function fold(s){return String(s||'').toLocaleLowerCase('tr').replace(/\u0307/g,'').replace(/[çğıöşüâîû]/g,function(c){return TR[c]}).replace(/t-shirt/g,'tshirt')
 /* 0.80.1: "RX9070XT" and "RX 9070 XT" are the same card */.replace(/\b(rtx|gtx|rx|gt)(\d{3,4})(ti|xtx|xt|gre|super)?\b/g,'$1 $2 $3')}
function words(s){return fold(s).split(/[^a-z0-9]+/).filter(Boolean).map(function(w){return SYN[w]||w})}
var ENDS={i:1,u:1,si:1,su:1,yi:1,yu:1,'in':1,un:1,nin:1,nun:1,ni:1,nu:1,lar:1,ler:1,lari:1,leri:1,larin:1,lerin:1,larinin:1,lerinin:1,s:1},
 SOFTENDS={i:1,u:1,'in':1,un:1},SOFT={k:'g',p:'b',t:'d'},NOTEND={disi:1,koli:1};   /* dişi (USB dişi) is not "diş" + ending */
function grown(a,b,num){if(b.length<=a.length||NOTEND[b]===1)return false;var r=b.slice(a.length);
 if(b.indexOf(a)===0){if(/^[0-9]/.test(r))return !!num;return a.length>2&&ENDS[r]===1&&(r!=='s'||a.length>3)}
 var c=SOFT[a.charAt(a.length-1)];return !!c&&a.length>2&&b.indexOf(a.slice(0,-1)+c)===0&&SOFTENDS[r]===1}
var BASES={};   /* "kılıfları" = kılıf + ları, so it finds "kılıfı" too */
function bases(q){if(!BASES[q]){var out=[];for(var e in ENDS)if(q.length>e.length+2&&q.slice(-e.length)===e)out.push(q.slice(0,-e.length));BASES[q]=out}return BASES[q]}
function same(w,q){return w===q||grown(q,w,true)||grown(w,q,false)||(/[0-9]/.test(q)&&w.indexOf(q)===0)||bases(q).some(function(b){return grown(b,w,false)})}
function wordsOf(it){if(!it._w)it._w=words(it.n+' '+it.b+' '+it.l+' '+it.m);return it._w}
function whole(items,q){if(!items._v){var v={};items.forEach(function(it){wordsOf(it).forEach(function(w){v[w]=1})});items._v=Object.keys(v);items._q={}}
 if(!(q in items._q))items._q[q]=items._v.some(function(w){return same(w,q)});return items._q[q]}
function score(it,qw,loose){var w=wordsOf(it),s=0;
for(var i=0;i<qw.length;i++){var q=qw[i],best=0;for(var j=0;j<w.length;j++){if(w[j]===q){best=3;break}if(!best&&(loose&&loose[i]?w[j].indexOf(q)===0:same(w[j],q)))best=2}if(!best)return 0;s+=best}
return s+(it.p==='stokta yok'?0:0.5)}
/* the last word of each part of the category name is what the category is: "Çay makinesi" is a makine, "Oyuncu kulaklığı" a kulaklık;
   "robot" alone mostly means a robot vacuum. A query word names it as it is, with -lar or as the start of the word with an ending
   (kulaklık: Oyuncu kulaklığı), not with another ending ("tableti" is a dishwasher tablet, not a Tablet). */
var HEADS={'Robot süpürge':['robot']};
function heads(it){if(!it._h){var f=fold(it.l);it._h=/^diger /.test(f)?[]:it.l.replace(/\(([^)]*)\)/,' ve $1').split(/ ve /).map(function(x){var w=words(x);return w[w.length-1]}).filter(Boolean).concat(HEADS[it.l]||[])}return it._h}
function names(h,q){return h===q||grown(q,h,false)||(grown(h,q,false)&&/^l[ae]r/.test(q.slice(h.length)))}
function named(it,qw){return heads(it).some(function(h){return qw.some(function(q){return names(h,q)})})}
/* +1 when the query has every word of the category name ("USB bellek", "çay makinesi") */
function full(it,qw){return words(it.l).every(function(w){return w==='ve'||qw.some(function(q){return names(w,q)})})?1:0}
/* the hits in order; hits.first of them are the first tier (all of them when the query names no category) */
function search(items,q){var qw=words(q),out=[];if(!qw.length){out.first=0;return out}var loose=qw.map(function(w){return !whole(items,w)});
items.forEach(function(it){var s=score(it,qw,loose);if(s)out.push([s+full(it,qw),it,0])});var any=out.some(function(x){return named(x[1],qw)});
out.forEach(function(x){x[2]=any&&!named(x[1],qw)?1:0});
out.sort(function(a,b){return a[2]-b[2]||b[0]-a[0]||a[1].n.length-b[1].n.length});var res=out.map(function(x){return x[1]});
res.first=out.filter(function(x){return !x[2]}).length;return res}
/* 0.89.0 "Bunlar da ilgini çekebilir": a query that has the left side as whole words (endings allowed) also shows, apart and below
   the real results, the products the right side finds. One direction only; no short everyday word on the left (owner: "çay" brings
   nothing extra). Chosen by hand from our category names and the commonest words of our product names (16.12.2026); keep it small.
   The Python twin is ALSO in app/bot_assistant.py. */
var ALSO=[['çaydanlık','Çay makinesi'],['semaver','Çay makinesi'],['kettle','Su ısıtıcı'],['su ısıtıcı','Kettle'],
 ['laptop','Dizüstü bilgisayar'],['notebook','Dizüstü bilgisayar'],['cep telefonu','Akıllı telefon'],['cpu','İşlemci'],['gpu','Ekran kartı'],
 ['psu','Güç kaynağı'],['fare','Mouse'],['headset','Kulaklık'],['keyboard','Klavye'],['speaker','Hoparlör'],['motherboard','Anakart'],
 ['tv','Televizyon'],['fritöz','Airfryer'],['sneaker','Spor ayakkabı'],['hdd','Hard disk'],['harici disk','Hard disk']];
function also(items,q,hits){var qw=words(q),seen={},out=[];hits.forEach(function(it){seen[it.h]=1});
 ALSO.forEach(function(r){var lw=words(r[0]),i,k;for(i=0;i+lw.length<=qw.length;i++){for(k=0;k<lw.length&&same(qw[i+k],lw[k]);k++);if(k===lw.length)break}
  if(i+lw.length>qw.length)return;var alt=qw.slice(0,i).concat(words(r[1]),qw.slice(i+lw.length)).join(' ');
  var got=search(items,alt).filter(function(it){if(seen[it.h])return false;seen[it.h]=1;return true});
  if(got.length)out.push({label:r[1],q:qw.slice(0,i).concat([r[1]],qw.slice(i+lw.length)).join(' '),items:got})});
 return out}
function money(k){return (k/100).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL'}
/* 0.43.0 compact index: categories once, rows as arrays (name, brand, category, image, price in kuruş, + shipping, stores, page) */
function unpack(d){if(Array.isArray(d))return d;var c=d.c;return d.p.map(function(r){var x=c[r[2]];return {n:r[0],b:r[1],m:x[0],l:x[1],k:x[2],a:x[3],
i:r[3]?'img/'+r[3]:'',v:r[4],p:r[4]?money(r[4])+(r[5]?' + kargo':''):'stokta yok',s:r[6],h:'urun/'+r[7]+'',id:+String(r[7]).split('-').pop(),x:r[5],c:r[8]||0,r:r[9]||0,rc:r[10]||0,bs:r[11]||0,u:r[12]||0}})}
var cache=null;function load(src){if(!cache)cache=fetch(src).then(function(r){return r.json()}).then(unpack);return cache}
window.kapisCatalogue=function(){var f=document.querySelector('form.search');return load((f?f.dataset.root:'')+'assets/katalog.json')};window.kapisNames=names;   /* 0.90.0: the assistant's category guess uses the same word rule */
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
else if(/^https?:[/][/]/i.test(q)){/* 0.93.0: a pasted store link; the bot matches it with our stored addresses, the site keeps no link list */
head.textContent='Mağaza bağlantısıyla arama';var bot=box.dataset.bot,tip=el('p','','Bağlantıyla aramayı Telegram botumuz yapar: bağlantıyı bota yapıştır, o ürünü takip ediyorsak bütün mağazalardaki fiyatını ve geçmişini gösterir. Bağlantıyı kaydetmeyiz. Burada ürünün adını yazarak da arayabilirsin.');
box.appendChild(tip);if(bot){var go=el('a','btn','Botu Telegram’da aç');go.href='https://t.me/'+bot;go.rel='noopener';box.appendChild(go)}}
else load(src).then(function(items){var hits=search(items,q),extra=also(items,q,hits),later={};hits.slice(hits.first).forEach(function(it){later[it.h]=1});
function inRange(it){return it.v>0&&(!mn||it.v>=mn*100)&&(!mx||it.v<=mx*100)}
if(mn||mx){hits=hits.filter(inRange);extra.forEach(function(g){g.items=g.items.filter(inRange)});extra=extra.filter(function(g){return g.items.length})}
function link(alt){return 'arama?q='+encodeURIComponent(q)+(alt?'&alt='+alt:'')+(mn?'&min='+mn:'')+(mx?'&max='+mx:'')}
/* 0.89.0: sorting reorders inside a tier only; the category the query names stays first (owner: "çay" never puts tea makers above tea) */
var sel=el('select');sel.id='sort';[['','Önerilen'],['cheap','En düşük fiyat'],['dear','En yüksek fiyat'],['reviews','En çok değerlendirilen']].forEach(function(o){var x=el('option','',o[1]);x.value=o[0];sel.appendChild(x)});
sel.value=mn||mx?'cheap':'';sel.addEventListener('change',draw);
function key(it){var s=sel.value;return s==='cheap'?(it.v||1e15):s==='dear'?-(it.v||0):s==='reviews'?-(it.rc||0):0}
function ordered(list){return list.map(function(it,i){return [later[it.h]?1:0,key(it),i,it]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]||a[2]-b[2]}).map(function(x){return x[3]})}
function grid(list,n){var g=el('div','grid');ordered(list).slice(0,n).forEach(function(it){g.appendChild(card(it,''))});return g}
function draw(){box.innerHTML='';var groups={},order=[];
if(mn||mx){var off=el('a','chip','× Fiyat sınırını kaldır');off.href='arama?q='+encodeURIComponent(q)+(only?'&alt='+only:'');box.appendChild(off)}
hits.forEach(function(it){var k=it.a;if(!groups[k]){groups[k]={m:it.m,l:it.l,k:it.k,a:it.a,t:later[it.h]?1:0,items:[]};order.push(k)}groups[k].items.push(it)});
order.sort(function(x,y){return groups[x].t-groups[y].t||groups[y].items.length-groups[x].items.length});
if(!hits.length&&!extra.length){head.textContent='"'+q+'"'+rng+' için ürün bulunamadı.';return}
var bar=el('div','filters'),lab=el('label','note','Sırala');lab.htmlFor='sort';bar.appendChild(el('span'));bar.lastChild.style.marginLeft='auto';bar.appendChild(lab);bar.appendChild(sel);
var note=el('p','note','"Önerilen" sırası: önce aradığın kategorideki ürünler, sonra aradığın kelimelere en iyi uyanlar. Başka bir sıralama da bu gruplar içinde sıralar. Mağazalar ya da markalar sıra için ödeme yapmaz; ortaklık sırayı etkilemez.');
if(only&&groups[only]){var g=groups[only];head.textContent='"'+q+'" · '+g.m+' › '+g.l+rng+' ('+g.items.length+')';
var back=el('a','chip','← Tüm sonuçlar');back.href=link('');box.appendChild(back);box.appendChild(bar);box.appendChild(note);box.appendChild(grid(g.items,120));return}
head.textContent=hits.length?'"'+q+'"'+rng+' için '+hits.length+' ürün, '+order.length+' kategoride':'"'+q+'"'+rng+' için doğrudan ürün bulunamadı.';
if(hits.length){var chips=el('div','filters');order.forEach(function(k){var g=groups[k],c=el('a','chip');c.href=link(k);c.textContent=g.l+' ';c.appendChild(el('span','cnt',String(g.items.length)));chips.appendChild(c)});box.appendChild(chips);
box.appendChild(bar);box.appendChild(note);box.appendChild(el('h2','','En uygun sonuçlar'));box.appendChild(grid(hits,8));
if(order.length>1){box.appendChild(el('h2','','Kategorilere göre'));order.forEach(function(k){var g=groups[k],sec=el('section','group'),h=el('h3','',g.m+' › '+g.l+' ');h.appendChild(el('span','cnt',g.items.length+' ürün'));
var more=el('a','',' Tümünü gör →');more.href=link(k);h.appendChild(more);sec.appendChild(h);sec.appendChild(grid(g.items,4));box.appendChild(sec)})}}
if(extra.length){box.appendChild(el('h2','','Bunlar da ilgini çekebilir'));extra.forEach(function(x){var sec=el('section','group also'),h=el('h3','',x.label+' ');h.appendChild(el('span','cnt',x.items.length+' ürün'));
var more=el('a','',' Tümünü gör →');more.href='arama?q='+encodeURIComponent(x.q)+(mn?'&min='+mn:'')+(mx?'&max='+mx:'');h.appendChild(more);sec.appendChild(h);sec.appendChild(grid(x.items,4));box.appendChild(sec)})}}
draw();
}).catch(function(){document.getElementById('qhead').textContent='Arama dizini yüklenemedi.'})}
/* suggestions while typing (all pages) */
if(input&&form){var ac=el('div','ac');ac.hidden=true;form.appendChild(ac);var timer=null;
function show(){var q=input.value.trim();if(q.length<2){ac.hidden=true;return}load(src).then(function(items){var hits=search(items,q),seen={},cats=[];
if(!hits.length)also(items,q,hits).forEach(function(g){hits=hits.concat(g.items)});   /* 0.89.0: "kettle" with no direct hit */
hits.forEach(function(it){if(!seen[it.a]&&cats.length<3){seen[it.a]=1;cats.push(it)}});ac.innerHTML='';
cats.forEach(function(it){var a=el('a','acat');a.href=root+'kategori/'+it.k+'/'+it.a+'';a.textContent=it.m+' › '+it.l;ac.appendChild(a)});
hits.slice(0,6).forEach(function(it){var a=el('a','aprod');a.href=root+it.h;a.appendChild(el('span','',it.n));a.appendChild(el('b','',it.p));ac.appendChild(a)});
if(hits.length){var all=el('a','aall','"'+q+'" için '+hits.length+' sonucun tümü →');all.href=root+'arama?q='+encodeURIComponent(q);ac.appendChild(all)}
ac.hidden=!hits.length})}
input.setAttribute('autocomplete','off');input.addEventListener('input',function(){clearTimeout(timer);timer=setTimeout(show,150)});
input.addEventListener('focus',function(){load(src);show()});input.addEventListener('blur',function(){setTimeout(function(){ac.hidden=true},200)});
input.addEventListener('keydown',function(e){if(e.key==='Escape')ac.hidden=true})}
/* 0.53.0 Kapador asistanı (yapılacaklar 7, ikinci sürüm): a chat box on every page that answers from our own catalogue
   (katalog.json) and our own site facts (asistan.json), in the visitor's browser. It understands free sentences: words
   that match no product are ignored ("arıyorum", "peki"), Turkish endings are tried ("işlemciler" = işlemci), a follow-up
   keeps the last product ("peki 18 bin üstü var mı?"), and questions about the site (takip listesi, alarm, Telegram,
   Instagram, WhatsApp, kargo, üyelik, mağazalar…) get a short answer with a link. Nothing the visitor types leaves the
   browser: no server, no AI service, no log. 0.55.0: the Telegram bot uses the same rules in Python (app/bot_assistant.py);
   change both together. */
(function(){
var form=document.querySelector('form.search'),S=window.kapisSmart;if(!form||!S||document.querySelector('.kbot'))return;var root=form.dataset.root||'';
var FILLER={sen:1,ben:1,senin:1,benim:1,siz:1,biz:1,anlat:1,ye:1,ya:1,yapan:1,yapiyor:1,hediye:1,hediyelik:1,annem:1,babam:1,esim:1,kardesim:1,cocugum:1,ogrenci:1,ogrenciyim:1,toplayacagim:1,toplamak:1,alacagim:1,olsun:1,tl:1,lira:1,en:1,kac:1,para:1,fiyat:1,fiyati:1,fiyatlari:1,fiyatlar:1,nerede:1,bul:1,bulur:1,oner:1,onerir:1,onerin:1,oneri:1,
istiyorum:1,istiyom:1,ariyorum:1,ariyom:1,aramak:1,bakiyorum:1,lazim:1,almak:1,alacagim:1,bana:1,bir:1,icin:1,ile:1,ve:1,veya:1,mi:1,mu:1,
misin:1,musun:1,ne:1,kadar:1,var:1,yok:1,alti:1,altinda:1,ustu:1,uzeri:1,uzerinde:1,uzerindeki:1,arasi:1,arasinda:1,den:1,dan:1,olan:1,
urun:1,urunler:1,urunleri:1,goster:1,listele:1,hangi:1,iyi:1,uygun:1,bin:1,max:1,maks:1,peki:1,ya:1,de:1,da:1,daha:1,acaba:1,lutfen:1,
merhaba:1,selam:1,simdi:1,su:1,bu:1,o:1,tane:1,adet:1,model:1,modeli:1,tavsiye:1,mevcut:1,olur:1,olabilir:1,ucuz:1,ucuzu:1,pahali:1,
pahalisi:1,uygunu:1,ucuzlu:1,indirim:1,indirimli:1,indirimde:1,dusen:1,dusenler:1,dusmus:1,ucuzlayan:1,ucuzladi:1,ucuzlamis:1,bugun:1,neler:1,nedir:1,sey:1,
performans:1,performansli:1,performansa:1,fp:1,olarak:1,dusunursek:1,hangisi:1,uyumlu:1,uyum:1,elimdeki:1,elimde:1,bendeki:1,bende:1,kullandigim:1,evdeki:1,sahip:1,oldugum:1};
/* 0.58.0: "elimdeki 5080'e uygun işlemci" names a product the visitor owns; it is not searched and we say we cannot compare fit or performance */
var OWNC={elimdeki:1,elimde:1,bendeki:1,bende:1,kullandigim:1,evdeki:1,sahip:1},OWNSTOP={var:1,icin:1,ile:1,uygun:1,uyumlu:1,en:1,hangi:1,hangisi:1,ne:1,ama:1,ve:1,olur:1,model:1,oldugum:1,mi:1,ki:1,e:1,a:1,ye:1,ya:1};
var ACCQ=/(^|\s)(kilif\w*|kapak\w*|sarj\w*|kablo\w*|adaptor\w*|koruyucu\w*|stand\w*|tutucu\w*|canta\w*|aksesuar\w*|kordon\w*|kayis\w*|film\w*|pil\w*|batarya\w*|toner\w*|kartus\w*|filtre\w*)(\s|$)/;
var NOTE_FIT='Elindeki ürünle uyumu ya da performansı kıyaslayamıyorum; liste elindeki ürünü hesaba katmıyor. Bilgisayar parçalarında Kendin Topla sayfası yalnızca birbirine uyan parçaları gösterir.';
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
function link(text,href){var a=el('a','',text);a.href=/^(https?|mailto):/.test(href)?href:root+href;if(/^https?:/.test(href)){a.target='_blank';a.rel='noopener'}return a}
function tl(k){return Math.round(k/100).toLocaleString('tr-TR')+' TL'}
function num(s){return parseFloat(String(s).replace(/\./g,'').replace(',','.'))}
var info={stores:[],bot:'',mains:[]};var infoLoad=null;
/* 0.132.0: buying questions and product facts (app/know_how.py) come with the first question, not with every page */
var K=null,KL=null,FACT={},MON=null;
function loadKnow(){if(!KL)KL=new Promise(function(ok){var s=document.createElement('script');s.src=root+'assets/bilgi.js?v=1333';s.onload=function(){K=window.kapisKnow||null;ok()};s.onerror=function(){ok()};document.head.appendChild(s)});return KL}
function getJson(path){return fetch(root+path).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
function getFacts(a){return a in FACT?Promise.resolve():getJson('assets/ozellik/'+a+'.json').then(function(d){FACT[a]=d})}
function getMonth(){return MON?Promise.resolve():getJson('assets/fiyat30.json').then(function(d){MON=d||{}})}
function loadInfo(){if(!infoLoad)infoLoad=fetch(root+'assets/asistan.json').then(function(r){return r.json()}).then(function(d){info=d;return d}).catch(function(){return info});return infoLoad}

/* ---- the catalogue's own words: a query word counts only if some product word starts with it ---- */
var vocab=null;
var vocabItems=[];
function buildVocab(items){vocabItems=items;var seen={};items.forEach(function(it){if(!it._w)it._w=words(it.n+' '+it.b+' '+it.l+' '+it.m);var j=fold(it.n).replace(/(\d)\.(\d{3})\b/g,'$1$2').match(/\d+\s*(tb|gb|mb|hz|w|mah|inc|inch|mm|cm|lt|l|kg|ml)\b/g);if(j)j.forEach(function(x){it._w.push(x.replace(/\s+/g,''))});if(/\bm\.?2\b/.test(fold(it.n)))it._w.push('m2');it._w.forEach(function(w){seen[w]=1})});vocab=Object.keys(seen).sort()}
function known(w){if(w.length<2)return false;var lo=0,hi=vocab.length;while(lo<hi){var mid=(lo+hi)>>1;if(vocab[mid]<w)lo=mid+1;else hi=mid}return lo<vocab.length&&(w.length<3?vocab[lo]===w:vocab[lo].indexOf(w)===0)}   /* 0.85.0: "sa" is not the start of "saat" */
function stem(w){var c=[w];SUFFIX.forEach(function(s){if(w.length>s.length+2&&w.slice(-s.length)===s)c.push(w.slice(0,-s.length))});for(var i=0;i<c.length;i++)if(catVocab.indexOf(c[i])>=0)return c[i];for(i=0;i<c.length;i++)if(known(c[i]))return c[i];return ''}

/* ---- site questions ---- */
var FAQ=[
 {k:['takip listesi','takip liste','takip listem','listeme','favori','kaydet','takibe','takip et','izlemek'],a:function(){return ['Bir ürünü takibe almak için ürün sayfasındaki ☆ Takip listeme ekle düğmesine bas. Üyelik gerekmez; liste yalnızca bu cihazdaki tarayıcında durur ve bize gönderilmez.',['★ Takip listem','takip-listem']]}},
 {k:['alarm','haber ver','bildirim','dusunce','duserse','hatirlat','uyari'],a:function(){return info.bot?['Ürün sayfasındaki 🔔 Fiyatı düşünce Telegram’dan haber ver düğmesine bas. Telegram botumuz açılır, hedef fiyatı tek dokunuşla seçersin; fiyat o hedefe inince sana bir kez mesaj gelir. Üyelik gerekmez.',['Telegram botunu aç','https://t.me/'+info.bot]]:['Doğrulanmış fırsatları anında almak için Telegram kanalımıza katılabilirsin; tek tek ürün alarmı şu an kapalı.',['Telegram kanalı','https://t.me/kapadortr']]}},
 {k:['telegram','kanal'],a:function(){return ['Telegram kanalımız @kapadortr: doğruladığımız fırsatlar paylaşımdan hemen önce stok, kargo ve satıcı kontrolüyle anında orada. Katılmak ücretsiz.',['t.me/kapadortr','https://t.me/kapadortr']]}},
 {k:['instagram','insta'],a:function(){return ['Instagram’da da @kapistr hesabındayız; doğrulanmış fırsatların bir kısmı orada da paylaşılır.',['instagram.com/kapistr','https://www.instagram.com/kapistr/']]}},
 {k:['whatsapp','watsap','vatsap','wp'],a:function(){return ['WhatsApp kanalımız var: Kapış | İndirim ve Fırsatlar. Takip et dersen doğrulanmış fırsatlar WhatsApp’ın Güncellemeler sekmesine gelir; numaran kimseye görünmez. Bir ürünü arkadaşına göndermek için ürün sayfasındaki Paylaş › WhatsApp düğmesi de var.',['WhatsApp kanalı','https://whatsapp.com/channel/0029VbDfZeT3QxRvjDtQct0E']]}},
 {k:['gercek mi','indirimler gercek','indirim gercek','sahte mi','dogru mu','nasil dogrul','dogruluyor','dogrulama','dogrulanmis','guvenilir','guven','sahte','gercek indirim','gercekten indirim'],a:function(){return ['İndirimi mağazanın yazdığı “eski fiyata” göre değil, aynı satıcıda son 10 günde gördüğümüz en düşük fiyata göre hesaplarız. Paylaşmadan hemen önce stok, kargo dâhil toplam, satıcı ve model kontrol edilir; başka mağaza daha ucuzsa paylaşmayız.',['Nasıl doğruluyoruz?','nasil-dogruluyoruz']]}},
 {k:['grafik','fiyat gecmis','gecmis fiyat','gecmisi'],a:function(){return ['Her ürün sayfasında kendi okumalarımızla çizilmiş fiyat grafiği var: her günün en düşük fiyatı, mağaza mağaza çizgiler, dönemin en yüksek ve en düşük fiyatı. Fareyle ya da parmakla gezinince o günün fiyatı görünür.']}},
 {k:['taksit','taksitli','vade'],a:function(){return ['Taksit sayısını ve vade farkını mağazalardan toplamıyoruz; ödeme adımında mağazanın kendi sitesinde görünür. Bir ürün ya da tutar yazarsan aylığını hesaplarım, örneğin “rtx 5060 9 taksitle ayda ne kadar”.']}},
 {k:['kargo','kargo dahil','kargo ucret','kargo haric','kargo bedava'],a:function(){return ['Gösterdiğimiz fiyatlar kargo dâhil toplamdır. Mağaza kargo ücretini göstermiyorsa fiyatın yanında “+ kargo” yazar.']}},
 {k:['satin al','siparis','siparisim','kargom nerede','kargo takip','iade','odeme','sepet','kargom','garanti','fatura'],a:function(){return ['Biz satıcı değiliz: satın alma, ödeme, kargo, iade ve garanti ürünü satan mağazanın kendi sitesinde yapılır. Ürün sayfasındaki mağaza bağlantısı seni doğrudan o sayfaya götürür.']}},
 {k:['uyelik','uye ol','kayit ol','giris yap','sifre','cerez','gizlilik','kisisel veri','verilerim'],a:function(){return ['Kapador’da üyelik, giriş ya da çerez yok. Arama, filtreler ve bu asistan yalnızca senin tarayıcında çalışır; yazdıkların bir yere gönderilmez.',['Gizlilik','gizlilik']]}},
 {k:['ucretsiz','ucret','parali','abonelik'],a:function(){return ['Kapador tamamen ücretsiz: site, Telegram kanalı ve fiyat alarmı için hiçbir ücret ya da üyelik yok.']}},
 {k:['hangi magaza','magazalar','magazalari','hangi site','siteler'],a:function(){return [info.stores.length?'Şu an fiyatlarını okuduğumuz mağazalar: '+info.stores.join(', ')+'. Liste zamanla genişliyor.':'Türkiye’deki büyük teknoloji ve pazaryeri mağazalarının fiyatlarını okuyoruz; liste zamanla genişliyor.']}},
 {k:['guncel','ne siklik','ne zaman guncel','yenileni','yenilenir','yenilenme','son okuma'],a:function(){return ['Fiyatları gün boyunca okuruz; ürün sayfasında her mağazanın son okuma saati yazar. Son 60 dakikada okunan fiyat “güncel” sayılır. Satın almadan önce mağaza sayfasındaki fiyata bakmanı öneririz.']}},
 {k:['iletisim','ulas','hata','yanlis','sikayet','oneri','geri bildirim'],a:function(){return info.mail?['Bir hata görürsen ya da önerin varsa '+info.mail+' adresine yazabilirsin; kontrol edip düzeltiriz.',['E-posta yaz','mailto:'+info.mail]]:['Bir hata görürsen ya da önerin varsa Telegram kanalımız üzerinden yazabilirsin; kontrol edip düzeltiriz.',['Telegram kanalı','https://t.me/kapadortr']]}},
 {k:['is birligi','isbirligi','reklam','ortaklik','sponsor','magaza sahibi'],a:function(){return ['Mağazalar ve iş ortakları için bilgiler ayrı bir sayfada.',['Mağazalar ve iş ortakları için','is-ortakligi']]}},
 {k:['kimsiniz','kapis nedir','kapis ne','kapador nedir','kapador ne','hakkinda','ne ise yarar','bu site'],a:function(){return ['Kapador, gerçek indirimleri bulmak için kurulmuş bağımsız bir fiyat takip projesi. Mağaza fiyatlarını sürekli okur, kendi fiyat geçmişimizle doğruladığımız fırsatları paylaşırız.',['Hakkımızda','hakkimizda']]}},
 {k:['kategori'],a:function(){return [info.mains&&info.mains.length?'Kategoriler: '+info.mains.join(', ')+'. Üstteki ☰ Kategoriler menüsünden hepsine ulaşabilirsin.':'Üstteki ☰ Kategoriler menüsünden bütün kategorilere ulaşabilirsin.']}},
 {k:['firsatlar','dogrulanmis firsat','paylasilan'],a:function(){return ['Telegram ve Instagram’da paylaştığımız, paylaşımdan hemen önce kontrol edilmiş fırsatların hepsi Fırsatlar sayfasında.',['Doğrulanmış fırsatlar','firsatlar']]}},
 {k:['yardim','neler yapabilir','ne yapabilir','nasil kullan','ne sorabilir'],a:function(){return ['Ürün, marka ya da kategori sorabilirsin. En ucuzu, en çok satanı, en yüksek puanlıyı ya da fiyat/performansı en iyi olanı bulurum; indirim, taksit ve fiyat farkı hesaplarım. Sitemiz hakkında da sorabilirsin.']}},
 {k:['merhaba','selam','iyi gunler','gunaydin','iyi aksamlar','nasilsin','hey'],a:function(){return ['Merhabalar! Nasıl yardımcı olabilirim? Bir ürün, marka ya da kategori yazabilir, sitemiz hakkında soru sorabilirsin.']}},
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
var rank=S.kinds(t),many=S.pieces(t);t=S.strip(t).replace(/\d+(?:[.,]\d+)?\s*(?:litre|lt)\w*\s+(?:ve\s+)?(?:ust|uzer|alt|kadar)\w*/g,' ').replace(/\bdisk(?:li)?\s+surum\w*/g,' ').replace(/(\d|bin)\s*(?:tl|lira)(?:lik|ya|ye|yi)\b/g,'$1 tl').replace(/\boyun\s+(?=(bilgisayar|laptop|notebook|pc))/g,'oyuncu ');if(many)t=t.replace(/\d{1,2}\s*(tane|adet|tanesi)(?=\s|$|[?.!,])/,' ');
t=t.replace(/(\d+(?:[.,]\d+)?)\s*-\s*(\d+(?:[.,]\d+)?)\s*bin\b/g,function(_,a,b){return Math.round(num(a)*1000)+'-'+Math.round(num(b)*1000)+' tl'});
t=t.replace(/(\d+)\s*-\s*(\d+)\s*k\b/g,function(_,a,b){return (+a*1000)+'-'+(+b*1000)+' tl'}).replace(/(\d{2,})\s*k\b/g,function(_,n){return (+n*1000)+' tl'});
t=t.replace(/(\d+(?:[.,]\d+)?)\s*bin(?:i|e|den|in|lik)?\b/g,function(_,n){return Math.round(num(n)*1000)+' tl'});
var N='(\\d[\\d.,]*)\\s*(?:tl|lira|try)?\\s*';
function cut(re){var x=t.match(re);if(x)t=t.replace(x[0],' ');return x}
if((m=cut(new RegExp('butce\\w*\\s*(?:\\w+\\s+)?'+N)))||(m=cut(new RegExp(N+'(?:\\w+\\s+)?butce\\w*'))))hi=num(m[1]);
else if((m=cut(new RegExp(N+'(?:-|ile|ila|ve)\\s*'+N+'(?:aras\\w*)?')))&&num(m[2])>num(m[1])){lo=num(m[1]);hi=num(m[2])}
else if((m=cut(new RegExp(N+'(?:civar|yaklasik|band|dolay|cevre|seviye|gibi)\\w*')))||(m=cut(new RegExp('(?:yaklasik|ortalama|civari)\\s*'+N))))near=num(m[1]);
else{if((m=cut(new RegExp(N+'(?:alt|asag|dusuk|(?:[dt][ae]n\\s+)?(?:ucuz|az)|[ey]?[ae]?\\s*kadar|max|gecme)\\w*'))))hi=num(m[1]);
if((m=cut(new RegExp(N+'(?:ust|uzer|yukari|yuksek|(?:[dt][ae]n\\s+)?(?:fazla|pahali|cok)|min)\\w*'))))lo=num(m[1]);
if(!lo&&!hi&&(m=cut(/(\d[\d.,]*)\s*(?:tl|lira|try)\b/)))near=num(m[1])}
var drop=/(dusen|dusmus|dustu|indirim|ucuzlayan|ucuzlamis|ucuzladi)/.test(t);
var cheaper=/daha\s+(ucuz|uygun|hesapli)/.test(t),pricier=/daha\s+(pahali|iyi|ust)/.test(t);
var order=/(en\s+pahali|daha\s+pahali|pahalisi)/.test(t)?-1:(/(en\s+(ucuz|uygun|hesapli)|daha\s+(ucuz|uygun)|uygun\s+fiyat|\bucuz\b|\bucuzu\b|ekonomik|hesapli|butce\s+dostu)/.test(t)?1:0);
/* the visitor's own spelling, to answer in Turkish ("işlemci", not "islemci") */
var orig={};String(text).split(/[\s,.;:!?()"'’]+/).forEach(function(o){var f=fold(o).replace(/[^a-z0-9]/g,'');if(f&&!orig[f])orig[f]=o.toLocaleLowerCase('tr')});
var q=[],shown=[],ignored=[];
t=t.replace(/(\d+)\s*(tb|gb|mb|hz|w|mah|inc|inch|mm|cm|lt|kg|ml)\b/g,'$1$2').replace(/\bm\s?[.]?\s?2\b/g,'m2').replace(/\b(1440p|w?qhd)\b/g,'2k').replace(/\b(2160p|uhd)\b/g,'4k').replace(/\b1080p\b/g,'fhd');
var fit=owned(t.split(/[^a-z0-9]+/).filter(Boolean));
t.split(/[^a-z0-9]+/).filter(Boolean).forEach(function(w){if(fit.own[w]||FILLER[w]||/^(tl|lira|try)$/.test(w))return;
 if(/^masa(si|lar|lari|sini)?$/.test(w)){ignored.push(orig[w]||w);return}   /* a desk is not the start of "masaüstü bilgisayar" */
 if(/^\d+$/.test(w)&&w.length<2)return;
 var s=SYNW[w]&&SYNW[w]!==w?SYNW[w]:stem(w);if(s&&FILLER[s])return
 if(s){q.push(s);shown.push(orig[w]||w)}else ignored.push(orig[w]||w)});
if(fit.fit&&!/(^|\s)(en\s+ucuz|ucuz\w*)(\s|$)/.test(t))order=0;   /* "en uygun model" means the best match here, not the cheapest */
return {t:t,q:q.join(' '),shown:shown.join(' '),lo:lo*100,hi:hi*100,near:near*100,drop:drop,order:order,cheaper:cheaper,pricier:pricier,cue:CUE.test(t),ignored:ignored,fit:fit.fit,rank:fit.fit?[]:rank,many:/(^|\s)(kac|kadar|toplam\w*|tutar\w*|eder)(\s|$|[?.!,])/.test(fold(text))?many:0}}

/* ---- conversation ---- */
var btn=el('button','kbot');btn.type='button';btn.setAttribute('aria-label','Kapador asistanını aç');btn.innerHTML='<span class="kbot-ico" aria-hidden="true"></span><span>Asistan</span>';
var panel=el('section','kbot-panel');panel.hidden=true;panel.setAttribute('aria-label','Kapador asistanı');panel.setAttribute('role','dialog');
var head=el('div','kbot-head');var brand=el('div','kbot-brand');brand.appendChild(el('span','kbot-logo','K'));var hb=el('div');hb.appendChild(el('b','','Kapador asistanı'));hb.appendChild(el('small','','Ürün, fiyat ve site hakkında sor'));brand.appendChild(hb);head.appendChild(brand);
var close=el('button','kbot-x','×');close.type='button';close.setAttribute('aria-label','Kapat');head.appendChild(close);
var log=el('div','kbot-log');log.setAttribute('aria-live','polite');var chips=el('div','kbot-chips');
var f=el('form','kbot-form');var inp=el('input');inp.type='text';inp.placeholder='Bir şey sor…';inp.setAttribute('aria-label','Asistana yaz');inp.autocomplete='off';inp.maxLength=200;
var send=el('button','kbot-send');send.type='submit';send.setAttribute('aria-label','Gönder');send.innerHTML='<span aria-hidden="true">➤</span>';f.appendChild(inp);f.appendChild(send);
panel.appendChild(head);panel.appendChild(log);panel.appendChild(chips);panel.appendChild(f);document.body.appendChild(btn);document.body.appendChild(panel);
function bubble(who){var row=el('div','kbot-row '+who);if(who==='bot')row.appendChild(el('span','kbot-av','K'));var b=el('div','kbot-msg');row.appendChild(b);log.appendChild(row);log.scrollTop=log.scrollHeight;return b}
function text(b,s){b.appendChild(el('p','',s))}
function product(it,kind,said){var a=el('a','kbot-card');a.href=root+it.h;var pic=el('span','kbot-pic');if(it.i){var im=el('img');im.src=root+it.i;im.alt='';im.loading='lazy';pic.appendChild(im)}else pic.appendChild(el('b','',(it.b||'?').slice(0,2)));
a.appendChild(pic);var body=el('span','kbot-cb');body.appendChild(el('span','kbot-name',it.n));var meta=el('span','kbot-meta');meta.appendChild(el('b','',it.p));
if(it.c<0)meta.appendChild(el('span','kbot-drop','▼ %'+Math.abs(it.c)+' bugün'));meta.appendChild(el('span','',it.s+' mağaza'));body.appendChild(meta);var why=said||S.line(it,kind);if(why)body.appendChild(el('span','kbot-why',why));a.appendChild(body);return a}
var seen=[];function products(b,list,more,kind,said){if(list.length>1)seen=list.slice(0,5);var box=el('div','kbot-cards');list.forEach(function(it){box.appendChild(product(it,kind,said&&said[it.id]))});b.appendChild(box);if(more){var a=link(more[0],more[1]);a.className='kbot-all';b.appendChild(a)}}
/* 0.133.3: "256 gb olan" after "iphone 17" keeps the iPhone; a new size or colour takes the place of the old one */
var UNIT=/^\d+(gb|tb|inc|hz|kg|lt|mah)$/,HUE=/^(siyah|beyaz|mavi|kirmizi|yesil|pembe|mor|gri|gumus|altin|sari|turuncu|bej|lacivert)$/;
function cutShown(l,comb){var c=words(comb),o=words(l.q).filter(function(w){return c.indexOf(w)<0});return String(l.shown).split(' ').filter(function(w){return o.indexOf(words(w)[0])<0}).join(' ')}
function trait(old,q){var n=words(q);if(!n.length||!n.every(function(w){return UNIT.test(w)||HUE.test(w)}))return '';
 return words(old).filter(function(w){var u=w.match(UNIT);return !(u&&n.some(function(x){var y=x.match(UNIT);return y&&y[1]===u[1]})||HUE.test(w)&&n.some(function(x){return HUE.test(x)}))}).concat(n).join(' ')}
function limitText(p){return p.near?'yaklaşık '+tl(p.near):(p.lo&&p.hi)?tl(p.lo)+'–'+tl(p.hi)+' arası':(p.hi?tl(p.hi)+' ve altı':(p.lo?tl(p.lo)+' ve üstü':''))}
function priced(list,p){var lo=p.lo,hi=p.hi;if(p.near){lo=Math.round(p.near*0.85);hi=Math.round(p.near*1.15)}
if(lo)list=list.filter(function(it){return it.v>=lo});if(hi)list=list.filter(function(it){return it.v<=hi});return list}
function answer(raw){var me=bubble('me');me.textContent=raw;var b=bubble('bot');b.classList.add('typing');b.appendChild(el('span','kbot-dots'));
Promise.all([window.kapisCatalogue(),loadInfo(),loadKnow()]).then(function(r){var items=r[0];if(!vocab)buildVocab(items);
if(!catVocab){var cw={};items.forEach(function(it){words(it.l).forEach(function(w){cw[w]=1})});catVocab=Object.keys(cw)}
var w=null,o=ordinal(raw);if(o){keep(o.it);raw=o.rest}try{w=plan(raw,items)}catch(e){w=null}if(o&&!w)w={k:'price',it:o.it};
return Promise.all([w&&w.leaf?getFacts(w.leaf):0,w&&w.month?getMonth():0]).then(function(){return [items,w]})}).then(function(r){var items=r[0],w=r[1];
setTimeout(function(){b.classList.remove('typing');b.textContent='';if(!w||!tell(b,w))reply(b,raw,items);log.scrollTop=Math.max(0,me.parentNode.offsetTop-log.offsetTop-8)},250)   /* the question and the start of its answer */}).catch(function(){b.classList.remove('typing');b.textContent='Ürün listesi yüklenemedi; üstteki arama kutusunu kullanabilirsin.'})}
function more(b,label,href){var a=link(label,href);a.className='kbot-all';b.appendChild(a)}
var leaves=null;
function initLeaves(){if(!leaves){var seen={};leaves=[];vocabItems.forEach(function(it){if(!seen[it.l]){seen[it.l]=1;leaves.push({l:it.l,w:words(it.l).filter(function(w){return w!=='ve'})})}})}}
function fullLeaf(qw){initLeaves();var has=function(w){return qw.some(function(q){return w===q||q.length>2&&(w.indexOf(q)===0||q.indexOf(w)===0&&(!window.kapisNames||window.kapisNames(w,q)))})};var best=null;leaves.forEach(function(x){if(x.w.every(has)&&(!best||x.w.length>best.w.length))best=x});return best}
function bestLeaf(qw){initLeaves();
 var has=function(w){return qw.some(function(q){return w===q||q.length>2&&(w.indexOf(q)===0||q.indexOf(w)===0&&(!window.kapisNames||window.kapisNames(w,q)))})};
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
/* 0.80.0: the cheapest product of one side of "5070 ile 5060 arasındaki fark"; the category most of its matches are in */
function sideItem(all,s,leaf){var q=parse(s).q;if(!q)return null;var l=findIn(all,q).list,part;if(!l.length)return null;var n={},top=leaf||'';
 /* "7800x3d" is asked as a processor, not as the ready-built PCs that carry it in their name */
 if(!/(bilgisayar|laptop|notebook|\bpc\b|macbook)/.test(fold(s))){part=l.filter(function(it){return it.l!=='Masaüstü bilgisayar'&&it.l!=='Dizüstü bilgisayar'});if(part.length)l=part}
 if(!top)l.forEach(function(it){n[it.l]=(n[it.l]||0)+1;if(!top||n[it.l]>n[top])top=it.l});
 l=nearest(l.filter(function(it){return it.l===top}),words(q));return l.sort(function(x,y){return x.v-y.v})[0]||null}
/* 0.132.0: "iphone 17" is not the 17e, "s25" not the S25 Ultra, "rtx 5060" not the 5060 Ti: the products closest to the asked model name */
var VARIANT={ti:1,'super':1,xt:1,xtx:1,gre:1,pro:1,max:1,ultra:1,plus:1,fe:1,mini:1,lite:1,air:1,edge:1};
function nearest(l,qw){var best=99,out=[];l.forEach(function(it){var f=fold(it.n),n=words(it.n),s=(n.indexOf('yenilenmis')>=0&&qw.indexOf('yenilenmis')<0?1:0)+(['uyumlu','portal','remote'].some(function(w){return n.indexOf(w)>=0&&qw.indexOf(w)<0})&&/^(Oyun konsolu|Akıllı telefon|Akıllı saat|Tablet)$/.test(it.l)?1:0);qw.forEach(function(w){if(catWord(w))return;var i=n.indexOf(w);if(i<0)s+=2;else if(/[0-9]/.test(w)&&(VARIANT[n[i+1]]&&qw.indexOf(n[i+1])<0||f.indexOf(w+'+')>=0))s+=1});
 if(s<best){best=s;out=[]}if(s===best)out.push(it)});return out}
/* 0.133.1: "rtx 4070" is not on our list: say so instead of answering for another card. The model numbers of a question, and who carries one */
function models(s){return words(s).filter(function(w){return /^ps[1-4]$/.test(w)||/^[a-z]{0,3}[0-9]{2,5}[a-z]{0,3}$/.test(w)&&!/[0-9](gb|tb|hz|kg|lt|l|w|mp|mah|inc|bin|tl|p)$/.test(w)&&!catWord(w)})}
function carries(w){var a=new RegExp('(^| )[a-z]*'+w.replace(/[a-z](?=[0-9])|[0-9](?=[a-z])/g,'$& ?')+'(?![0-9])');return function(it){return a.test(fold(it.n))}}
function lacks(s,it){return models(s).some(function(w){return !carries(w)(it)})}
function gone(all,s){var m=models(s),c=m.map(carries),q=words(parse(s).q).filter(function(w){return m.indexOf(w)<0&&!catWord(w)});
 return m.length>0&&!all.some(function(it){if(!c.every(function(f){return f(it)}))return false;var n=words(it.n+' '+(it.b||''));return q.every(function(w){return n.some(function(x){return x.indexOf(w)===0})})})}
/* 0.133.1: we answer with the S25 FE when the plain S25 is not on our list; say so. '' = it is the asked model */
function notQuite(s,it){var qw=words(s),n=words(it.n),f=fold(it.n);
 return / series x( |$)/.test(fold(s))&&f.indexOf('series x')<0||qw.some(function(w,k){var i=n.indexOf(qw[k-1]);return /^[1-9]$/.test(w)&&i>=0&&/^[1-9]$/.test(n[i+1]||'')&&n[i+1]!==w})||qw.some(function(w){if(!/[0-9]/.test(w)||catWord(w))return false;var i=n.indexOf(w);return i>=0?!!(VARIANT[n[i+1]]&&qw.indexOf(n[i+1])<0)||f.indexOf(w+'+')>=0:n.some(function(x){return x===w+'e'||x===w+'x'||x===w+'f'||x===w+'x3d'})})?'Listemizde tam olarak “'+s.trim()+'” yok; en yakını: '+it.n+'.':''}
/* 0.132.0: what a question is about, before anything is drawn: the files it needs are fetched first. null = the older rules answer */
function exact(all,s){var q=parse(s).q,own=words(q).filter(function(w){return !catWord(w)});if(!own.length)return null;var it=sideItem(all,s);if(!it||lacks(s,it))return null;var n=words(it.n+' '+(it.b||''));
 if(!own.every(function(w){return n.some(function(x){return x.indexOf(w)===0})}))return null;   /* "iphone 99" must not answer for another iPhone */
 return own.some(function(w){return /[0-9]/.test(w)})||findIn(all,q).list.length<=6?it:null}
function lastOne(all){return last&&last.id?all.filter(function(it){return it.id===last.id})[0]||null:null}
function pool(all,s){var p=parse(s);if(!p.q&&last&&last.q){p.q=last.q;p.cat=last.cat;if(!p.lo&&!p.hi&&!p.near){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 if(!p.q)return null;var r=findIn(all,p.q),l=priced(r.list,p);if(l.length<3||!r.label)return null;return {p:p,list:l.filter(function(it){return it.l===r.label}),label:r.label+(limitText(p)?' · '+limitText(p):'')}}
/* 0.133.3: "ilkinin emiş gücü kaç", "ikincisi ne kadar": one of the products shown last */
function ordinal(raw){var m=fold(raw).match(/^\s*(?:(?:peki|ya)\s+)?(?:(ilk)(?:i(?:nin|ni|nde)?|\s+urun\w*)|(birinci|ikinci|ucuncu|dorduncu|besinci)(?:s[iu]\w*|nin|nun|\s+urun\w*))(?=\s|$|[?.,!])/);if(!m)return null;
 var it=seen[m[1]?0:['birinci','ikinci','ucuncu','dorduncu','besinci'].indexOf(m[2])];return it?{it:it,rest:fold(raw).slice(m[0].length).replace(/^[\s?.,!]+|[\s?.,!]+$/g,'')||'ozellikleri'}:null}
function plan(raw,items){if(!K)return null;var t=fold(raw),all=items.filter(function(it){return it.v>0}),r,it,x,y;
 if(S.talk&&S.talk(t)||S.calc(t)||S.compat(t))return null;
 r=K.know(t);if(r)return {k:'know',r:r};if(S.topla(t))return null;
 var w=K.whenAsk(t);if(w!==null){it=w?exact(all,w):lastOne(all);if(it)return {k:'when',it:it,month:1,note:w?notQuite(w,it):''};if(!w)return {k:'which'};if(gone(all,w))return {k:'gone',names:[w]}}
 if(S.itemAsk(t)||S.adds(t))return null;
 r=S.sides(t);if(r){x=sideItem(all,r[0]);y=x?sideItem(all,r[1],x.l)||sideItem(all,r[1]):sideItem(all,r[1]);var off=x||y?[[r[0],x],[r[1],y]].filter(function(p){return p[1]?lacks(p[0],p[1]):gone(all,p[0])}):[];if(off.length)return {k:'gone',names:off.map(function(p){return p[0]}),it:[x,y].filter(function(it){return it&&!off.some(function(p){return p[1]===it})})[0]};
  if(x&&y&&x.id!==y.id)return {k:'two',x:x,y:y,leaf:x.a===y.a?x.a:'',note:[notQuite(r[0],x),notQuite(r[1],y)].filter(Boolean).join('\n')}}
 r=K.specAsk(t);if(r){it=r.rest?exact(all,r.rest):lastOne(all);if(it)return {k:'spec',it:it,ask:r,leaf:it.a,note:r.rest?notQuite(r.rest,it):''};if(r.rest&&gone(all,r.rest))return {k:'gone',names:[r.rest]}}
 r=K.bestAsk(t);if(r){x=pool(all,r.rest);if(x)return {k:'best',ask:r,at:x,leaf:x.list[0].a}}
 r=K.hasAsk(t);if(r){x=pool(all,r.rest);if(x)return {k:'has',ask:r,at:x,leaf:x.list[0].a}}
 /* "peki 30 bin altı" after "en güçlü ekran kartı" keeps the ranking */
 if(last&&last.ask){r=parse(raw);if(!r.q&&(r.lo||r.hi||r.near)&&!r.rank.length&&!r.order&&!r.drop&&!r.cheaper&&!r.pricier){x=pool(all,raw);if(x)return {k:last.kind,ask:last.ask,at:x,leaf:x.list[0].a}}}
 r=K.know(t,true);return r?{k:'know',r:r}:null}
function lines(b,s){s.split('\n').forEach(function(x){text(b,x)})}
function keep(it){last={q:words(it.n).slice(0,4).join(' '),shown:it.n,cat:it.l,catq:words(it.l).filter(catWord).join(' '),lo:0,hi:0,near:0,rank:[],id:it.id,min:it.v,max:it.v}}
function side(l){return ['Yan yana karşılaştır →','karsilastir?u='+l.map(function(it){return it.id}).join('-')]}
function tell(b,w){var d=w.leaf?FACT[w.leaf]:null,l,g;if(w.note)lines(b,w.note);
 if(w.k==='know'){text(b,w.r.text);if(w.r.page)more(b,w.r.label+' →',w.r.page);return true}
 if(w.k==='gone'){text(b,w.names.map(function(s){return '“'+s.trim()+'”'}).join(' ve ')+' takip ettiğimiz ürünler arasında yok; bilmediğim ürün için bir şey uydurmak istemem.'+(w.it?' Diğeri listemizde:':' Başka bir model sorabilirsin.'));if(w.it){products(b,[w.it],['Bütün özellikler ve mağazalar →',w.it.h],null);keep(w.it)}return true}
 if(w.k==='price'){text(b,w.it.n+': '+tl(w.it.v));products(b,[w.it],['Bütün özellikler ve mağazalar →',w.it.h],null);return true}
 if(w.k==='which'){text(b,'Hangi ürünü soruyorsun? Adını yazarsan son 30 günde kaçtan kaça oynadığını ve bugünkü yerini söylerim.');return true}
 if(w.k==='when'){text(b,K.whenText(w.it.n,w.it.v,MON&&MON[w.it.id]));products(b,[w.it],['Fiyat geçmişi ve mağazalar →',w.it.h],null);keep(w.it);return true}
 if(w.k==='spec'){lines(b,K.specText(w.it.n,d,w.it.id,w.ask));products(b,[w.it],['Bütün özellikler ve mağazalar →',w.it.h],null);keep(w.it);return true}
 if(w.k==='two'){lines(b,S.versus(w.x,w.y));l=d?K.differences(d,w.x.id,w.y.id):[];if(l.length){text(b,'Özellik farkları (ilk ürün / ikinci ürün):');l.forEach(function(x){text(b,'• '+x)})}
  products(b,[w.x,w.y],d&&d.p&&(d.p[w.x.id]||d.p[w.y.id])?side([w.x,w.y]):null,w.x.l==='Ekran kartı'?'fp':'');return true}
 var p=w.at.p;
 if(w.k==='best'||w.k==='has'){var row=K.askedRow(d,w.ask);if(!row)return false;
  g=w.k==='best'?K.bestPick(d,w.at.list,w.ask):K.hasPick(d,w.at.list,w.ask);
  if(!g){l=w.at.list.slice().sort(function(a,c){return (c.rc||0)-(a.rc||0)||a.v-c.v||a.id-c.id}).slice(0,5);text(b,K.fewText(w.at.label,row));products(b,l,side(l.slice(0,3)),'')}}
 if(!g){}else if(w.k==='best'){l=g.list.slice(0,5);text(b,w.at.label+' için '+w.ask.title+' olanlar; özelliğini bildiğim '+g.known+' ürünü sıraladım.'+(w.ask.note?' '+w.ask.note:''));products(b,l,side(l.slice(0,3)),'',g.why)}
 else{g=g.slice().sort(function(a,c){return p.hi||p.near?c.v-a.v||a.id-c.id:p.order===1?a.v-c.v||a.id-c.id:(c.rc||0)-(a.rc||0)||a.v-c.v||a.id-c.id});l=g.slice(0,5);
  text(b,w.at.label+' için '+w.ask.title+' '+g.length+' ürün buldum. Mağazanın yazmadığı ürünler bu sayıya girmiyor.');products(b,l,side(l.slice(0,3)),'')}
 last={q:p.q,shown:p.shown||w.at.label,cat:w.at.list[0].l,catq:words(w.at.list[0].l).filter(catWord).join(' '),lo:p.lo,hi:p.hi,near:p.near,rank:[],id:l[0].id,ask:w.ask,kind:w.k,min:Math.min.apply(null,l.map(function(it){return it.v})),max:Math.max.apply(null,l.map(function(it){return it.v}))};
 return true}
function smart(b,raw,items){var t=fold(raw),say=S.talk&&S.talk(t);if(say){text(b,say.text);if(say.page)more(b,say.label+' →',say.page);return true}
 var sum=S.calc(t);if(sum){text(b,sum);return true}
 if(S.topla(t)){var m=parse(raw),money=m.hi||m.near||m.lo;text(b,money?'Kendin Topla sayfasında '+tl(money)+' bütçeyle birbirine uyan parçalardan bir sistem önerebilirim; parçaları sonra değiştirebilirsin.':'Kendin Topla sayfasında işlemciyi seç; sonra yalnızca ona uyan anakart, bellek ve diğer parçalar görünür. Her parça için en düşük fiyatlı mağazayı gösterir, toplamı hesaplar.');
  more(b,'Kendin Topla →','topla'+(money?'?butce='+Math.round(money/100):''));return true}
 var fit=S.compat(t);if(fit){text(b,fit.text);var mb=fit.chips?S.boards(items,fit.chips):[];if(mb.length)products(b,mb,null);more(b,'Kendin Topla →','topla');return true}
 var all=items.filter(function(it){return it.v>0}),ask=S.itemAsk(t);
 if(ask){var one=ask.rest?sideItem(all,ask.rest):null;if(!one&&last&&last.id)one=all.filter(function(it){return it.id===last.id})[0];
  if(!one){text(b,'Hangi ürün ya da tutar için hesaplayayım? Örneğin “12.000 TL 6 taksit ayda ne kadar” ya da ürünün adını yazabilirsin.');return true}
  text(b,S.itemCalc(one,ask));products(b,[one],null);return true}
 var plus=S.adds(t);if(plus){var got=plus.map(function(s){return sideItem(all,s)});
  if(got.every(Boolean)){S.sumText(got,plus.map(S.pieces)).split('\n').forEach(function(s){text(b,s)});products(b,got,null);return true}}
 var two=S.sides(t);if(two){var x=sideItem(all,two[0]),y=x&&(sideItem(all,two[1],x.l)||sideItem(all,two[1]));
  if(x&&y&&x.id!==y.id){S.versus(x,y).split('\n').forEach(function(s){text(b,s)});products(b,[x,y],null,x.l==='Ekran kartı'?'fp':'');return true}}
 return false}
function reply(b,raw,items){if(smart(b,raw,items))return;var p=parse(raw);var money=!!(p.lo||p.hi||p.near);var asks=money||p.drop||p.order||p.cheaper||p.pricier||p.rank.length;var topic=money||p.rank.length?null:faq(p.t);
if(topic){var tw=[];topic.k.forEach(function(k){tw=tw.concat(k.split(' '))});
 var rest=p.q.split(' ').filter(function(w){return w&&!tw.some(function(k){return k.indexOf(w)===0||w.indexOf(k)===0})});
 if(!rest.some(catWord)&&rest.length<=1&&!(p.lo||p.hi||p.near)){var ans=topic.a();text(b,ans[0]);if(ans[1])more(b,ans[1][0],ans[1][1]);return}
 if(!rest.length){p.q='';p.shown=''}}   /* "5.1 kanal soundbar" is a product, "telegram kanalı" is a question */
/* "elimdeki 5080'e en uygun model hangisi?" after an işlemci search: the question is still about işlemci */
if(p.fit&&!p.q){if(last&&last.q){p.q=last.q;p.shown=last.shown;p.cat=last.cat;if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 else{text(b,'Elindeki ürünle uyumu ya da performansı kıyaslayamıyorum. Ne aradığını yazarsan (örn. “işlemci”, “anakart”) fiyat aralığına göre listelerim; birbirine uyan bilgisayar parçalarını Kendin Topla sayfasında seçebilirsin.');more(b,'Kendin Topla →','topla');return}}
/* follow-ups: "peki 18 bin altı?", "daha ucuzu var mı?", "apple olanlar?" continue the last product */
if(last){var newCat=p.q&&p.q.split(' ').some(catWord);
 if(newCat&&last.catq&&p.q){var comb=words(last.catq+' '+p.q),lf=fullLeaf(comb);if(lf&&lf.w.some(function(w){return words(p.q).some(function(q){return w.indexOf(q)===0})})&&lf.w.some(function(w){return words(last.catq).some(function(q){return w.indexOf(q)===0})})){newCat=false;p.cue=true}}
 if(!p.q&&(asks||p.cue)){p.q=last.q;p.shown=last.shown;p.cat=last.cat;if(!p.rank.length&&!p.order&&!p.cheaper&&!p.pricier&&!p.drop)p.rank=last.rank||[];if(!money&&!p.cheaper&&!p.pricier){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 else if(p.q&&!newCat&&last.q&&(comb=trait(last.q,p.q))){p.shown=cutShown(last,comb)+' '+p.shown;if(!search(items,comb).length){text(b,'“'+p.shown+'” için ürün bulamadım. Listemizde olmayabilir ya da mağazalar rengini, boyutunu yazmamış olabilir.');return}p.q=comb;if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 else if(p.q&&!newCat&&last.catq&&(p.cue||p.q.split(' ').length<=2)){p.q=last.catq+' '+p.q;p.shown=(last.cat||last.catq)+' · '+p.shown;if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 if(p.cheaper&&last.min){p.hi=last.min-1;p.lo=0;p.near=0;p.order=1}
 if(p.pricier&&last.max){p.lo=last.max+1;p.hi=0;p.near=0;p.order=1}}
if(p.many&&!p.rank.length&&!p.order)p.order=1;   /* "2 tane ssd kaç tutar": cheapest first */
if(!p.q&&!asks){text(b,p.ignored.length?'“'+p.ignored.join(' ')+'” ile ilgili bir ürün ya da konu bulamadım. Ürün adı, marka ya da kategori yazabilirsin; sitemiz hakkında da soru sorabilirsin.':'Ne aradığını yazar mısın? Bir ürün, marka ya da kategori adı yeter.');return}
if(!p.q&&p.rank[0]==='fp'){text(b,'Hangi ürün için bakayım? Fiyat/performansı ekran kartı, SSD, bellek, hard disk ve güç kaynağında hesaplayabiliyorum.');return}
var all=items.filter(function(it){return it.v>0}),list=all,label=p.cat||'';
if(p.q){var r=findIn(all,p.q);list=r.list;label=r.label||label;if(r.all&&(p.hi||p.near)&&priced(r.list,p).length<1)list=r.all}
if(p.q&&!p.rank.length&&!p.order&&!p.near&&!p.lo&&!p.hi&&!p.drop){var qn=words(p.q);list=list.map(function(it,i){var n=words(it.n);return {it:it,i:i,k:qn.filter(function(w){return n.some(function(x){return x.indexOf(w)===0})}).length}}).sort(function(a,c){return c.k-a.k||a.i-c.i}).map(function(x){return x.it})}
var base=list;list=priced(list,p);
if(p.drop)list=list.filter(function(it){return it.c<0}).sort(function(a,c){return a.c-c.c});
var R=null;if(p.rank.length&&list.length){R=S.rank(p.rank,list,label);list=R.list}
else if(!p.fit&&!p.order&&!p.drop&&list.length&&/(en\s+iyi|tavsiye|oner)/.test(p.t)){R=S.rank(['rated'],list,label);if(R.kind!=='rated')R=null;else list=R.list}
if(R){}else if(p.order)list=list.slice().sort(function(a,c){return p.order*(a.v-c.v)});
else if(p.near)list=list.slice().sort(function(a,c){return Math.abs(a.v-p.near)-Math.abs(c.v-p.near)});
else if(p.lo)list=list.slice().sort(function(a,c){return a.v-c.v});else if(p.hi)list=list.slice().sort(function(a,c){return c.v-a.v});
var extra=label?p.shown.replace(/^.*· /,'').split(' ').filter(function(w){var f=fold(w).replace(/[^a-z0-9]/g,'');return f&&!SYNW[f]&&!catWord(f)&&!catWord(stem(f)||'~')&&fold(label).indexOf(f)<0}).join(' '):'';
var name=label?label+(extra?' · '+extra:''):(p.shown?'“'+p.shown+'”':'');
var what=name?name+(limitText(p)?' · '+limitText(p):'')+(p.drop?' · bugün fiyatı düşen':''):(p.drop?'Bugün fiyatı düşen ürünler'+(limitText(p)?' · '+limitText(p):''):(limitText(p)?limitText(p)+' ürünler':'Ürünler'));
var catq=p.q.split(' ').filter(catWord).join(' ')||(label?words(label).filter(catWord).join(' '):'')||(last&&last.catq)||'';
if(!list.length){
 last={q:p.q,shown:p.shown,cat:label,catq:catq,lo:p.lo,hi:p.hi,near:p.near,min:0,max:0};
 if(p.q&&!base.length){text(b,'“'+p.shown+'” için ürün bulamadım. Daha genel bir kelime ya da kategori adı dene.');return}
 if(p.drop&&!money){text(b,(p.q?name+' için ':'')+'bugün belirgin bir fiyat düşüşü görmedik.');more(b,'Bugün düşenlerin hepsi →','bugun-dusenler');return}
 var target=p.near||(p.cheaper?p.hi:0)||(p.pricier?p.lo:0)||p.lo||p.hi,near=base.slice().sort(function(a,c){return Math.abs(a.v-target)-Math.abs(c.v-target)}).slice(0,3);
 var top=base.reduce(function(m,it){return it.v>m?it.v:m},0),bottom=base.reduce(function(m,it){return it.v<m?it.v:m},Infinity);
 text(b,(p.cheaper?name+' için bundan daha ucuzu yok.':p.pricier?name+' için bundan daha pahalısı yok.':what+' için ürün yok.')+(top&&(p.lo||p.near)&&!p.cheaper?' Bu üründe en yüksek fiyat '+tl(top)+'.':'')+(bottom<Infinity&&(p.hi||p.near)&&!p.pricier?' En düşük fiyat '+tl(bottom)+'.':'')+(near.length&&!p.cheaper&&!p.pricier?' En yakınları:':''));
 if(near.length&&!p.cheaper&&!p.pricier)products(b,near,null);if(p.fit)text(b,NOTE_FIT);return}
var shown=list.slice(0,5);
last={q:p.q,shown:p.shown,cat:label,catq:catq,lo:p.lo,hi:p.hi,near:p.near,rank:p.rank,id:shown[0].id,min:Math.min.apply(null,shown.map(function(it){return it.v})),max:Math.max.apply(null,shown.map(function(it){return it.v}))};
text(b,(R&&!name&&!limitText(p)?'Bütün kategorilerde '+list.length+' ürün buldum':name||!p.drop?what+' için '+list.length+' ürün buldum':'Bugün fiyatı düşen '+list.length+' ürün buldum'+(limitText(p)?' ('+limitText(p)+')':''))+(list.length>5?'; '+(R?R.title+' 5’i':p.order===1||p.cheaper?'en ucuz 5’i':p.order===-1?'en pahalı 5’i':p.near?'fiyata en yakın 5’i':'ilk 5’i')+':':':'));
if(p.many){var low=Math.min.apply(null,list.map(function(it){return it.v}));text(b,p.many+' adet, en ucuzundan: '+p.many+' × '+tl(low)+' = '+tl(p.many*low)+'.')}
if(R){if(R.note)text(b,R.note)}else if(p.fit)text(b,NOTE_FIT);
else if(/(en\s+iyi|tavsiye|oner)/.test(p.t))text(b,'Ürün kalitesini kıyaslayamıyorum; fiyatlara ve mağaza sayısına göre listeliyorum.');
/* 0.58.0: "Tümünü gör" opens the same category with the same price limit (it used to drop the limit) */
var lo2=p.near?Math.round(p.near*0.85):p.lo,hi2=p.near?Math.round(p.near*1.15):p.hi,one=list.every(function(it){return it.a===list[0].a});
var allq=label?label+(extra?' '+extra:''):(p.shown.replace(/^.*· /,'')||p.q);
var allHref='arama?q='+encodeURIComponent(allq)+(label&&one?'&alt='+list[0].a:'')+(lo2?'&min='+Math.floor(lo2/100):'')+(hi2?'&max='+Math.ceil(hi2/100):'');
products(b,shown,p.q&&list.length>5?['Tümünü gör ('+list.length+') →',allHref]:(p.drop&&!p.q?['Bugün düşenlerin hepsi →','bugun-dusenler']:null),R?R.kind:'');}
['Bugün düşenler','RTX 5060 mı RX 9060 XT mi?','40 bin altı en güçlü ekran kartı','Hazır paket mi toplama mı?','Kendin Topla','Fiyat alarmı nasıl kurulur?'].forEach(function(t){var c=el('button','',t);c.type='button';c.addEventListener('click',function(){answer(t)});chips.appendChild(c)});
var greeted=false;function open(){panel.hidden=false;btn.hidden=true;if(!greeted){greeted=true;var b=bubble('bot');text(b,'Merhabalar! Ben Kapador asistanı. Ürünler, fiyatlar ya da sitemiz hakkında bilmek istediklerini bana sorabilirsin.')}
window.kapisCatalogue();loadInfo();setTimeout(function(){inp.focus()},50)}
window.__kbotReset=function(){last=null;seen=[]};   /* starts a new conversation (used by the page's own tests) */
btn.addEventListener('click',open);close.addEventListener('click',function(){panel.hidden=true;btn.hidden=false;btn.focus()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;btn.hidden=false}});
f.addEventListener('submit',function(e){e.preventDefault();var t=inp.value.trim();if(!t)return;inp.value='';answer(t)});
})();
})();
/* 0.44.0 "Takip listem": product ids in this browser's localStorage only (key kapador.takip); nothing is sent anywhere */
(function(){var KEY='kapador.takip';
function get(){try{var l=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(l)?l:[]}catch(e){return null}}
function put(l){try{localStorage.setItem(KEY,JSON.stringify(l.slice(0,200)));return true}catch(e){return false}}
window.kapisWatch={get:get,put:put};
/* 0.134.0: how often a button is used, without the product and without a cookie; nothing when counting is off */
window.kapisCount=function(n,t){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:n,title:t,event:true})}catch(e){}};
var pc=document.getElementById('topla');if(pc)pc.addEventListener('change',function(){window.kapisCount('topla','Kendin Topla kullanıldı')},{once:true});
var b=document.querySelector('[data-watch]');if(!b||get()===null)return;var id=+b.dataset.watch;
function has(){return (get()||[]).some(function(x){return x.id===id})}
function draw(){var on=has();b.textContent=on?'★ Takip listende (çıkar)':'☆ Takip listeme ekle';b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')}
b.hidden=false;draw();
b.addEventListener('click',function(){var was=has(),l=(get()||[]).filter(function(x){return x.id!==id});
if(!was)l.unshift({id:id,p:+b.dataset.price||0,x:+b.dataset.plus||0,t:Date.now()});put(l);draw();
var n=document.getElementById('wsaid');if(!n){n=document.createElement('p');n.id='wsaid';n.className='note watchnote';n.setAttribute('role','status');b.parentNode.insertBefore(n,b)}
n.textContent=was?'Listenden çıkarıldı.':'Eklendi. Liste yalnızca bu cihazda, bu tarayıcıda durur. ';
if(!was){var s=document.querySelector('form.search'),a=document.createElement('a');a.href=(s?s.dataset.root:'')+'takip-listem';a.textContent='Listemi aç →';n.appendChild(a);window.kapisCount('takip-ekle','Takip listesine eklendi')}});})();
/* 0.95.0: on every page, the top-bar link says how many watched products are cheaper now than when they were added */
(function(){var W=window.kapisWatch,l=W&&W.get();if(!l||!l.length||!window.kapisCatalogue)return;
var links=[].slice.call(document.querySelectorAll('.topbar a[href*="takip-listem"],nav a[href*="takip-listem"]'));if(!links.length)return;
window.kapisCatalogue().then(function(items){var by={};items.forEach(function(it){by[it.id]=it});
var n=l.filter(function(w){var it=by[w.id];return it&&it.v>0&&w.p>0&&it.v<w.p}).length;
if(n)links.forEach(function(a){var s=document.createElement('b');s.className='wdrop';s.textContent=' · '+n+' düştü';a.appendChild(s);a.title='Takip listendeki '+n+' ürünün fiyatı eklediğinden beri düştü'})}).catch(function(){})})();
(function(){var box=document.getElementById('watchlist');if(!box||!window.kapisWatch)return;var W=window.kapisWatch,list=W.get();
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
if(list===null){box.textContent='Bu tarayıcı yerel depolamaya izin vermiyor (gizli sekme olabilir); takip listesi burada kullanılamıyor.';return}
/* 0.134.0: a list carried over from another device: "#ekle=12-499900.34-1000k" = product - price when added (k: plus shipping) */
var sent=/^#ekle=([0-9k.-]+)$/.exec(location.hash),inc=[];
if(sent)sent[1].split('.').slice(0,200).forEach(function(s){var m=/^([0-9]{1,9})-([0-9]{1,10})(k?)$/.exec(s);if(m&&!list.some(function(w){return w.id===+m[1]}))inc.push({id:+m[1],p:+m[2],x:m[3]?1:0,t:Date.now()})});
if(inc.length){var ask=el('div','wmove');ask.appendChild(el('p','','Öteki cihazındaki listeden '+inc.length+' ürün geldi. Bu cihazdaki listene ekleyelim mi?'));
var yes=el('button','btn','Listeme ekle');yes.type='button';yes.addEventListener('click',function(){W.put(inc.concat(W.get()||[]));location.replace(location.pathname)});ask.appendChild(yes);
box.parentNode.insertBefore(ask,box)}
else if(sent&&history.replaceState)history.replaceState(null,'',location.pathname);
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
box.appendChild(el('p','note','Değişim, ürünü eklediğin andaki sayfa fiyatına göredir. Fiyatlar kendi son okumalarımızdır.'));
var move=el('div','wmove'),mb=el('button','btn','Listeyi başka cihaza taşı'),mt=el('p','note','Bir bağlantı hazırlar; öteki cihazında açınca aynı liste oraya eklenir. Bağlantı bize gönderilmez.');mb.type='button';
mb.addEventListener('click',function(){var u=location.href.split('#')[0]+'#ekle='+(W.get()||[]).map(function(w){return w.id+'-'+(w.p||0)+(w.x?'k':'')}).join('.');
function show(){var f=el('input','');f.readOnly=true;f.value=u;f.setAttribute('aria-label','Liste bağlantısı');move.appendChild(f);f.focus();f.select();mb.disabled=true}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(function(){mt.textContent='Bağlantı kopyalandı. Kendine gönder ve öteki cihazında aç.'},show);else show()});
move.appendChild(mb);move.appendChild(mt);box.appendChild(move)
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
/* 0.44.0 price history: 7, 15, 30 days, 3 and 6 months, whole record */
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
(function(){var WAIT=2000,NEXT=450,pop=null,owner=null,timer=null,leave=null,shut=0,cache={};
function load(href){if(!cache[href])cache[href]=fetch(href).then(function(r){if(!r.ok)throw new Error('http');return r.text()}).then(function(t){
var p=new DOMParser().parseFromString(t,'text/html').querySelector('.hpanel[data-panel="30"]');if(!p)throw new Error('none');return p.innerHTML});return cache[href]}
/* 0.85.0: hide() takes only the open window away; the wait already started on the next card goes on (close() ended both, so a
   quick move from one card to the next opened nothing) */
function hide(){clearTimeout(leave);leave=null;if(pop){pop.remove();pop=null;shut=Date.now()}owner=null}
function close(){clearTimeout(timer);timer=null;[].slice.call(document.querySelectorAll('.waiting')).forEach(function(x){x.classList.remove('waiting')});hide()}
/* 0.85.0: above or below the price line, so the neighbours' lines stay free for the mouse; beside the card only when neither fits */
function place(card){if(!pop)return;var r=card.getBoundingClientRect(),s=(owner||card).getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,vw=document.documentElement.clientWidth,vh=innerHeight;
if(vw<720){pop.classList.add('sheet');return}
var up=s.top-8-h>=8,down=s.bottom+8+h<=vh-8;if(up||down){pop.style.left=Math.max(8,Math.min(s.left+s.width/2-w/2,vw-w-8))+'px';pop.style.top=(up?s.top-8-h:s.bottom+8)+'px';return}
var left=r.right+12+w<=vw-8?r.right+12:(r.left-12-w>=8?r.left-12-w:Math.max(8,(vw-w)/2));
pop.style.left=left+'px';pop.style.top=Math.min(Math.max(8,r.top),Math.max(8,vh-h-8))+'px'}
function open(spark,extra){if(!document.contains(spark))return;var card=spark.closest('.card')||spark,href=spark.dataset.chart;close();owner=spark;
pop=document.createElement('div');pop.className='cpop';pop.setAttribute('role','dialog');
var head=document.createElement('div');head.className='cpop-head';var a=document.createElement('a');a.href=href;a.textContent=(spark.dataset.title||(card.querySelector('h3')||{}).textContent||'').trim();head.appendChild(a);
var x=document.createElement('button');x.type='button';x.className='cpop-x';x.setAttribute('aria-label','Kapat');x.textContent='✕';x.addEventListener('click',close);head.appendChild(x);
var body=document.createElement('div');body.className='cpop-body';body.textContent='Fiyat geçmişi yükleniyor…';
var more=document.createElement('a');more.className='cpop-more';more.href=href;more.textContent='Ürün sayfası →';
pop.appendChild(head);if(extra)pop.appendChild(extra());pop.appendChild(body);pop.appendChild(more);
pop.addEventListener('pointerenter',function(){clearTimeout(leave)});pop.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){clearTimeout(leave);leave=setTimeout(hide,250)}});
document.body.appendChild(pop);place(card);
load(href).then(function(html){if(owner!==spark)return;body.innerHTML=html;if(window.kapisChart)window.kapisChart(body);place(card)},
function(){if(owner!==spark)return;body.textContent='Grafik şu an yüklenemedi; ürün sayfasından bakabilirsin.'})}
function watch(spark,extra){var card=spark.closest('.card')||spark;
spark.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse'||(pop&&owner===spark))return;load(spark.dataset.chart).catch(function(){});
spark.classList.remove('waiting');void spark.offsetWidth;spark.classList.add('waiting');clearTimeout(timer);timer=setTimeout(function(){spark.classList.remove('waiting');open(spark,extra)},pop||Date.now()-shut<800?NEXT:WAIT)});
spark.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&owner!==spark){clearTimeout(timer);spark.classList.remove('waiting')}});
card.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&owner===spark){clearTimeout(leave);leave=setTimeout(hide,250)}});
card.addEventListener('pointerenter',function(){if(owner===spark)clearTimeout(leave)});
spark.addEventListener('click',function(e){e.preventDefault();if(owner===spark&&pop)close();else open(spark,extra)});
spark.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(spark,extra)}})}
[].slice.call(document.querySelectorAll('[data-chart]')).forEach(function(spark){watch(spark)});window.kapisPop=watch;   /* Kendin Topla opens the same window with the part's facts */
document.addEventListener('pointerdown',function(e){if(pop&&!pop.contains(e.target)&&!(owner&&owner.contains(e.target)))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
addEventListener('scroll',function(){if(pop&&!pop.classList.contains('sheet'))close()},{passive:true});addEventListener('resize',function(){if(pop&&!pop.classList.contains('sheet'))close()});})();

/* 0.56.0 karanlık mod düğmesi: the visitor's choice is kept in localStorage; without one the page is light */
(function(){var d=document.documentElement,b=document.querySelector('[data-theme-toggle]'),KEY='kapador.tema';
function draw(){if(!b)return;var dark=d.getAttribute('data-theme')==='dark';b.textContent=dark?'☀️ Aydınlık':'🌙 Karanlık';
b.setAttribute('aria-pressed',dark?'true':'false');b.title=dark?'Aydınlık görünüme geç':'Karanlık görünüme geç'}
if(b){draw();b.addEventListener('click',function(){var t=d.getAttribute('data-theme')==='dark'?'light':'dark';d.setAttribute('data-theme',t);
try{if(t==='light')localStorage.removeItem(KEY);else localStorage.setItem(KEY,t)}catch(e){}draw()})}})();

(function(){var BAR='kapis.cubuk',ASK='kapis.alarmsor',bar=document.querySelector('[data-kbar]'),ask=document.querySelector('[data-ask]'),barOn=false,askOn=false;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var phone=!!(window.matchMedia&&matchMedia('(max-width:767px)').matches);
function showBar(on){if(!bar)return;bar.hidden=!on;document.body.classList.toggle('has-kbar',on)}
if(bar){bar.querySelector('[data-kbar-close]').addEventListener('click',function(){put(BAR,'1');barOn=false;showBar(false)});
if(phone&&!get(BAR))window.addEventListener('scroll',function(){if(!barOn&&!askOn&&!get(BAR)&&window.scrollY>400){barOn=true;showBar(true)}},{passive:true})}
if(!ask)return;var id=ask.getAttribute('data-ask'),seen={};try{seen=JSON.parse(get(ASK)||'{}')||{}}catch(e){seen={}}
var ids=seen.ids||[],no=seen.n||0;function save(){seen.ids=ids.slice(-200);seen.n=no;put(ASK,JSON.stringify(seen))}
function remember(){if(ids.indexOf(id)<0)ids.push(id);save()}
[].slice.call(document.querySelectorAll('.alarm a')).forEach(function(a){a.addEventListener('click',remember)});
var target=document.querySelector('.prod + h2');if(!target||ids.indexOf(id)>=0||no>=3)return;var done=false;
function close(refused){ask.hidden=true;askOn=false;if(refused)no+=1;remember();if(barOn&&!get(BAR))showBar(true)}
function open(){askOn=true;showBar(false);ask.hidden=false}
window.addEventListener('scroll',function(){if(done)return;if(target.getBoundingClientRect().top<window.innerHeight*0.6){done=true;setTimeout(open,700)}},{passive:true});
[].slice.call(ask.querySelectorAll('[data-ask-close]')).forEach(function(b){b.addEventListener('click',function(){close(true)})});
ask.querySelector('.kask-go').addEventListener('click',function(){close(false)});
document.addEventListener('keydown',function(e){if(askOn&&e.key==='Escape')close(true)})})();

(function(){var KEY='kapador.karsilastir',MAX=window.matchMedia&&matchMedia('(max-width:700px)').matches?3:4;
function get(){try{var l=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(l)?l.filter(function(x){return x&&x.id}).slice(0,4):[]}catch(e){return null}}
function put(l){try{localStorage.setItem(KEY,JSON.stringify(l.slice(0,4)));return true}catch(e){return false}}
window.kapisCompare={get:get,put:put,max:MAX};
var f=document.querySelector('form.search'),root=f?f.dataset.root:'',onPage=!!(document.getElementById('kc')||document.getElementById('topla'));if(get()===null)return;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
var tray=null,say='',buttons=[];
function link(l){return root+'karsilastir?u='+l.map(function(x){return x.id}).join('-')}
function draw(){var l=get()||[];buttons.forEach(function(b){var on=l.some(function(x){return x.id===b._id});b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');
b.lastChild.textContent=on?'Listede':'Karşılaştır'});
if(onPage)return;if(!l.length){if(tray)tray.hidden=true;document.body.classList.remove('has-ktray');return}
if(!tray){tray=el('div','ktray');tray.setAttribute('role','region');tray.setAttribute('aria-label','Karşılaştırma listesi');document.body.appendChild(tray)}
tray.hidden=false;tray.textContent='';document.body.classList.add('has-ktray');var row=el('div','ktray-l');
l.forEach(function(x){var b=el('button','ktray-i');b.type='button';b.title=x.n+' (listeden çıkar)';b.setAttribute('aria-label',x.n+', listeden çıkar');
if(x.i){var im=el('img');im.src=root+x.i;im.alt='';b.appendChild(im)}else b.appendChild(el('span','',(x.n||'?').slice(0,2)));b.appendChild(el('i','','×'));
b.addEventListener('click',function(){say='';put((get()||[]).filter(function(y){return y.id!==x.id}));draw()});row.appendChild(b)});
for(var k=l.length;k<Math.max(2,Math.min(MAX,l.length+1));k++)row.appendChild(el('span','ktray-e','+'));tray.appendChild(row);
tray.appendChild(el('span','ktray-t',say||(l.length<2?'Bir ürün daha seç':l.length+' ürün seçildi')));
var go=el('a','ktray-go','Karşılaştır');go.href=link(l);go.rel='nofollow';if(l.length<2)go.classList.add('off');tray.appendChild(go);
var x=el('button','ktray-x','×');x.type='button';x.setAttribute('aria-label','Listeyi temizle');x.title='Listeyi temizle';x.addEventListener('click',function(){say='';put([]);draw()});tray.appendChild(x)}
function toggle(it){var l=get()||[],had=l.some(function(x){return x.id===it.id});say='';
if(had)l=l.filter(function(x){return x.id!==it.id});else{if(l.length&&l[0].a!==it.a){l=[];say='Başka kategori seçtin, liste yenilendi'}
if(l.length>=MAX){say='En çok '+MAX+' ürün seçilebilir';put(l);draw();return}l.push(it);if(l.length===2&&window.kapisCount)window.kapisCount('karsilastir','Karşılaştırma listesi')}put(l);draw()}
function idOf(h){var m=String(h||'').match(/-(\d+)(?:\.html)?(?:[?#].*)?$/);return m?+m[1]:0}
function clean(src){src=src||'';var i=src.indexOf('img/');return i<0?'':src.slice(i)}
function button(it,cls){var b=el('button',cls);b.type='button';b._id=it.id;b.appendChild(el('span','kci','⇄'));b.appendChild(el('span','','Karşılaştır'));b.title='Karşılaştırma listesine ekle';
b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();toggle(it)});buttons.push(b);return b}
window.kapisCompare.button=function(it,cls){var b=button(it,cls);draw();return b};
[].slice.call(document.querySelectorAll('article.catalog-card[data-alt]')).forEach(function(c){var a=c.querySelector('h3 a'),id=a?idOf(a.getAttribute('href')):0;if(!id||/^diger/.test(c.dataset.alt))return;
var im=c.querySelector('.pic img');c.appendChild(button({id:id,a:c.dataset.alt,n:a.textContent,i:clean(im&&im.getAttribute('src'))},'kcb'))});
[].slice.call(document.querySelectorAll('[data-cmp]')).forEach(function(s){s.appendChild(button({id:+s.dataset.cmp,a:s.dataset.leaf,n:s.dataset.name,i:clean(s.dataset.img)},'watch'))});
draw();window.addEventListener('pageshow',function(e){if(e.persisted)draw()});window.addEventListener('storage',function(e){if(e.key===KEY)draw()})})();
