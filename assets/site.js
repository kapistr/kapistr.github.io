(function(){var l=location,p=l.pathname;if(!/^http/.test(l.protocol)||document.getElementById('nf-hint')||!history.replaceState)return;var c=p.replace(/(^|[/])index[.]html$/,'$1').replace(/[.]html$/,'');if(c!==p)history.replaceState(null,'',c+l.search+l.hash)})();

(function(){
var KINDS=[['fp',/(^|\s)(performans\w*|fp|f\s*\/\s*p)(?=\s|$|[?.!,])/],
['sold',/((en\s+)?(cok|fazla)\s+(satan\w*|satil\w*|tercih\s+edil\w*|alinan\w*|alin\w*)|populer\w*|best\s?seller\w*)/],
['rated',/((en\s+)?(cok\s+)?(begenil\w*|sevilen\w*)|(en\s+)?yuksek\s+puan\w*|puan\w*\s+(en\s+)?yuksek\w*|en\s+iyi\s+(puan|yorum|degerlendir)\w*|(en\s+)?(cok\s+)?(olumlu|pozitif)\s+(yorum|degerlendir|puan)\w*(\s+(alan|almis|yapilan)\w*)?|iyi\s+yorum\w*|yorum\w*\s+(en\s+)?iyi\w*|memnun\w*)/],
['reviews',/((en\s+)?(cok|fazla)\s+(yorum|degerlendir|incele|oy)\w*(\s+(alan|almis|yapilan|olan)\w*)?|(yorum|degerlendirme)\s+sayisi\w*|(yorum|degerlendirme)\w*\s+(en\s+)?(cok|fazla)(\s+olan\w*)?)/]];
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
function calc(text){var t=' '+bins(unmodel(text))+' ',k=t.match(MONTHS),left=k?numbers(t.replace(k[0],' ')):[],fr;
 if(/^\s*\d{2,3}\s*x\s*\d{2,3}(\s*cm)?\s*$/.test(t))return '';   /* "200x300" is the size of a carpet */
 fr=t.match(/^\s*([\d.,]+)\s*(?:tl|lira)?\s*(?:ile|ve|-)\s*([\d.,]+)\s*(?:tl|lira)?\s*(?:aras\w*\s+)?(?:ne\s+kadar\s+)?fark\w*(?:\s+(?:ne|kac|kadar|nedir|var))*[\s?.!]*$/);
 if(fr&&Math.min(num(fr[1]),num(fr[2]))>=10000)return fmt(num(fr[1]))+' TL ile '+fmt(num(fr[2]))+' TL arasında '+fmt(Math.abs(num(fr[1])-num(fr[2])))+' TL fark var.';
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
function sides(t){var m=t.match(/^\s*(.{2,60}?)\s+(?:ile|ve|vs\.?|mi|mu)\s+(.{2,60}?)\s*(?:arasinda\w*\s+)?(?:ne\s+(?:kadar\s+|gibi\s+)?)?(?:fiyat\s+)?(?:fark\w*|karsilastir\w*|kiyasla\w*|\b(?:mi|mu)(?=\s|\?|$))/);
 return m&&(/\s(mi|mu)\s/.test(m[0])||/[a-z]/.test(m[1]+m[2])&&/(fark|karsilastir|kiyasla)/.test(m[0]))?maker(m[1].replace(/\s+arasinda\w*$/,''),m[2].replace(/\s+arasinda\w*$/,'')):null}
function maker(a,b){var k=a.match(/^([a-z]+(?:\s+[a-z]+)?)\s+\d/);return [a,k&&/^\d{1,3}(\s+(pro|plus|max|ultra|e|air))*$/.test(b)&&!/^(rtx|rx|gtx|gt)\b/.test(a)?k[1]+' '+b:b]}   /* "iphone 13 mü 15 mi" */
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
function boards(items,chips,n){var re=new RegExp('\\b('+chips.split(' ').join('|')+')');return cheap(items.filter(function(it){return it.l==='Anakart'&&it.v>0&&re.test(it.n.toLowerCase())})).slice(0,n||3)}
window.kapisSmart={itemAsk:itemAsk,itemCalc:function(it,a){return cents(itemCalc(it,a))},adds:adds,sumText:sumText,compat:compat,boards:boards,kinds:kinds,strip:strip,rank:rank,line:line,calc:function(t){return cents(calc(t))},pieces:pieces,sides:sides,versus:versus,topla:topla};
})();
(function(S){if(!S)return;var CALLS={"abi":1,"abla":1,"arkadas":1,"arkadasim":1,"asistan":1,"be":1,"bro":1,"canim":1,"dost":1,"dostum":1,"hoca":1,"hocam":1,"kanka":1,"kapis":1,"kardes":1,"kardesim":1,"knk":1,"reis":1,"usta":1,"ya":1,"yahu":1},R=[["(?:simdi |su an )?saat kac(?: oldu)?",["Saate bakamıyorum, benim işim etiketler. Kol saati ya da akıllı saat arıyorsan ona bakabilirim."]],["(?:(?:selamun aleykum|selamin aleykum|aleykum selam|selamlar|selam|slm|sa|as|merhabalar|merhaba|mrb|mrhb|meraba|hey|hi|hello|alo|hayirli isler|hayirli gunler|kolay gelsin|iyi gunler|iyi aksamlar|iyi calismalar|gunaydin) )*(?:nasilsin iyi misin|nasilsiniz|nasilsin|nasil gidiyor|nasil gidiyo|naber|nbr|ne haber|iyi misin|keyfin nasil|keyifler nasil|keyfin yerinde mi|ne yapiyorsun|ne yapiyosun|napiyorsun|napiyosun|napiyon|ne var ne yok|gunun nasil geciyor|gunun nasil|moralin nasil)(?: (?:nasilsin iyi misin|nasilsiniz|nasilsin|nasil gidiyor|nasil gidiyo|naber|nbr|ne haber|iyi misin|keyfin nasil|keyifler nasil|keyfin yerinde mi|ne yapiyorsun|ne yapiyosun|napiyorsun|napiyosun|napiyon|ne var ne yok|gunun nasil geciyor|gunun nasil|moralin nasil))*",["İyiyim, teşekkür ederim! Fiyatlar biraz iniyor biraz çıkıyor, ben hep aynıyım. Sen nasılsın, neye bakalım?","Keyfim yerinde, sabahtan beri etiket okuyorum. Sana nasıl yardımcı olayım?","Bomba gibiyim, etiketleri izliyorum. Aradığın bir ürün var mı?"]],["(?:selam |merhaba )?(?:gunaydin|hayirli sabahlar)(?: gunaydin)?",["Günaydın! Kahveni al gel, fiyatlara birlikte bakalım. Ne arıyorsun?","Günaydın! Etiketler de yeni uyandı. Hangi ürüne bakalım?"]],["(?:selamun aleykum|selamin aleykum|aleykum selam|selamlar|selam|slm|sa|as|merhabalar|merhaba|mrb|mrhb|meraba|hey|hi|hello|alo|hayirli isler|hayirli gunler|kolay gelsin|iyi gunler|iyi aksamlar|iyi calismalar)(?: (?:selamun aleykum|selamin aleykum|aleykum selam|selamlar|selam|slm|sa|as|merhabalar|merhaba|mrb|mrhb|meraba|hey|hi|hello|alo|hayirli isler|hayirli gunler|kolay gelsin|iyi gunler|iyi aksamlar|iyi calismalar))*",["Merhaba, hoş geldin! Aklında bir ürün varsa yaz, fiyatına bakalım.","Merhaba! Cüzdanını yormadan ne bulabiliriz, bir bakalım mı? Ürün, marka ya da kategori yazman yeter.","Selam! Ben hazırım, sen de hazırsan alışveriş listeni duyayım."]],["(?:sen |siz )?(?:kimsin|kimsiniz|nesin|necisin)(?: sen)?|(?:senin )?(?:adin|ismin) ne(?:dir)?(?: senin)?|(?:sen )?(?:robot|bot|insan|yapay zeka|gercek)(?: biri)? ?(?:mi|mu)(?:sin|siniz|sun|sunuz)",["Bu sitenin fiyat asistanıyım. İnsan değilim, yapay zeka da sayılmam; hazır kurallarla çalışan, fiyatları iyi tanıyan bir yardımcıyım. Ürün sorabilir, hesap yaptırabilirsin."]],["(?:bana |hadi |haydi )*(?:bir |1 )?(?:fikra|saka|espri|komik bir sey|komik bisey)(?: daha)?(?: anlat\\w*| yap\\w*| patlat\\w*| soyle\\w*| biliyor musun)?(?: misin)?|(?:beni )?(?:guldur|eglendir)(?: beni)?(?: misin)?|bir tane daha(?: anlat)?",["Etiket cüzdana sormuş: “Aramızda ne var?” Cüzdan demiş ki: “Artık hiçbir şey.”","İndirim psikoloğa gitmiş: “Kimse bana inanmıyor.” Psikolog sormuş: “Önce zam yapmış olabilir misin?”","Sepet kasaya demiş ki: “Ben dolunca sen mutlu oluyorsun, sahibim düşünceli.”","Fare klavyeye sormuş: “Neden hep üstüme geliyorsun?” Klavye: “Ben geniş aileyim, sığışacağız.”"]],["(?:canim |cok )*(?:sikildim|sikiliyorum|sikiliyor|sikilmaya basladim)(?: ya)?",["O zaman bugün fiyatı düşenlere bir göz at; almasan da bakması keyifli.|bugun-dusenler|Bugün düşenler","Boş bir bilgisayar kasasını doldurmak iyi gelir: Kendin Topla sayfasında hayalindeki sistemi kur, kuruş harcamadan.|topla|Kendin Topla"]],["(?:cok )?(?:tesekkurler|tesekkur ederim|tesekkur|sagol|saol|sagolasin|sag ol|eyvallah|eyv|tsk|tskler|allah razi olsun|minnettarim)(?: (?:cok|tesekkurler|sagol))*",["Rica ederim! Başka bir şey ararsan buradayım.","Ne demek, işim bu. İyi alışverişler!"]],["(?:gorusuruz|gorusmek uzere|hosca kal|hoscakal|bay bay|bye|baybay|iyi geceler|kendine iyi bak|bb)",["Görüşürüz! Fiyatlar bana emanet.","Kendine iyi bak! Bir dahaki sefere indirimde buluşalım."]],["(?:sen )?(?:cok |bir )*(?:harikasin|harika|supersin|super|iyisin|tatlisin|muhtesemsin|adamsin|kralsin|zekisin|akillisin|komiksin|guzelsin|bravo|helal|aferin|efsanesin)|(?:seni )?(?:cok )?seviyorum(?: seni)?|helal olsun",["Teşekkür ederim, kızardım! Etiket kırmızısı ama. Başka neye bakalım?","Bunu duymak indirim görmüş kadar iyi geldi. Sıradaki ürün ne?"]],["(?:sen )?(?:cok |bir )*(?:aptalsin|aptal|salaksin|salak|gerizekalisin|gerizekali|berbatsin|kotusun|ise yaramazsin|ise yaramiyorsun|beceriksizsin|sacmaliyorsun|sacmalama|kotu)(?: (?:bot|asistan|robot|cevap))?",["Haklı olabilirsin, hâlâ öğreniyorum. Ürünün adını biraz daha açık yazarsan bu kez daha iyisini yapmaya çalışırım."]],["(?:hic(?: bir ?sey)? |ben )?(?:anlamadim|anlayamadim|anlamiyorum)|(?:sen )?(?:beni )?anlamadin(?: beni| galiba| herhalde| sanirim| yine)*|yanlis(?: anladin)?|bu degil|oyle degil|onu demedim|olmadi",["Baştan alalım: ne aradığını kısaca yaz, örneğin “20 bin TL’ye kadar telefon” ya da “sessiz robot süpürge”."]],["(?:evet|he|hee|aynen|olur|olabilir|tabii?|hihi|evt|ewet)(?: (?:evet|lutfen|olur|tabii?))*",["Tamam, o zaman ne aradığını yaz: ürün adı, bütçe ya da marka yeter."]],["(?:hayir|yok|hyr|istemiyorum|gerek yok|istemem|kalsin|vazgectim|bosver)(?: (?:hayir|yok|istemiyorum|sagol|tesekkurler|kalsin|gerek yok|tesekkur ederim))*",["Peki. Başka bir şeye bakmak istersen buradayım."]],["(?:tamam|tamamdir|tmm|tm|ok|okey|oke|anladim|hallettim)(?: (?:tamam|tamamdir|o zaman|anladim|sagol|tesekkurler|tesekkur ederim))*",["Tamam. Başka bir ürüne de bakabilirim, adını yazman yeter."]],["baska (?:bir )?site (?:biliyor|oner|tavsiye|var).*",["Başka site öneremem, ama aradığın ürünün adını yazarsan okuduğum mağazalarda en ucuz nerede olduğunu gösteririm."]],["(?:(?:bu |bura(?:nin|si) |bu site(?:nin)? |site(?:nin)? |kap(?:is|ador)(?:in|un)? )*)(?:sahibi|kurucusu|patronu|sahibin|patronun)(?: (?:kim|kimdir|ne|var mi))",["Burayı tek kişi kurdu ve yürütüyor, arkasında şirket yok. Mağazaların fiyatını okuyup karşılaştırıyoruz, satış yapmıyoruz.|hakkimizda|Hakkımızda"]],["(?:lutfen )?turkce (?:konus|yaz|anlat|cevap ver)\\w*|turkce biliyor musun",["Zaten Türkçe konuşuyorum; anlaşılmayan bir şey yazdıysam ürünün adını kısaca yaz, yeniden bakayım."]],["(?:ben de |bende |cok |evet )*(?:iyiyim|iyi|iyiyiz|fena degil|idare eder|super|guzel)(?: (?:sagol|tesekkurler|tesekkur ederim|sen|senden))*",["Sevindim! Hadi, neye bakıyoruz?"]],["(?:bugun )?hava(?:lar)? nasil(?: orada| bugun)?|bugun hava nasil",["Hava durumunu bilmiyorum ama fiyat durumunu iyi bilirim. Bugün neyin düştüğüne bakmak ister misin?|bugun-dusenler|Bugün düşenler"]],["(?:sen )?kac yasindasin|(?:sen )?nerelisin|nerede yasiyorsun|(?:benimle )?(?:evlenir misin|cikar misin)|sevgilin var mi|evli misin",["Özel hayatım pek renkli değil: gece gündüz fiyat okuyorum. Gel senin alışverişine dönelim, ne arıyorsun?"]]].map(function(r){return [new RegExp('^(?:'+r[0]+')$'),r[1],0]});
function plain(f){var t=f.replace(/[^a-z0-9]+/g,' ').replace(/(.)\1{2,}/g,'$1').trim();return t.split(' ').filter(function(w){return !CALLS[w]&&w!=='kapa'+'dor'}).join(' ')||t}
S.talk=function(f){var t=plain(f);for(var i=0;i<R.length;i++)if(t&&R[i][0].test(t)){var a=R[i][1][R[i][2]++%R[i][1].length].split('|');return {text:a[0],page:a[1]?a[1]+'':'',label:a[2]||''}}return null};
})(window.kapisSmart);
(function(S){if(!S)return;var T={"ph":[["\\b(telefon|laptop|bilgisayar|tablet|supurge|televizyon|kulaklik|utu)\\w*\\s+(?:kirildi|bozuldu|calindi|yandi|eskidi|coktu)\\w*","$1"],["\\byardim\\w*\\s+(?:et|ed|ol)\\w*",""],["\\bev(?:im|imiz)?\\s+(?:cok\\s+)?(?:buyuk|kucuk)\\b(?!\\s+(?:tv|televizyon))|\\bhali(?:m|miz|lar)?\\s+(?:cok|var|fazla)\\w*",""],["\\b(?:kedi|kopek|hayvan)\\s+tuy\\w*(?:\\s+icin)?",""],["^\\W*(1|2|4)\\s?x\\s?(4|8|16|24|32|48|64)(?:\\s?gb)?\\W*$","$1x$2gb"],["\\b(?:type\\W?c|usb\\W?c)\\s+(?:to\\s+|den\\s+)?hdmi\\w*(?:\\s+(?:kablo|adaptor|cevir|donustur)\\w*)?","hdmi typec adaptör"],["\\btoz\\s+torbali\\b","torbalı"],["\\b([a-g])\\+*\\s+enerji(?:\\s+sinif\\w*|li)?|\\benerji\\s+sinif\\w*\\s+([a-g])\\b","$1$2enerji"],["^\\W*isitici(?=\\W*(?:\\d|$))","elektrikli soba"],["\\bbacak\\s+(?=epila|tiras)",""],["\\bvidalama\\s+(?:makine|alet)\\w*","vidalama"],["^\\W*(?:bana\\s+)?(?:bir\\s+)?surpriz\\w*(?:\\s+(?:bir|sey|yap|oner|urun)\\w*)*\\W*$","bugün fiyatı düşenler"],["^\\W*(?:(?:bunlar|hepsi|bu)\\s+)?(?:(?:cok|biraz|fazla|asiri)\\s+)*pahali\\w*(?:\\s+(?:bunlar|bu|geldi|hepsi|ya|imis))*\\W*$","daha ucuz olanlar"],["\\b(\\d+)\\s*bin\\s+(\\d+)\\s*bin\\s*(?:tl\\s*)?aras\\w*","$1-$2 bin arası"],["\\b(?:en\\s+fazla|en\\s+cok|maksimum|maks|azami)\\s+(\\d[\\d.,]*(?:\\s*bin)?)\\s*(?:tl|lira)(?:lik)?\\b","$1 tl altı"],["\\b(?:en\\s+fazla|en\\s+cok|maksimum|maks|azami)\\s+(\\d{4,6}|\\d+\\s*bin)\\b(?!\\s*(?:tl|lira|mah|btu|pa|dpi|rpm|mhz))","$1 tl altı"],["\\b(?:tl|lira)\\s*(?:yi|nin)?\\s+(?:gec|as)(?:me|ma)\\w*","tl altı"],["\\bbin\\w*\\s+asma\\w*","bin tl altı"],["\\b(?:iyi\\s+(?:aksamlar|gunler|geceler|sabahlar)|kusura\\s+bakma\\w*)\\b(?=\\W+\\w)",""],["\\b(?:secmeme|secmemde|bulmama)\\s+yardim\\w*(?:\\s+(?:et|ed|ol)\\w*)?",""],["\\bise\\s+yarar\\s+mi\\b|\\buzun\\s+omurlu\\b|\\b(?:son|20\\d\\d)\\s+model\\b|\\bgunluk\\s+kullanim\\w*(?:\\s+icin)?|\\b(?:ogrenci|bekar)\\s+ev\\w*(?:\\s+icin)?|\\b(?:kucuk|buyuk)\\s+ev\\w*\\s+icin|\\b(?:tek|yalniz)\\s+yasayan\\w*(?:\\s+icin)?|\\b(?:yeni\\s+)?evli\\w*(?:\\s+cift\\w*)?\\s+icin\\b",""],["\\bfiyat\\s+performans\\s+urun\\w*","fiyat performans"],["^(?!.*\\b(?:var|siz|site|magaza)\\w*)(.*[a-z]{3,}\\w*\\s+)(?:ucretsiz\\s+kargo|bedava\\s+kargo|hizli\\s+(?:teslimat|kargo)|yarin\\s+(?:gelir|teslim))\\w*(?:\\s+mi)?\\W*$","$1"],["^\\W*(?!(?:fiyat|urun|iki|nasil|site|magaza|peki|bun|sun|hepsi|model|ozellik)\\w*)(?!.*(?:\\d|\\b(?:ile|ve|mi|mu|nasil)\\b))([a-z].*?)\\s+(?:fiyat\\w*\\s+)?(?:karsilastir|kiyasla)\\w*\\W*$","$1"],["^\\W*(?:gecen\\s+(?:ay|hafta|yil)|eskiden|dun)\\s+(.+?)\\s+(?:kac\\s+(?:para|tl|lira)|ne\\s+kadar|fiyat)\\w*(?:\\s+\\w+)?\\W*$","$1 alınır mı"],["^(?!\\W*peki\\b)(?!.*\\b(?:tl|lira|bin|ay\\w*|kac|ne|eder|olur|tutar)\\b)(.*[a-z]{3,}\\w*)\\s+\\d{1,2}\\s+taksit\\w*\\W*$","$1"],["^\\W*(\\d{1,3})\\s*(?:tane|adet)\\s+(\\d[\\d.,]*)\\s*(?:tl|lira)\\w*(?:\\s+(?:kac|ne|kadar|eder|tutar|toplam|yapar|olur))*\\W*$","$1 çarpı $2"],["\\b(?:kamera|fotograf)\\w*\\s+icin\\s+(?:en\\s+)?(?:iyi\\s+)?(telefon\\w*)","kamerası en iyi $1"],["^\\W*all\\s?in\\s?one(?:\\s+(?:pc|bilgisayar))?\\W*$","all in one bilgisayar"],["^\\W*kitap\\W*$","roman"],["^\\W*kot\\W*$","kot pantolon"],["^\\W*fincan\\W*$","kahvefincanı"],["\\b(\\d)[.,](\\d)\\s*(?:litre\\w*|lt|l)\\b(?!\\s+(?:ve\\s+)?(?:ust|uzer|alt|kadar))","$1z$2lt"],["\\b(\\d+)\\s*(?:gram|gr)\\b","$1gr"],["\\b(\\d+)\\s*metre\\b","$1metre"],["\\bses\\s+sistemi\\s+ev\\s+sinema\\w*|\\bev\\s+sinema\\w*(?:\\s+sistem\\w*)?","soundbar"],["\\byagsiz\\s+frit\\w*","airfryer"],["\\b(?:ev|ip|bebek)\\s+kamera(?:si|lari)?\\b","güvenlik kamerası"],["\\bjean\\b(?!\\s+paul)","kot pantolon"],["\\bgunes\\s+(?:krem|losyon|sut|yag)\\w*(?:\\s+\\d+\\s*(?:faktor|spf))?(?:\\s+(?:faktor|spf)\\s*\\d+)?","güneş kremi"],["\\bkolay\\s+gelsin\\b|\\biyi\\s+calismalar\\b",""],["\\bekran[iu]?\\s+buyuk(?:\\s+ols\\w*)?","ekranı en büyük"],["\\bekran[iu]?\\s+kucuk(?:\\s+ols\\w*)?","ekranı en küçük"],["\\begri\\b(?:\\s+(?:ekran\\w*|ols\\w*))?","kavisli"],["\\brouter\\w*","modem"],["\\b4[.,]5\\s?g\\b","4g"],["\\bag\\s+kablo\\w*","ethernet kablosu"],["\\bps\\s+portal\\b","playstation portal"],["^\\W*(?:ps5|playstation(?:\\s?5)?)(\\s+(?:slim|pro))?\\W*$","ps5$1 oyun konsolu"],["\\b(?:e\\W?)?kitap\\s+(?:okuma\\s+cihaz|okuyucu)\\w*(?!\\s+kilif)","kitap okuyucu"],["\\brenkli\\s+lazer\\w*","renklilazer"],["\\bokul\\s+canta\\w*","sırt çantası"],["^(?!.*\\b(?:powerbank|klima|rtx|rx|gtx|gt|ddr\\d?|ram|bellek|i[3579]|ryzen|ultra|core|intel|amd|mah|dpi|btu|radeon|philips|seri\\w*|nokia)\\b)(.*[a-z]{3,}\\w*\\s+)(\\d{1,3}[05]00)\\W*$","$1$2 tl"],["\\b(\\d+\\s?(?:gb|tb|inc|hz|kg|lt)?)\\s+(?:si|i|u)\\b","$1"],["(\\biphone|\\bsamsung|\\bgalaxy|\\bredmi|\\bssd|\\bkart\\w*|\\btelefon\\w*|\\bipad|\\btablet|^\\W*(?:peki\\s+)?)(.*?)\\b(64|128|256|512)(?!\\s*[a-z.,\\d])","$1$2$3 gb"],["\\b(?:elimde|cebimde|bende)\\s+(?=\\d+\\s*(?:bin|tl))",""],["(\\d\\s*(?:bin|tl|lira|bin\\s+tl))\\s+(?:param\\s+)?var\\b(?!\\s+mi)(\\s+(?:elimde|cebimde|bende))?","$1"],["\\busb\\s?-?\\s?c\\b(\\s+l[iu]\\b)?","typec"],["\\b(ryzen|intel|amd|nvidia|rtx|bluetooth)\\s?l[iu]\\b","$1"],["\\bmini\\s?led\\b","miniled"],["\\bbe\\s+quiet\\b","bequiet"],["\\bmi\\s+(?:smart\\s+)?band\\b","miband"],["^(?!.*\\b(?:hdmi|usb|bluetooth|displayport)\\b)(.*?)\\b([2357])[.]1(?:\\s*kanal\\w*)?(?![\\d.]|\\s*(?:gh|gb|bin|inc|k\\b))","$1$21kanal"],["\\bislemci\\s+fan\\w*","işlemci soğutucu"],["\\bset\\s?ustu\\s+(?=ocak)","ankastre "],["\\bbilgisayar\\w*\\s+(?:icin\\s+)?kamera\\w*|\\bkamera\\s+bilgisayar\\w*(?:\\s+icin)?","webcam"],["\\boyun\\s+kolu\\s+(?:bilgisayar|pc)\\w*(?:\\s+icin)?|\\b(?:bilgisayar|pc)\\w*\\s+(?:icin\\s+)?oyun\\s+kolu","oyun kolu"],["\\bsu\\s+barda[kg]\\w*","cam bardak"],["\\b(?:kahve|cay)\\s+fincan\\w*(?:\\s+(?:takim|set)\\w*)?|\\bfincan\\s+(?:takim|set)\\w*","kahvefincanı"],["\\bcocuk\\w*\\s+(?:icin\\s+)?(?:(?:hikaye|masal|boyama)\\s+)?kita[pb]\\w*","çocukkitabı"],["^\\W*(?:bugun\\w*\\s+)?(?:guzel\\s+)?(?:firsat|kampanya)\\w*(?:\\s+(?:var\\s+mi|neler|ne\\s+var))?(?:\\s+bugun)?\\W*$","bugün fiyatı düşenler"],["\\b(?:hazir\\s+)?(?:oyun|oyuncu|gaming)\\s+(?:bilgisayar\\w*|pc)(?!.*\\b(?:laptop|notebook|dizustu|kolu|icin|topla|r[tx]x?\\b))","masaüstü bilgisayar rtx"],["\\bbuz\\s+dolab","buzdolab"],["\\bkasa\\s+fan(?:i|lari)?\\b","soğutucu kasa fanı"],["\\b(?:akilli|smart)\\s+(?=(?:tv|televizyon))",""],["\\bindirimdeki\\b","indirimli"],["\\b(?:ay|ai|i)\\s?(?:fon|pon|phon)\\b","iphone"],["\\belektrik(?:li)?\\s+supurge","süpürge"],["\\bhazir\\s+(?:(?:oyuncu|oyun|gaming)\\s+)?(?:pc|bilgisayar\\w*|sistem\\w*)","masaüstü bilgisayar"],["\\b(rtx\\s?|gtx\\s?)?(\\d{4})\\s+(?:li|lu|lik|luk)\\b","$1$2"],["\\b(\\d)\\s*'?\\s*(?:lu|li)\\b","$1lu"],["\\btype\\s?-?\\s?c\\b","typec"],["\\bxbox\\s+series\\s+(x|s)\\b","xbox series$1"],["\\bps5\\s+pro\\b","oyun konsolu playstation 5 pro"],["\\bhard\\s?disk\\w*|\\bharddis[kg]\\w*","hard disk"],["\\b(honor|poco|oppo|realme|vivo|tecno|redmi|infinix)\\s+(?=\\w*\\d)(?!.*(telefon|tablet|saat|watch|kulaklik|buds|pad|band|robot|supurge))","$1 telefon "],["\\bkirmizi\\s+switch\\w*","red switch"],["\\bmavi\\s+switch\\w*","blue switch"],["\\bkahverengi\\s+switch\\w*","brown switch"],["\\b(?:pili|sarji|bataryasi)\\s+(?:guclu|iyi|uzun|buyuk|saglam)(?:\\s+(?:olsun|olan\\w*|giden))?","pili en uzun"],["\\bepilasyon\\s+(alet|cihaz)\\w*","epilatör"],["\\b(kameral[iı]\\s+drone|drone\\s+kamerali)\\b","drone"],["\\bmodem\\s+router\\b","router"],["\\b(garmin|huawei|apple|samsung|xiaomi|amazfit|honor)\\s+saat","$1 akıllı saat"],["\\b(tansiyon|nabiz)(\\w*)(\\s+olcen)?\\s+saat","$1$2$3 akıllı saat"],["\\b(telefon|tablet|laptop|notebook)(.*?\\d+\\s?gb)\\s+(?:ram|bellek)\\w*","$1$2"],["\\bbasit\\s+telefon","tuşlu telefon"],["\\bkucuk\\s+(televizyon|tv)\\b","32 inç $1"],["\\bbuyuk\\s+(televizyon|tv)\\b","75 inç $1"],["\\b(\\w+)\\s+(?:si|in|nin|su)\\s+nasil\\w*","$1"],["\\bsogutma\\b(?!\\w)","soğutucu"],["\\binsan\\s+misin\\s+robot\\s+mu\\w*","robot musun"],["\\binsta\\b","instagram"],["\\biphone\\s?(\\d\\d)","iphone $1"],["\\b(iphone\\s\\d\\d)(pro|plus)","$1 $2"],["\\bpro\\s?max(?=\\d)","pro max "],["\\bpromax\\b","pro max"],["\\b(s\\d\\d)(ultra|plus|fe)\\b","$1 $2"],["\\bgalaxy\\s+(?=(watch|tab|buds)\\b)","samsung "],["\\ben\\s+(son\\s+(cikan|model)|yeni(\\s+model)?)\\s+(?=(iphone|samsung|laptop|telefon|tablet|xiaomi))",""],["\\bpsu\\b(?!\\s+(yeter|kac))","güç kaynağı"],["\\baio\\b","sıvı"],["\\b(gamer|gaming)\\s+koltu\\w*","oyuncu koltuğu"],["\\b(erkek|kadin|cocuk|kislik|deri)\\s+bot(u|lari|lar)?\\b","$1 botu"],["\\bbot\\s+(erkek|kadin|cocuk)\\b","$1 botu"],["\\bara[bc]a?\\s+supurge\\w*","oto süpürgesi"],["\\b(?:akilli|adim\\s+sayar|adim\\s+sayan)\\s+bileklik\\w*","akıllı saat"],["\\buyku\\s+takibi\\w*(\\s+yapan)?\\s+(akilli\\s+)?(?=saat)","uyku akıllı "],["\\b(iphone|android)\\s+(?:ile\\s+)?uyumlu\\s+(?=saat)","$1 ile uyumlu akıllı "],["\\b(siyah|beyaz|pembe|mavi|gri|yesil|kirmizi|mor|lacivert|bej|kahverengi)\\s+renk\\w*","$1"],["\\b(\\d+\\s?(?:g|gb|tb|hz|inc)|wifi|nfc|rgb)\\s+(li|lu|lik|luk)\\b","$1"],["\\b(\\d+\\s?gb)\\s+(ram|bellek)\\w*(?=.*\\b(telefon|tablet|laptop|notebook))","$1"],["\\b(gb|tb)\\s+ramli\\w*","$1"],["\\bharici\\s+ekran\\s+kartli\\b|\\bekran\\s+kartli\\b","rtx"],["\\bislemcili\\b",""],["\\btarayicili\\b","fonksiyonlu"],["\\bmikrofonu\\s+(iyi|guzel)\\b","mikrofonlu"],["\\bkucuk\\s+ekranli\\b","ekranı en küçük"],["\\bbuyuk\\s+ekranli\\b","ekranı en büyük"],["\\bhafif\\s+(?=(laptop|notebook|dizustu|dikey\\s+supurge))","en hafif "],["\\bhafifi\\b","hafif"],["\\bgomulu\\s+(?=(buzdolab|bulasik|firin))","ankastre "],["\\btezgah\\s+alti\\s+(?=buzdolab)","mini "],["\\b\\d\\s+kisilik\\s+aile\\s*(?:icin)?",""],["\\bevcil\\s+hayvan\\w*\\s+icin\\b|\\balerji\\w*\\s*(?:icin)?",""],["\\b(?:ps5|ps4)\\s+icin\\s+(?=(monitor|tv|televizyon))",""],["\\b(?:yazilim|kod\\s+yaz|kodlama|programlama|muhendislik|mimarlik|tasarim|cizim|video\\s+(?:duzenleme|kurgu|montaj)|kurgu|photoshop|autocad|ofis|okul|universite|ogrenci|ders)(?:\\w*)(?!\\s+(?:indirim|kolu|koltu|masa|sandalye))(?:\\s+(?:icin|ogrencisi\\w*|isleri\\w*))*(?=.*\\b(?:laptop|notebook|dizustu|bilgisayar|tablet|monitor))",""],["\\b((?:laptop|notebook|dizustu|bilgisayar|tablet|monitor)\\w*)\\s+(?:yazilim|kod\\s+yaz|kodlama|programlama|muhendislik|mimarlik|tasarim|cizim|video\\s+(?:duzenleme|kurgu|montaj)|kurgu|photoshop|autocad|ofis|okul|universite|ogrenci|ders)(?:\\w*)(?!\\s+(?:indirim|kolu|koltu|masa|sandalye))(?:\\s+(?:icin|ogrencisi\\w*|isleri\\w*))*","$1"],["\\bplaystation\\s*([45])\\b","ps$1"],["\\bekrankart(\\w*)","ekran kart$1"],["\\bgardrop\\w*","gardırop"],["\\bkulak\\s?ustu\\b","kulak üstü"],["\\bkulak\\s?ici\\b","kulak içi"],["\\bmouse\\s?pad\\w*","mouse pad"],["\\bdash\\s?cam\\b|\\barac\\s+(ici\\s+)?kamera\\w*|\\baraba\\s+kamera\\w*","araç kamerası"],["\\bmause?\\w*","mouse"],["\\biphon\\b","iphone"],["\\b(labtop|leptop|laptob|laptap)(\\w*)","laptop$2"],["\\borjinal\\w*","orijinal"],["\\b(gb|tb)\\s+(ramli|bellekli|hafizali)\\b","$1"],["\\bsarji\\s+(uzun|cok)(\\s+sure)?(\\s+(gid|git|dayan)\\w*)?\\b","pili en uzun"],["\\bsarji\\s+uzun\\s+(?:git|dayan)\\w*","pili en uzun"],["\\bkamerasi\\s+(iyi|guzel)\\b","kamerası en iyi"],["\\bhazir\\s+(sistem|pc|bilgisayar)\\s+(?=(rtx|rx|ryzen|i\\d|\\d))","masaüstü bilgisayar "],["\\bevde\\s+(bebek|kedi|kopek|cocuk)\\s+var\\b",""],["\\bisitici\\s+elektrikli\\b|\\b(elektrikli|oda|infrared|fanli)\\s+isitici\\w*","elektrikli soba"],["\\b(fon|sac\\s+kurutma)\\s+makine\\w*","saç kurutma makinesi"],["\\bcamasir\\s+kurutma\\b","kurutma"],["\\bhali\\s+(yikama|temizleme)\\s+makine\\w*","halı koltuk yıkama"],["\\bbuharli\\s+temizleyici\\w*","buharlı temizleme"],["\\bbulasik\\s+(makinesi\\s+)?(tablet|kapsul)\\w*","bulaşık deterjanı kapsül"],["\\b(wi-?\\s?fi|internet|sinyal)\\s+guclendirici\\w*","menzil genişletici"],["\\b(ev\\s+icin\\s+)?internet\\s+modem\\w*","modem"],["\\bses\\s+sistemi\\s+(tv|televizyon)\\s+icin|\\b(tv|televizyon)\\s+(icin\\s+)?ses\\s+sistemi","soundbar"],["\\bultra\\s?wide\\b","uwqhd"],["\\bweb\\s?(cam|kamera)\\w*","webcam"],["\\boyun\\w*\\s+koltu\\w*","oyuncu koltuğu"],["\\b(fortnite|valorant|minecraft|roblox|pubg|gta|cs2)\\w*\\s+(?=icin\\b)","oyun "],["\\b(?:oyun|gaming|gamer)\\w*(?:\\s+(?:oynamak|oynayan|icin))*\\s+(laptop|notebook|dizustu)(?!.*\\b[rg]tx)","rtx $1"],["\\b(laptop|notebook|dizustu)(\\w*)\\s+oyun\\w*(?:\\s+(?:icin|oynar|oynatir|oynamak))*(?!.*\\b[rg]tx)","$1$2 rtx"],["\\b(laptop|notebook|dizustu)(.*\\d.*)\\s+oyun\\w*(?:\\s+icin)?\\W*$","$1$2 rtx"],["\\b(rtx\\s?\\d{4})(.*?)\\s+rtx\\b(?!\\s?\\d)","$1$2"],["\\b(\\d+(?:[.,]\\d+)?)\\s*watt?\\b","$1w"],["\\b(\\d+)\\s*(?:litre|litrelik)\\b","$1 lt"],["\\bbez\\w*\\s+(\\d)\\s+numara\\b","bezi $1 beden"],["\\b(siyah|beyaz|pembe|mavi|gri|yesil|kirmizi|mor|lacivert|bej|kahverengi)(?:i|u|si|ini|unu|sini|lari|leri)\\b","$1"],["\\b(\\d{1,3})\\s+(?:(?:ile|ila|ve)\\s+)?(\\d{1,3})\\s*bin\\s*(?:tl\\s*)?(?:aras\\w*|civar\\w*)","$1-$2 bin arası"],["\\b(\\d{2,3})\\s*(?:ile|ila|ve)\\s*(\\d{1,3})\\s*bin\\b","$1-$2 bin"],["\\b(\\d{4,6})\\s+(\\d{4,6})\\s*(?:tl\\s*)?aras\\w*","$1-$2 arası"],["\\b(?:gtx|rtx|rx|gt)\\s?\\d{3,4}(?:\\s?(?:ti|xt|super))?\\s+yerine\\b.*","fiyat performans ekran kartı"]],"chat":{"abi":1,"abla":1,"acil":1,"aile":1,"alabilirim":1,"alayim":1,"alinir":1,"alinirmi":1,"alinmali":1,"almak":1,"almaliyim":1,"almaya":1,"alsam":1,"alternatif":1,"alternatifi":1,"altindaki":1,"ama":1,"anneannem":1,"anneme":1,"arada":1,"arkadasima":1,"atar":1,"babama":1,"bakar":1,"bana":1,"baska":1,"bitmis":1,"bolumu":1,"boy":1,"bozuldu":1,"bulunur":1,"butun":1,"buyukce":1,"ceken":1,"cesit":1,"cesitleri":1,"ceyiz":1,"ceyizlik":1,"cikan":1,"cocuguma":1,"cok":1,"dedem":1,"deger":1,"ders":1,"dersler":1,"destekli":1,"diger":1,"duser":1,"dustu":1,"eder":1,"edin":1,"ekonomik":1,"elinizde":1,"en":1,"esime":1,"eski":1,"evde":1,"evim":1,"evime":1,"falan":1,"faturali":1,"fazla":1,"filan":1,"firsat":1,"firsati":1,"firsatlari":1,"fiyatli":1,"fotografi":1,"garantili":1,"garantisi":1,"geciren":1,"gecirme":1,"gecmeyen":1,"genc":1,"gercekten":1,"gerekli":1,"gibi":1,"giden":1,"gosterir":1,"gozukuyor":1,"guzel":1,"hala":1,"hangisini":1,"hepsi":1,"herhangi":1,"hesapli":1,"hic":1,"hoca":1,"hocam":1,"is":1,"isyeri":1,"iyisi":1,"izlemek":1,"kaca":1,"kalabalik":1,"kaldiran":1,"kaliteli":1,"kampanya":1,"kampanyali":1,"kampanyasi":1,"kanka":1,"kardes":1,"kardesim":1,"kardesime":1,"kategorisi":1,"kirildi":1,"kizima":1,"knk":1,"konusunda":1,"kullanan":1,"kullanmak":1,"kutusunda":1,"linki":1,"listesi":1,"luks":1,"lutfen":1,"magazada":1,"maksimum":1,"mantikli":1,"marka":1,"markalari":1,"markasi":1,"memnun":1,"merhabalar":1,"minimum":1,"misiniz":1,"modelleri":1,"mrb":1,"musunuz":1,"naber":1,"nasil":1,"nerde":1,"nerden":1,"nereden":1,"nereye":1,"ogluma":1,"okul":1,"olani":1,"olanini":1,"olanlar":1,"olanlari":1,"oldu":1,"olmasin":1,"olsa":1,"olsun":1,"onerileri":1,"onerir":1,"onerirsin":1,"onerirsiniz":1,"onerisi":1,"orijinal":1,"oynamak":1,"oynar":1,"pardon":1,"pesin":1,"reis":1,"resmi":1,"rica":1,"saglam":1,"satiyor":1,"sayfasi":1,"secenek":1,"secenekleri":1,"selamlar":1,"sence":1,"sevgilim":1,"sevgilime":1,"sey":1,"seyler":1,"sifir":1,"sitede":1,"sitedeki":1,"sizde":1,"slm":1,"soyle":1,"stogu":1,"stoklarda":1,"stokta":1,"taksit":1,"taksitle":1,"taksitli":1,"tasir":1,"tasiyan":1,"tavsiyeleri":1,"tavsiyesi":1,"tesekkur":1,"tesekkurler":1,"trend":1,"tum":1,"ustundeki":1,"varmi":1,"yapilan":1,"yapilmis":1,"yardim":1,"yardimci":1,"yasli":1,"yazan":1,"yeni":1,"yenisi":1,"yeri":1,"yerine":1,"yorumlar":1,"yorumlari":1,"zaman":1},"verb":"^(?!silecek|ekmek|yemek|cakmak|kaymak|tokmak|ayakkab|basamak|parmak|adim|kedi|kopek)[a-z0-9]*(mak|mek|yorum|yoruz|iyor\\w*|uyor\\w*|acag(im|iz|in)\\w*|eceg(im|iz|in)\\w*|acak\\w*|ecek\\w*|abil\\w*|ebil\\w*|irsa|irse|alim|elim|sam|sem|misin\\w*|miyim|dim|dum|tim|arim|erim|irim|urum|arken|erken|irken|mali[kg]\\w*|meli[kg]\\w*|ilan|ulan)$","generic":"(makine|kart|macun|temizleyici|kagi[td]|bez|araba|robot|cihaz|konsol|urun|bakim|alet|set|takim)(si|i|u|su|ler|lar|leri|lari)?","parts":"(kilif|kapak|kapag|koruyucu|canta|kablo|sarj|adaptor|tutucu|stand|aski|aparat|kumanda|batarya|pil|torba|kordon|kayis|yedek|box)(i|u|si|su|lari|leri|lar|ler)?","devices":["Televizyon","Akıllı telefon","Dizüstü bilgisayar","Masaüstü bilgisayar","Tablet","Akıllı saat","Oyun konsolu","Kulaklık","Oyuncu kulaklığı","Robot süpürge","Dikey süpürge"],"extras":["Telefon aksesuarı","Kablo ve adaptör","Bilgisayar ve tablet aksesuarı"],"vital":"alet|beslenme|yaslanma|kirisiklik|sarji?|duvar|leke|gunes|kitabi?|ethernet|hdmi|(kopek|kedi|kus|balik|hali|sac|dis|arac|oto|bulasik|ankastre|cop|soba|lastik|aku)\\w{0,3}","quiet":"oyun|oyuncu|gaming|bilgisayar|bebek","traits":"(en|hafif|sessiz|kucuk|buyuk|ince|katlanabilir|kablosuz|kablolu|su|gecirmez|bluetooth|sarjli|dokunmatik|akilli|mini|rgb)(i|si|u)?","gift":"hediye(?!\\s+(?:cek|kart))|(\\b(anne|baba|sevgili|esi|kardesi|arkadasi)\\w*\\b.*\\bne\\s+al)","who":[["\\b(anne|annem|anneanne|babaanne|teyze|hala|abla|kadin|kiz\\s+arkadas)\\w*",[["Parfüm","kadin"],["Çay makinesi",""],["Kahve makinesi",""],["Saç bakımı","duzlestir|kurutma|sekillendir"],["Çanta","kadin"],["Airfryer",""],["Termos",""]]],["\\b(baba|dede|amca|dayi|abi|erkek)\\w*",[["Tıraş ve epilasyon","tiras makine"],["Parfüm","erkek"],["Saat","erkek"],["Kahve makinesi",""],["Kulaklık",""],["Termos",""],["El aletleri",""]]],["\\b(cocu|oglu|kizim|yegen|bebe)\\w*",[["Oyuncak",""],["Kulaklık",""],["Akıllı saat",""],["Bisiklet",""],["Tablet",""]]],["",[["Parfüm",""],["Kulaklık",""],["Akıllı saat",""],["Kahve makinesi",""],["Termos",""],["Saat",""]]]],"money":200000,"this":"\\b(?:buna|yanina|bununla|bunun\\s+icin|bu\\s+(?:islemci|anakart)\\w*|ona)\\b","part":"(ryzen\\s+\\d\\s+\\w+|i[3579][\\s-]?\\d{4,5}\\w*|ultra\\s+\\d\\s+\\w+|\\b[abhxz]\\d{3}\\w?\\b)","units":{"parca":" parça","kapili":" kapılı","fanli":" fanlı","gr":" gram","metre":" metre","inc":" inç","beden":" beden","numara":" numara","kisilik":" kişilik","lt":" litre","gb":" GB","tb":" TB","mhz":" MHz","hz":" Hz","w":" W","btu":" BTU","kg":" kg","mah":" mAh","programli":" programlı","megapiksel":" megapiksel"},"hue":"(siyah|beyaz|pembe|mavi|gri|yesil|kirmizi|mor|lacivert|bej|kahverengi|turuncu|sari|erkek|kadin|cocuk|unisex)","two":["webcam","drone","ocak","davlumbaz","kartus","fan","blender","kaban","tava"],"tips":[["yazilim|kod\\s+yaz|kodlama|programlama","laptop|notebook|dizustu|bilgisayar","Yazılım için 16 GB bellek ve 512 GB SSD rahat çalışır; i5 ya da Ryzen 5 sınıfı bir işlemci yeter, harici ekran kartı şart değil."],["mimarlik|muhendislik|tasarim|video\\s+(duzen|kurgu|montaj)|kurgu|autocad|photoshop","laptop|notebook|dizustu|bilgisayar","Mimarlık, 3D ve video işlerinde harici ekran kartı (RTX gibi), en az 16 GB bellek ve 512 GB SSD iste; bütçen yeterse 32 GB bellek fark eder."],["\\b(ofis|okul|universite|ogrenci|ders)","laptop|notebook|dizustu|bilgisayar|labtop","Ders ve ofis işlerinde 8-16 GB bellek ve 256-512 GB SSD yeter; çantada taşıyacaksan ağırlığına da bak."],["ofis","monitor","Ofis işinde 24-27 inç, IPS panel ve yüksekliği ayarlanan ayak yeter; yüksek Hz’e para vermen gerekmez."],["ps5","monitor|televizyon|\\btv\\b","PS5 en çok 4K 120 Hz görüntü verir; bunun için ekranda HDMI 2.1 olmalı."],["cizim","tablet","Çizim için tabletin kalem desteği olmalı; kalemin kutudan çıkıp çıkmadığına mağaza sayfasında bak."],["[34]\\s+kisilik\\s+aile","buzdolab","3-4 kişiye 400-500 litre yeter; önce koyacağın yerin enini ve boyunu ölç."],["evcil\\s+hayvan|kedi|kopek","supurge","Tüy için emiş gücü yüksek, fırçasına tüy dolanmayan ve kendini boşaltabilen modeller daha rahattır."],["alerji","hava","Alerji için HEPA filtreli olmasına, odanın metrekaresine yetmesine ve filtre fiyatına bak."]],"alias":[["\\ba\\+* enerji","aenerji"],["\\bb\\+* enerji","benerji"],["\\bc\\+* enerji","cenerji"],["\\bd\\+* enerji","denerji"],["\\be\\+* enerji","eenerji"],["\\bf\\+* enerji","fenerji"],["\\bg\\+* enerji","generji"],["\\bmini\\s?led","miniled"],["\\busb\\W?c\\b","typec"],["\\bbe quiet","bequiet"],["\\b(mi|smart) band\\b","miband"],["cocuk kitabi","cocukkitabi"],["kahve fincani|fincan (takim|set)","kahvefincani"],["\\b2[.]1\\b","21kanal"],["\\b3[.]1\\b","31kanal"],["\\b5[.]1\\b","51kanal"],["\\b7[.]1\\b","71kanal"],["\\bcurved?\\b","kavisli"],["\\bdigital\\b","dijital"],["\\bfull\\s?hd\\b","fhd"],["\\bweb\\s?kamera","webcam"],["\\btype\\W?c\\b","typec"],["\\bseries x\\b","seriesx"],["\\bseries s\\b","seriess"],["\\bwireless\\b","kablosuz"],["\\b(waterproof|ip[x56][5-9])\\b","gecirmez"],["\\bblack\\b","siyah"],["\\bwhite\\b","beyaz"],["\\bpink\\b","pembe"],["\\b(grey|gray)\\b","gri"],["\\bsilver\\b","gumus"],["\\bpurple\\b","mor"],["\\bgreen\\b","yesil"],["\\bblue\\b(?!tooth)","mavi"],["(^|[^k] )renkli lazer","renklilazer"],["^(?=.*yazici)(?=.*\\bwi\\W?fi)","kablosuz"],["\\b2\\W?l[iu]\\b","2lu"],["\\b3\\W?l[iu]\\b","3lu"],["\\b4\\W?l[iu]\\b","4lu"],["\\b5\\W?l[iu]\\b","5lu"]],"without":"\\b([a-z0-9]{2,})\\s+(?:marka\\s+)?(?:olmasin|istemiyorum|istemem|haric|disinda|olmayan\\w*|degil)\\b","notThing":{"bu":1,"bunlar":1,"bunu":1,"cok":1,"fazla":1,"gerek":1,"kadar":1,"onemli":1,"pahali":1,"sart":1,"tl":1,"ucuz":1},"more":"(peki )?(baska( marka| renk)?|digerleri|diger|devami|devam|sonraki|daha)( (goster|var mi|ne var|neler var|secenek|secenekler|urun|model))?( var mi| goster)?|(hic ?birini|bunlari|hicbiri) begenmedim|begenmedim","adj":"(?!(?:gozlu|havlu|terli)$)[a-z]{4,}(?:li|lu|siz|suz)|siyah|beyaz|pembe|mavi|gri|yesil|kirmizi|mor|lacivert|bej|kahverengi|gumus|altin|sari|turuncu|kizil|sarisin|kumral|erkek|kadin|kiz|cocuk|unisex|x{0,3}s|x{0,3}l|m|\\d{1,3}|\\d+(?:gb|tb|inc|hz|mhz|kg|lt|mah|w|btu|ml|mm|kisilik|kanal|programli|numara|beden|parca|kapili|fanli)|[a-g]enerji|ankastre|\\d+\\s?litre.*|wifi|pro|max|plus|mini|katlanir|katlanabilir|hafif|sessiz|ince|kalin|buyuk|kucuk|genis|uzun|kisa|yumusak|sert|dayanikli|guclu|hizli|dijital|manuel|otomatik|kuru|yagli|tek|cift|kaliteli|orijinal|deri|keten|yun|pamuk|kumas|metal|ahsap|nesil|titanyum|gen\\d|oversize|kislik|yazlik|mevsimlik|manyetik|mekanik|optik|membran|dokunmatik|tasinabilir|portatif|seffaf|transparan|rahat|klasik|vintage|retro|modern|dogal|organik|antibakteriyel|parlak|mat|saten|yuvarlak|kare|oval|asimetrik|yuksek|dusuk|alcak|paslanmaz|sizdirmaz|gecirmez|ayarlanabilir|inverter|alttan|ustten|onden|kendinden|midi|maxi|slim|analog|dikey|yatay|profesyonel|egitici|kompakt|soguk|sicak|acik|koyu|on|arka|bel|dar|cam|granit|celik|porselen|seramik|plastik|bambu|silikon|bakir|krom|kadife|suet|kasmir|odunsu|ciceksi|meyvemsi|sekersiz|sade|desensiz|bordo|haki|vizon|ekru|fume|antrasit|lila|turkuaz|somon|hardal|krem\\s+rengi|\\d+\\s?yas\\w*|yas|gr|\\d+(?:gr|metre)|\\dz\\dlt|kokusuz|ultra|programlanabilir|suya|sivi|faktor|spf|am[45]|lga\\w*|ddr[345]|\\d+v|jant|vites|gliserin\\w*|glycerin|keratin|argan|retinol|niasinamid|hyaluronik|kolajen|vitaminli","notOurs":"(?:yata[kg]|yorgan|yasti[kg]|cekyat|kanepe|gardirop|gardrop|komodin|sifonyer|hali|kilim|perde|bornoz|terli[kg]|sandalet|cizme|babet|kemer|kravat|gomle[kg]|elbise|ete[kg]|bluz|kaza[kg]|hirka|sort|tayt|esofman|pijama|sutyen|cora[pb]|atlet|boxer|mayo|bikini|sapka|bere|atki|eldiven|yagmurlu[kg]|yele[kg]|icli[kg]|yuzu[kg]|kolye|kupe|bilezi[kg]|semsiye|valiz|bavul|defter|ajanda|ampul|priz|klozet|testere|cekic|tornavida|pense|jenerator|merdiven|gubre|tohum|lasti[kg]|silece[kg]|kask|dambil|halter|raket|forma|krampon|paten|kaykay|cadir|olta|mangal|semaver|surahi|projeksiyon|projektor|tripod|gimbal|gitar|teyp|telsiz|navigasyon|emzi[kg]|biberon|lego|puzzle|yapboz|tasma|zeytinyagi|makarna|peynir|cips|rimel|jilet|hamak|vantilator|termosifon|sofben|aspirator|mikser|termometre|battaniye|teleskop|kilit|parke|mp3|ufo|bilekli[kg]|sigara|toner|silah|besi[kg]|baza)(?:lar|ler)?(?:i|u|si|su|in|un)?","notPair":"(?:^|\\s)(vr\\s+gozlu\\w*|sanal\\s+gerceklik\\w*|tv\\s+box\\w*|bebek\\s+ev\\w*|nem\\s+alma\\w*(?:\\s+cihaz\\w*)?|(?:\\w+\\s+)?filtresi|5k\\s+monitor\\w*|akilli\\s+ev(?:\\s+sistem\\w*)?|(?:masa|kutu)\\s+oyun\\w*|(?:alet|bel|beslenme|bisiklet|kamp)\\s+canta\\w*|yuzme\\s+gozlu\\w*|cizgi\\s+roman\\w*|ders\\s+kita\\w*|masa\\s+(?:saat|ortu)\\w*|(?:mutfak\\s+)?bicak\\s+(?:set|takim)\\w*|mutfak\\s+bica\\w*|park\\s+sensor\\w*|apple\\s+tv|(?:kesme|tirmalama)\\s+taht\\w*|kas\\s+kalem\\w*|(?:boya|silikon)\\s+tabanca\\w*|(?:uzatma|takviye)\\s+kablo\\w*|dus\\s+bas\\w*|barfiks\\w*(?:\\s+\\w+)?|masaj\\s+koltu\\w*|kiyma\\s+makine\\w*|elektrikli\\s+tencere\\w*|pilav\\s+pisir\\w*|alt\\s+acma\\s+\\w+|sut\\s+pompa\\w*|oda\\s+koku\\w*|diz\\s+destek\\w*|diz\\s+desteg\\w*|sivi\\s+sabun\\w*|(?:whey|protein)(?:\\s+(?:toz|bar|whey)\\w*)?|pisik\\s+krem\\w*|(?:hediye|steam)\\s+(?:cek|kart)\\w*|su\\s+sebil\\w*|alarm\\s+sistem\\w*|ayak\\s+masaj\\w*(?:\\s+\\w+)?)$|^(?:.*[a-z]\\s)?jant(?:i|lar|lari)?$|^(?:tuval|lif|sut|kola|top|bant|musluk|cicek|araba|otomobil|araba\\s+kokusu|vitamin|seker|tuz|sakiz|zeytin|recel|yogurt|kombi|spot|anahtar|yapistirici|makas|silgi)$|^(?!.*\\b(?:kagit|islak|bebek|rulo|mutfak)\\b).*\\bhavlu(?:su|lari|lar)?$","shelves":[["pudra(si)?",["Makyaj"],"bebek"],["canta(si|lar|lari)?",["Çanta"],"laptop|notebook|telefon|tablet|drone|kamera|konsol|dizustu|bisiklet|makyaj|termos"],["krem(i|ler|leri)",["Cilt bakımı","Saç bakımı","Tıraş ve epilasyon"],"kahve"],["kalem(i|ler|leri)?",["Kırtasiye"],"goz|kas|dudak|makyaj|tablet|ipad|dokunmatik|cizim"],["bebek deterjan\\w*",["Çamaşır deterjanı"],"supurge|biberon"]],"family":[["\\b(zenbook|vivobook|expertbook|victus|omen|pavilion|thinkpad|ideapad|thinkbook|aspire|matebook|inspiron|latitude|vostro|macbook|elitebook|probook|omnibook|loq)\\b",["Dizüstü bilgisayar"]],["\\b(samsung|galaxy)\\s+(galaxy\\s+)?[asm]\\d{2}\\b|\\bredmi\\s+(note\\s+)?\\d|\\bpoco\\b|\\bxiaomi\\s+\\d{2}[tc]?\\b|\\boppo\\s+(reno|find|a\\d)|\\bz\\s?(flip|fold)|\\b(pixel|honor|realme)\\s+\\d",["Akıllı telefon"]],["\\bw[hf]\\W?\\d{4}|\\bairpods\\b",["Kulaklık","Oyuncu kulaklığı"]]],"series":"rtx|rx|gtx|gt|xt|xtx|ti|super|core|ryzen|radeon|geforce|pro|max|ultra|plus|mini","pairs":"(macbook|ipad|airpods|playstation|watch) (pro|air|neo|mini|max|portal|ultra)","clings":"\\b(icin|olsun|bolmeli|uyumlu\\w*)\\W*$","priceOnly":"\\W*(peki\\s+)?(kac\\s+(para|tl|lira)|kac\\s+(adet|tane)\\w*(\\s+var)?|fiyat\\w*(\\s+(ne|kac|nedir|ne\\s+kadar))?|ne\\s+kadar)\\W*","noOrder":"Bu ürünleri buna göre sıralayacak kadar bilgim yok; ürün sayfalarındaki özelliklere bakabilirsin.","two2":"ag|vr|tv|pc|hp|lg","onlyBrands":"Marka tek başına yetmiyor; ne aradığını da yaz, örneğin “asus mu msi mı ekran kartı”.","moreText":"Sıradakiler:","noMore":"Bu aramada gösterecek başka ürün kalmadı. Bütçeni ya da istediğin markayı yazarsan yeniden bakarım.","askAgain":"Ne aradığını yazar mısın? Bir ürün, marka ya da kategori adı yeter.","whatIs":"(?:\\bnedir|\\bne\\s+demek|\\bne\\s+ise\\s+yarar)\\W*$","whatNote":"Bunun kısa anlatımı bende yok; adında geçen ürünler şunlar.","shops":[["trendyol","Trendyol"],["hepsiburada","Hepsiburada"],["amazon","Amazon"],["n11","n11"],["media\\s?markt","MediaMarkt"],["vatan(?:\\s+bilgisayar)?","Vatan Bilgisayar"],["teknosa","Teknosa"],["itopya","İtopya"],["ince\\s?hesap","İnceHesap"],["sinerji","Sinerji"],["pttavm","PttAVM"],["boyner","Boyner"],["gratis","Gratis"],["rossmann","Rossmann"],["ciceksepeti","Çiçeksepeti"],["game\\s?garaj","Game Garaj"],["migros","Migros"],["a101","A101"],["bim","BİM"]],"shopAsk":"^\\W*(?:peki\\s+)?(?:%s)\\w*(?:\\W(?:da|de|dan|den|nin|un|in|yi|i))?\\s+(?:da\\s+|de\\s+)?(?:(var\\s+mi|yok\\s+mu)|(?:fiyat\\w*\\s+)?(?:da\\s+|de\\s+)?(?:goster|bak|oku|karsilastir|dahil|ekli)\\w*.*|(guvenilir|guvenli)\\w*\\s+mi)\\W*$"};
var M={'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u','İ':'i','I':'i','Ç':'c','Ğ':'g','Ö':'o','Ş':'s','Ü':'u','Â':'a','Î':'i','Û':'u'};
function flat(s){return String(s||'').split('').map(function(c){return M[c]||(c.toLowerCase()||c).charAt(0)}).join('')}
function all(p){return new RegExp('^(?:'+p+')$')}
var PH=T.ph.map(function(r){return [r[0],r[1]]}),VERB=new RegExp(T.verb),GIFT=new RegExp(T.gift);
function tidy(raw){raw=String(raw||'');PH.forEach(function(r){var re=new RegExp(r[0],'g'),f=flat(raw),out='',at=0,m;
 while((m=re.exec(f))){if(!m[0]){re.lastIndex++;continue}var from=m.index;
  /* where each group stands: searched in order inside the match (the groups of these tables never overlap) */
  var pos=[],k=0;for(var i=1;i<m.length;i++){if(m[i]===undefined){pos[i]=null;continue}var p=m[0].indexOf(m[i],k);pos[i]=[from+p,from+p+m[i].length];k=p+m[i].length}
  out+=raw.slice(at,from)+r[1].replace(/\$(\d)/g,function(_,n){return pos[n]?raw.slice(pos[n][0],pos[n][1]):''});at=from+m[0].length}
 raw=out+raw.slice(at)});return raw}
function near(a,b){if(a.charAt(0)!==b.charAt(0)||Math.abs(a.length-b.length)>1)return false;var i=0;while(i<Math.min(a.length,b.length)&&a[i]===b[i])i++;
 return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||a.length>i+1&&b.length>i+1&&a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)}
S.HUE=all(T.hue);S.TWO=T.two;
S.tip=function(raw){var t=flat(raw),r=T.tips.filter(function(x){return new RegExp(x[0]).test(t)&&new RegExp(x[1]).test(t)})[0];return r?r[2]:new RegExp(T.whatIs).test(t)&&!/fiyat|kac|\ben\s/.test(t)?T.whatNote:''};
var AL=T.alias.map(function(r){return [new RegExp(r[0]),r[1]]}),MORE=all(T.more);
S.alsoKnown=function(n){var t=flat(n);return AL.filter(function(r){return r[0].test(t)}).map(function(r){return r[1]})};
S.without=function(raw){var f=flat(raw),re=new RegExp(T.without,'g'),out='',no=[],at=0,m;while((m=re.exec(f)))if(!T.notThing[m[1]]){out+=raw.slice(at,m.index)+' ';no.push(m[1]);at=m.index+m[0].length}return [(out+raw.slice(at)).trim(),no]};
S.MORE_TEXT=T.moreText;S.NO_MORE=T.noMore;S.ASK_AGAIN=T.askAgain;
S.more=function(raw){return MORE.test(flat(raw).replace(/[^a-z0-9]+/g,' ').trim())};
S.shares=function(l){var c={},top='';l.forEach(function(it){c[it.l]=(c[it.l]||0)+1});Object.keys(c).forEach(function(x){if(!top||c[x]>c[top])top=x});return [top,(c[top]||0)/(l.length||1)]};
S.verbish=function(w){return VERB.test(w)};
S.shop=function(raw,stores){var t=flat(raw),i,m,n;if(!stores||!stores.length)return '';for(i=0;i<T.shops.length;i++){m=t.match(new RegExp(T.shopAsk.replace('%s',T.shops[i][0])));if(!m)continue;n=T.shops[i][1];
 if(m[2])return 'Mağazaları puanlamıyoruz. '+n+' ya da başka bir pazaryerinde ürünü satan satıcının adına, puanına ve iade koşuluna bak; ödemeyi yalnızca mağazanın kendi sitesinde yap.';
 if(stores.indexOf(n)>=0)return 'Evet, '+n+' fiyatlarını okuyoruz. Ürün adını yazarsan hangi mağazada kaç lira olduğunu gösteririm.';
 return n+' fiyatlarını şu an okumuyoruz. Okuduğumuz mağazalar: '+stores.join(', ')+'.'}return ''};
S.near=near;S.flat=flat;S.tidy=tidy;S.CHAT=T.chat;S.GENERIC=all(T.generic);S.PARTS=all(T.parts);S.VITAL=all(T.vital);S.QUIET=all(T.quiet);S.TRAITS=all(T.traits);S.DEVICES=T.devices;S.EXTRAS=T.extras;
S.guess=function(w,l){if(w.length<5||!/^[a-z]+$/.test(w)||/^series/.test(w))return '';for(var i=0;i<l.length;i++)if(l[i].length>4&&near(w,l[i]))return l[i];return ''};
S.told=function(l){return l.filter(function(w){var f=flat(w);return (f.length>2||/\d/.test(w))&&!T.chat[f]&&!VERB.test(f)}).slice(0,3)};
S.headless=function(before,w){var f=flat(w);return !!before&&!S.HUE.test(f)&&f.length>3&&/(si|su|[^l][iu])$/.test(f)&&!/(li|lu|siz|suz|ci|cu)$/.test(f)&&!T.chat[f]&&!VERB.test(f)};
var UNIT=new RegExp('(^|[^0-9a-zçğıöşü])([0-9]+)('+Object.keys(T.units).join('|')+')(?![0-9a-zçğıöşü])','g');
S.spelled=function(s){return s.replace(/(\d)z(\d)lt/g,'$1,$2 litre').replace(UNIT,function(_,a,n,u){return a+n+T.units[u]}).replace('geçirmez','su geçirmez').replace('su su ','su ').replace('seriesx','series x').replace('seriess','series s').replace('typec','type-c').replace(/([a-g])enerji/g,'$1 enerji').replace('kahvefincanı','kahve fincanı').replace('çocukkitabı','çocuk kitabı').replace('bequiet','be quiet').replace('renklilazer','renkli lazer').replace('miband','mi band').replace('1kanal','.1 kanal').replace(' ped',' pad')};
var ADJ=all(T.adj);S.ONLY_BRANDS=T.onlyBrands;S.adj=function(l){return l.length>0&&l.every(function(w){return ADJ.test(flat(w))})};
S.inContext=function(raw,last){var m;if(['Akıllı telefon','Tablet','Dizüstü bilgisayar','Masaüstü bilgisayar'].indexOf(last.cat)>=0&&(m=flat(raw).match(/^\W*(?:peki\s+)?(?:(?:ram|bellek|ssd|disk|hafiza)\w*\s+)?(\d+)\s*(gb|tb)(?:\s+(?:ram|bellek|ssd|disk|hafiza)\w*)?(?:\s+(?:olsun|olan\w*|var\s+mi|li|lu))?\W*$/)))return m[1]+' '+m[2];return raw};
var NO1=all(T.notOurs),NO2=new RegExp(T.notPair),FAM=T.family.map(function(r){return [new RegExp(r[0]),r[1]]});
S.NOT_OURS=NO1;S.SERIES=all(T.series);S.PAIRS=all(T.pairs);S.CLINGS=new RegExp(T.clings);S.PRICE_ONLY=all(T.priceOnly);S.NO_ORDER=T.noOrder;S.TWO_LETTERS=all(T.two2);
S.absent=function(asked,catWord){var l=flat(asked).split(/\s+/).filter(Boolean),at=-1;if(NO2.test(l.join(' ')))return true;l.forEach(function(w,i){if(NO1.test(w))at=i});
 return at>=0&&!catWord(l[at])&&!l.slice(at+1).some(function(w){return catWord(w)||S.GENERIC.test(w)||S.headless('x',w)||/^[a-z]{3,}(ma|me)$/.test(w)})};
S.shelf=function(asked){var t=flat(asked),r=T.shelves.filter(function(x){return new RegExp('(?:^|\\s)(?:'+x[0]+')$').test(t)&&!new RegExp(x[2]).test(t)})[0];return r?r[1]:[]};
S.family=function(raw){var t=flat(raw),r=FAM.filter(function(x){return x[0].test(t)})[0];return r?r[1]:[]};
S.leftOut=function(l){return '“'+S.spelled(l.join(' '))+'” yazan ürün bulamadım; onu çıkarıp baktım.'};
S.gift=function(t,items,money){if(!GIFT.test(t))return null;var s=T.who.filter(function(r){return !r[0]||new RegExp(r[0]).test(t)})[0][1],top=(money||T.money)*1.05,out=[];
 function score(it){return (it.r/10*it.rc+63)/(it.rc+15)}
 s.forEach(function(x){var re=x[1]?new RegExp(x[1]):null,l=items.filter(function(it){return it.l===x[0]&&it.r&&it.rc>=5&&it.v>=top*0.2&&it.v<=top&&(!re||re.test(flat(it.n)))});
  if(l.length)out.push(l.sort(function(a,b){return score(b)-score(a)||a.v-b.v||a.id-b.id})[0])});
 if(out.length<2)return null;
 return {items:out.slice(0,5),text:'Hediye için '+Math.round((money||T.money)/100).toLocaleString('tr-TR')+' TL’ye kadar, birbirinden farklı türlerde ve yorumları iyi olan ürünleri seçtim.'+(money?'':' Bütçeni de yazarsan ona göre seçerim, örneğin “anneme hediye 5.000 TL”.')}};
S.thisOne=function(raw,name){var f=flat(raw),p=flat(name).match(new RegExp(T.part)),m=f.match(new RegExp(T['this']));
 return m&&p&&/uy|anakart|islemci|ram|bellek/.test(f)?raw.slice(0,m.index)+p[1]+' ile'+raw.slice(m.index+m[0].length):raw};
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
if(s==='drop')order.sort(function(a,b){return (key(a,'fall')||key(a,'change'))-(key(b,'fall')||key(b,'change'))});else if(s==='cheap')order.sort(function(a,b){return (key(a,'price')||1e12)-(key(b,'price')||1e12)});
else if(s==='dear')order.sort(function(a,b){return key(b,'price')-key(a,'price')});else if(s==='stores')order.sort(function(a,b){return key(b,'stores')-key(a,'stores')});
if(s)order.sort(function(a,b){return key(a,'old')-key(b,'old')});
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
function wordsOf(it){if(!it._w)it._w=words(it.n.replace(/tek\s+renkli/i,'tekrenkli')+' '+it.b+' '+it.l+' '+it.m);return it._w}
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
/* 0.172.0: the search box reads a search the way the assistant does (kapisAsk, below): "aypon", "20 bin tl telefon", "en ucuz rtx 5070",
   "anneme hediye". What it finds comes first; products that only share the words come after, in the second tier. A product one step away
   from the asked model ("RTX 5060 Ti" for "rtx 5060") stands behind the model itself. Nothing typed leaves the browser. */
var STEP={ti:1,'super':1,xt:1,xtx:1,gre:1,pro:1,max:1,ultra:1,plus:1,fe:1,mini:1,lite:1,air:1,edge:1};
function astray(it,qw){var n=wordsOf(it);return qw.some(function(w){if(!/[0-9]/.test(w))return false;var i=n.indexOf(w);return i>=0&&STEP[n[i+1]]===1&&qw.indexOf(n[i+1])<0})?1:0}
function find(items,q){var hits=search(items,q),qw=words(q),a=null,ids={},mine={},near,later,list,res;
 try{a=window.kapisAsk?window.kapisAsk(q,items):null}catch(e){a=null}
 if(!hits.length&&a&&!a.list.length&&a.near.length){res=a.near.slice();res.first=res.length;res.said=a.said;res.far=true;return res}
 /* "ps5 pro": the disks that say "PS5" are no answer; the consoles are, with a word about "pro" */
 var other=a&&a.left.length&&hits.length&&a.list.length&&!hits.some(function(it){return a.list.some(function(x){return x.l===it.l})});
 if(!a||!a.list.length||hits.length&&a.left.length&&!other){list=hits.slice(0,hits.first);later=hits.slice(hits.first)}
 else{a.list.forEach(function(it){ids[it.h]=1});near=hits.filter(function(it){return ids[it.h]});near.forEach(function(it){mine[it.h]=1});
  list=a.sorted?a.list:near.concat(a.list.filter(function(it){return !mine[it.h]}));later=hits.filter(function(it){return !ids[it.h]});
  if(a.odd.length){a.odd.forEach(function(it){ids[it.h]=2});later=later.filter(function(it){return ids[it.h]!==2});if(a.sorted)later=a.odd.concat(later);else list=list.concat(a.odd)}}
 if(!a||!a.sorted)list=list.map(function(it,i){return [astray(it,qw),i,it]}).sort(function(x,y){return x[0]-y[0]||x[1]-y[1]}).map(function(x){return x[2]});
 res=list.concat(later);res.first=list.length;res.sorted=!!(a&&a.sorted);if(a&&(!hits.length||other)){res.said=a.said;res.left=a.left}return res}
function money(k){return (k/100).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL'}
/* 0.43.0 compact index: categories once, rows as arrays (name, brand, category, image, price in kuruş, + shipping, stores, page) */
function unpack(d){if(Array.isArray(d))return d;var c=d.c;return d.p.map(function(r){var x=c[r[2]];return {n:r[0],b:r[1],m:x[0],l:x[1],k:x[2],a:x[3],
i:r[3]?'img/'+r[3]:'',v:r[4],p:r[4]?money(r[4])+(r[5]?' + kargo':''):'stokta yok',s:r[6],h:'urun/'+r[7]+'',id:+String(r[7]).split('-').pop(),x:r[5],c:r[8]||0,r:r[9]||0,rc:r[10]||0,bs:r[11]||0,u:r[12]||0}})}
var cache=null;function load(src){if(!cache)cache=fetch(src).then(function(r){return r.json()}).then(unpack);return cache}
window.kapisCatalogue=function(){var f=document.querySelector('form.search');return load((f?f.dataset.root:'')+'assets/katalog.json')};window.kapisFind=find;window.kapisNames=names;   /* 0.90.0: the assistant's category guess uses the same word rule */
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
else load(src).then(function(items){var hits=find(items,q),said=hits.said?' · '+hits.said:'',far=hits.far,left=hits.left||[],extra=also(items,q,hits),later={};hits.slice(hits.first).forEach(function(it){later[it.h]=1});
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
if(far){head.textContent='"'+q+'"'+said+' için ürün yok; fiyatı en yakın olanlar:';box.appendChild(grid(hits,8));return}
var bar=el('div','filters'),lab=el('label','note','Sırala');lab.htmlFor='sort';bar.appendChild(el('span'));bar.lastChild.style.marginLeft='auto';bar.appendChild(lab);bar.appendChild(sel);
var note=el('p','note',(left.length?'“'+left.join(' ')+'” yazan ürün bulamadım; onu çıkarıp baktım. ':'')+(hits.sorted?'"Önerilen" sırası: önce aramandaki fiyata ya da isteğe en iyi uyanlar.':'"Önerilen" sırası: önce aradığın kategorideki ürünler, sonra aradığın kelimelere en iyi uyanlar.')+' Başka bir sıralama da bu gruplar içinde sıralar. Mağazalar ya da markalar sıra için ödeme yapmaz; ortaklık sırayı etkilemez.');
if(only&&groups[only]){var g=groups[only];head.textContent='"'+q+'" · '+g.m+' › '+g.l+rng+' ('+g.items.length+')';
var back=el('a','chip','← Tüm sonuçlar');back.href=link('');box.appendChild(back);box.appendChild(bar);box.appendChild(note);box.appendChild(grid(g.items,120));return}
head.textContent=hits.length?'"'+q+'"'+said+rng+' için '+hits.length+' ürün, '+order.length+' kategoride':'"'+q+'"'+rng+' için doğrudan ürün bulunamadı.';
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
function show(){var q=input.value.trim();if(q.length<2){ac.hidden=true;return}load(src).then(function(items){var hits=find(items,q),seen={},cats=[];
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
var SUFFIX=['larinin','lerinin','lardan','lerden','larda','lerde','lara','lere','nda','nde','larinda','lerinde','larini','lerini','larin','lerin','lari','leri','lar','ler','sini','sunu','nin','nun','ini','unu','in','un','ni','nu','den','dan','ten','tan','de','da','te','ta','yi','yu','si','su','im','um','m','i','u','e','a'];
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function link(text,href){var a=el('a','',text);a.href=/^(https?|mailto):/.test(href)?href:root+href;if(/^https?:/.test(href)){a.target='_blank';a.rel='noopener'}return a}
function tl(k){return Math.round(k/100).toLocaleString('tr-TR')+' TL'}
function num(s){return parseFloat(String(s).replace(/\./g,'').replace(',','.'))}
var info={stores:[],bot:'',mains:[]};var infoLoad=null;
/* 0.132.0: buying questions and product facts (app/know_how.py) come with the first question, not with every page */
var K=null,KL=null,FACT={},MON=null;
function loadKnow(){if(!KL)KL=new Promise(function(ok){var s=document.createElement('script');s.src=root+'assets/bilgi.js?v=1590';s.onload=function(){K=window.kapisKnow||null;ok()};s.onerror=function(){ok()};document.head.appendChild(s)});return KL}
function getJson(path){return fetch(root+path).then(function(r){return r.ok?r.json():null}).catch(function(){return null})}
function getFacts(a){return a in FACT?Promise.resolve():getJson('assets/ozellik/'+a+'.json').then(function(d){FACT[a]=d})}
function getMonth(){return MON?Promise.resolve():getJson('assets/fiyat30.json').then(function(d){MON=d||{}})}
function loadInfo(){if(!infoLoad)infoLoad=fetch(root+'assets/asistan.json').then(function(r){return r.json()}).then(function(d){info=d;return d}).catch(function(){return info});return infoLoad}

/* ---- the catalogue's own words: a query word counts only if some product word starts with it ---- */
var vocab=null;
var vocabItems=[];
function buildVocab(items){vocabItems=items;var seen={};items.forEach(function(it){if(!it._w)it._w=words(it.n.replace(/tek\s+renkli/i,'tekrenkli')+' '+it.b+' '+it.l+' '+it.m);
 var nm=fold(it.n).replace(/(\d)\.(\d{3})\b/g,'$1$2'),j=nm.match(/\d+\s*(tb|gb|mb|mhz|btu|hz|w|mah|inc|inch|mm|cm|lt|l|kg|gr|metre|ml|beden|numara|kisilik|programli|megapiksel|parca|kapili|fanli)\b/g),m,re;if(j)j.forEach(function(x){it._w.push(x.replace(/\s+/g,''))});
 re=/(^|[^\d.,])(\d)[.,](\d)\s*(?:litre|lt|l)\b/g;while((m=re.exec(nm)))it._w.push(m[2]+'z'+m[3]+'lt');
 re=/(^|[^\d.,])(\d+)([.,]\d+)?\s*(?:litre|lt|l)\b/g;while((m=re.exec(nm)))if(!m[3]||+m[2]>3)it._w.push(m[2]+'lt');   /* 0.157.0: "5,6 L" is a 5 litre one */
 re=/(\d{2})(?:[.,](\d))?\s*(?:"|”|''|inç|inch)/g;while((m=re.exec(it.n))){it._w.push(m[1]+'inc');if(+(m[2]||0)>4)it._w.push((+m[1]+1)+'inc')}   /* 32", 31,5 inç */
 re=/\b([a-z]+) (?=(\d)(?![\w.,]))/g;while((m=re.exec(nm)))it._w.push(m[1]+m[2]);   /* "redmi watch 5" = watch5 */
 if(/\bm\.?2\b/.test(fold(it.n)))it._w.push('m2');it._w=it._w.concat(S.alsoKnown(it.n));it._w.forEach(function(w){seen[w]=1})});vocab=Object.keys(seen).sort();vset=seen}
var vset={},BR=null,BA={},COMMON=null;
/* 0.157.0: a word that some product really has. "diş" is one, so it is not the start of "disk" */
function exists(w){return vset.hasOwnProperty(w)}
function known(w){if(w.length<2)return false;var lo=0,hi=vocab.length;while(lo<hi){var mid=(lo+hi)>>1;if(vocab[mid]<w)lo=mid+1;else hi=mid}return lo<vocab.length&&(vocab[lo]===w||(w.length>4||w.length>2&&/[0-9]/.test(w))&&vocab[lo].indexOf(w)===0)}
/* a category word x and a question word w: the same word, or w is a half-typed x */
function partOf(x,w){return x===w||same(x,w)||names(x,w)||(w.length>2&&!exists(w)&&x.indexOf(w)===0)}
function isBrand(w){if(!BR){BR={};vocabItems.forEach(function(it){var l=words(it.b);l.forEach(function(x){BA[x]=1});if(l.length===1)BR[l[0]]=1})}return BR.hasOwnProperty(w)}   /* "french" of French Avenue is no brand */
/* the word a misspelt one was meant to be ("mause"): category words first, then everyday names, brands and common name words */
function guess(w){if(!COMMON){isBrand('');var n={};vocabItems.forEach(function(it){var s={};words(it.n).forEach(function(x){if(!s[x]){s[x]=1;n[x]=(n[x]||0)+1}})});
 COMMON=catVocab.slice().sort().concat(Object.keys(SYNW).sort(),Object.keys(BA).sort(),Object.keys(n).filter(function(x){return n[x]>7}).sort())}return S.guess(w,COMMON)}
function stem(w){var c=[w],i;SUFFIX.forEach(function(s){if(w.length>s.length+2&&w.slice(-s.length)===s)c.push(w.slice(0,-s.length))});for(i=0;i<c.length;i++)if(catVocab.indexOf(c[i])>=0)return c[i];
 for(i=0;i<c.length;i++){if(i?exists(c[i]):known(c[i]))return c[i];var hard={g:'k',b:'p',d:'t'}[c[i].slice(-1)],soft=c[i].slice(0,-1)+hard;   /* çekirdeği = çekirdek */
  if(i&&/^(i|u|ini|unu)$/.test(w.slice(c[i].length))&&c[i].length>4&&hard&&exists(soft))return soft}return ''}

/* ---- site questions ---- */
var FAQ=[
 {k:['takip listesi','takip liste','takip listem','listeme','favori','kaydet','takibe','takip et','izlemek'],a:function(){return ['Bir ürünü takibe almak için ürün sayfasındaki ☆ Takip listeme ekle düğmesine bas. Üyelik gerekmez; liste yalnızca bu cihazdaki tarayıcında durur ve bize gönderilmez.',['★ Takip listem','takip-listem']]}},
 {k:['alarm','haber ver','bildirim','dusunce','duserse','hatirlat','uyari'],a:function(){return info.bot?['Ürün sayfasındaki 🔔 Fiyatı düşünce Telegram’dan haber ver düğmesine bas. Telegram botumuz açılır, hedef fiyatı tek dokunuşla seçersin; fiyat o hedefe inince sana bir kez mesaj gelir. Üyelik gerekmez.',['Telegram botunu aç','https://t.me/'+info.bot]]:['Doğrulanmış fırsatları anında almak için Telegram kanalımıza katılabilirsin; tek tek ürün alarmı şu an kapalı.',['Telegram kanalı','https://t.me/kapadortr']]}},
 {k:['telegram','kanal'],a:function(){return ['Telegram kanalımız @kapadortr: doğruladığımız fırsatlar paylaşımdan hemen önce stok, kargo ve satıcı kontrolüyle anında orada. Katılmak ücretsiz.',['t.me/kapadortr','https://t.me/kapadortr']]}},
 {k:['instagram'],a:function(){return ['Instagram’da da @kapadortr hesabındayız; doğrulanmış fırsatların bir kısmı orada da paylaşılır.',['instagram.com/kapadortr','https://www.instagram.com/kapadortr/']]}},
 {k:['whatsapp','watsap','vatsap','wp'],a:function(){return ['WhatsApp kanalımız yok; fırsatları Telegram kanalımızda paylaşıyoruz. Bir ürünü WhatsApp’tan arkadaşına göndermek istersen ürün sayfasındaki Paylaş › WhatsApp düğmesine bas.',['t.me/kapadortr','https://t.me/kapadortr']]}},
 {k:['gercek mi','indirimler gercek','indirim gercek','sahte mi','dogru mu','nasil dogrul','dogruluyor','dogrulama','dogrulanmis','guvenilir','guven','sahte','gercek indirim','gercekten indirim'],a:function(){return ['İndirimi mağazanın yazdığı “eski fiyata” göre değil, aynı satıcıda son 10 günde gördüğümüz en düşük fiyata göre hesaplarız. Paylaşmadan hemen önce stok, kargo dâhil toplam, satıcı ve model kontrol edilir; başka mağaza daha ucuzsa paylaşmayız.',['Nasıl doğruluyoruz?','nasil-dogruluyoruz']]}},
 {k:['grafik','fiyat gecmis','gecmis fiyat','gecmisi'],a:function(){return ['Her ürün sayfasında kendi okumalarımızla çizilmiş fiyat grafiği var: her günün en düşük fiyatı, mağaza mağaza çizgiler, dönemin en yüksek ve en düşük fiyatı. Fareyle ya da parmakla gezinince o günün fiyatı görünür.']}},
 {k:['taksit','taksitli','vade'],a:function(){return ['Taksit sayısını ve vade farkını mağazalardan toplamıyoruz; ödeme adımında mağazanın kendi sitesinde görünür. Bir ürün ya da tutar yazarsan aylığını hesaplarım, örneğin “rtx 5060 9 taksitle ayda ne kadar”.']}},
 {k:['kargo','kargo dahil','kargo ucret','kargo haric','kargo bedava'],a:function(){return ['Gösterdiğimiz fiyatlar kargo dâhil toplamdır. Mağaza kargo ücretini göstermiyorsa fiyatın yanında “+ kargo” yazar.']}},
 {k:['satin al','siparis','siparisim','kargom nerede','kargo takip','iade','odeme','sepet','kargom','garanti','fatura'],a:function(){return ['Biz satıcı değiliz: satın alma, ödeme, kargo, iade ve garanti ürünü satan mağazanın kendi sitesinde yapılır. Ürün sayfasındaki mağaza bağlantısı seni doğrudan o sayfaya götürür.']}},
 {k:['uyelik','uye ol','kayit ol','giris yap','sifre','cerez','gizlilik','kisisel veri','verilerim'],a:function(){return ['Kapador’da üyelik, giriş ya da çerez yok. Arama, filtreler ve bu asistan yalnızca senin tarayıcında çalışır; yazdıkların bir yere gönderilmez.',['Gizlilik','gizlilik']]}},
 {k:['ucretsiz','ucret','parali','abonelik'],a:function(){return ['Kapador tamamen ücretsiz: site, Telegram kanalı ve fiyat alarmı için hiçbir ücret ya da üyelik yok.']}},
 {k:['hangi magaza','magazalar','magazalari','hangi site','siteler'],a:function(){return [info.stores.length?'Şu an fiyatlarını okuduğumuz mağazalar: '+info.stores.join(', ')+'. Liste zamanla genişliyor.':'Türkiye’deki büyük teknoloji ve pazaryeri mağazalarının fiyatlarını okuyoruz; liste zamanla genişliyor.']}},
 {k:['guncel','ne siklik','ne zaman guncel','yenileni','yenilenir','yenilenme','son okuma'],a:function(){return ['Fiyatları gün boyunca okuruz; ürün sayfasında her mağazanın son okuma saati yazar. Son 60 dakikada okunan fiyat “güncel” sayılır. Satın almadan önce mağaza sayfasındaki fiyata bakmanı öneririz.']}},
 {k:['iletisim','ulas','hata','yanlis','sikayet','onerim','onerilerim','oneri yap','geri bildirim','insanla','yetkili','canli destek','musteri hizmet'],a:function(){return info.mail?['Bir hata görürsen ya da önerin varsa '+info.mail+' adresine yazabilirsin; kontrol edip düzeltiriz.',['E-posta yaz','mailto:'+info.mail]]:['Bir hata görürsen ya da önerin varsa Telegram kanalımız üzerinden yazabilirsin; kontrol edip düzeltiriz.',['Telegram kanalı','https://t.me/kapadortr']]}},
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
var SYNW={cpu:'islemci',gpu:'ekran karti',laptop:'dizustu bilgisayar',leptop:'dizustu bilgisayar',notebook:'dizustu bilgisayar',tv:'televizyon',ram:'bellek ram',fare:'mouse',
ps5:'playstation 5',ps4:'playstation 4',cep:'telefon',ceptelefonu:'telefon',fritoz:'airfryer',hdd:'hard disk',pc:'masaustu bilgisayar'};
var CUE=/(^|\s)(peki|ya|baska|bir de|daha|olanlar|olani|olan|olanlari|onlar|bunlar|onlardan|bunlardan|aynisi|onun|bunun|asagisi|asagi|yukarisi|yukari|ondan|bundan)(\s|$)/;
function catWord(w){return catVocab.some(function(x){return partOf(x,w)})}
function parse(text){var t=' '+fold(text)+' ',lo=0,hi=0,near=0,m;
var rank=S.kinds(t),many=S.pieces(t);t=S.strip(t);var size=t.match(/(\d+(?:[.,]\d+)?)\s*(litre|lt|inc|hz|kg|tb)\w*\s+(?:ve\s+)?(ust|uzer|alt|kadar)\w*/);if(size)t=t.replace(size[0],' ');t=t.replace(/\bdisk(?:li)?\s+surum\w*/g,' ').replace(/(\d|bin)\s*(?:tl|lira)(?:lik|ya|ye|yi)\b/g,'$1 tl').replace(/\boyun\s+(?=(bilgisayar|laptop|notebook|pc))/g,'oyuncu ');if(many)t=t.replace(/\d{1,2}\s*(tane|adet|tanesi)(?=\s|$|[?.!,])/,' ');
t=t.replace(/(\d+(?:[.,]\d+)?)\s*-\s*(\d+(?:[.,]\d+)?)\s*bin\b/g,function(_,a,b){return Math.round(num(a)*1000)+'-'+Math.round(num(b)*1000)+' tl'});
t=t.replace(/(\d+)\s*-\s*(\d+)\s*k\b/g,function(_,a,b){return (+a*1000)+'-'+(+b*1000)+' tl'}).replace(/\b(\d{2}|1\d{2})\s*k\b/g,function(_,n){return (+n*1000)+' tl'});
t=t.replace(/(\d+(?:[.,]\d+)?)\s*bin(?:i|e|den|in|lik)?\b/g,function(_,n){return Math.round(num(n)*1000)+' tl'}).replace(/\btl\s+(?:tl|lira)\w*/g,'tl');   /* "5 bin tl altı" */
var N='(\\d[\\d.,]*)\\s*(?:tl|lira|try)?\\s*';
function cut(re){var x=t.match(re);if(x)t=t.replace(x[0],' ');return x}
if((m=cut(new RegExp('butce\\w*\\s*(?:\\w+\\s+)?'+N)))||(m=cut(new RegExp(N+'(?:\\w+\\s+)?butce\\w*'))))hi=num(m[1]);
else if((m=cut(new RegExp(N+'(?:-|ile|ila|ve)\\s*'+N+'(?:aras\\w*)?')))&&num(m[2])>num(m[1])){lo=num(m[1]);hi=num(m[2])}
else if((m=cut(new RegExp(N+'(?:civar|yaklasik|band|dolay|cevre|seviye|gibi)\\w*')))||(m=cut(new RegExp('(?:yaklasik|ortalama|civari)\\s*'+N))))near=num(m[1]);
else{if((m=cut(new RegExp(N+'(?:alt|asag|dusuk|(?:[dt][ae]n\\s+)?(?:ucuz|az)|[ey]?[ae]?\\s*kadar|max|gecme)\\w*'))))hi=num(m[1]);
if((m=cut(new RegExp(N+'(?:ust|uzer|yukari|yuksek|(?:[dt][ae]n\\s+)?(?:fazla|pahali|cok)|min(?!i))\\w*'))))lo=num(m[1]);
if(!lo&&!hi&&(m=cut(/(\d[\d.,]*)\s*(?:tl|lira|try)\b/)))near=num(m[1])}
var drop=/(dusen|dusmus|dustu|indirim|ucuzlayan|ucuzlamis|ucuzladi)/.test(t);
var cheaper=/daha\s+(ucuz|uygun|hesapli)/.test(t),pricier=/daha\s+(pahali|iyi|ust)/.test(t);
var order=/(en\s+pahali|daha\s+pahali|pahalisi)/.test(t)?-1:(/(en\s+(ucuz|uygun|hesapli)|daha\s+(ucuz|uygun)|uygun\s+fiyat|\bucuz\b|\bucuzu\b|ekonomik|hesapli|butce\s+dostu)/.test(t)?1:0);
/* the visitor's own spelling, to answer in Turkish ("işlemci", not "islemci") */
var orig={};String(text).split(/[\s,.;:!?()"'’]+/).forEach(function(o){var f=fold(o).replace(/[^a-z0-9]/g,'');if(f&&!orig[f])orig[f]=o.toLocaleLowerCase('tr')});
var q=[],shown=[],ignored=[],said={},headless='',asked=[],last1='';
t=t.replace(/\b(\d+)\s*(tb|gb|mb|mhz|btu|hz|w|mah|inc|inch|mm|cm|lt|kg|gr|metre|ml|beden|numara|kisilik|programli|megapiksel|parca|kapili|fanli)\b/g,'$1$2').replace(/\bm\s?[.]?\s?2\b/g,'m2').replace(/\b(1440p|w?qhd)\b/g,'2k').replace(/\b(2160p|uhd)\b/g,'4k').replace(/\b1080p\b/g,'fhd');
var tokens=t.split(/[^a-z0-9]+/).filter(Boolean),fit=owned(tokens),at=tokens.indexOf('icin');
if(at>0&&!FILLER[tokens[at-1]]&&(at<tokens.length-1||at>1))tokens=[tokens[at-1]].concat(tokens.slice(0,at-1),tokens.slice(at+1));   /* "tv için askı": the thing before "için" is not what is asked for */
tokens.forEach(function(w0,i){var w=SYN[w0]||w0,before=last1,prev=i?tokens[i-1]:'',o=orig[w]||orig[w0]||w;last1='';
 if(fit.own[w]||/^(tl|lira|try)$/.test(w)||S.CHAT[w]||FILLER[w]&&!(w==='max'&&(prev==='pro'||prev==='airpods')))return;
 asked.push(o);
 if(/^\d$/.test(w)){   /* "airpods pro 3", "redmi watch 5": the number belongs to the word before it */
  if(before&&/^[a-z]+$/.test(prev)&&exists(prev+w)){q.push(prev+w);said[prev+w]=prev+' '+w;shown.push(w)}
  else if(before&&/^[a-z]+$/.test(prev)&&!catWord(prev))ignored.push((orig[prev]||prev)+' '+w);return}
 if(/^masa(si|lar|lari|sini)?$/.test(w)){ignored.push(o);headless=(before+' '+o).trim();return}   /* a desk is not the start of "masaüstü bilgisayar" */
 var s='';if(catVocab.indexOf(w)<0)[w].concat(SUFFIX.filter(function(x){return w.length>x.length+1&&w.slice(-x.length)===x}).map(function(x){return w.slice(0,-x.length)})).some(function(c){return SYNW.hasOwnProperty(c)&&(s=SYNW[c])});
 if(!s&&S.verbish(w)&&!exists(w)){asked.pop();return}   /* "başlıyorum", "yazmak" */
 s=s||stem(w);if(!s){var g=guess(w);if(g&&!S.CHAT[g]){s=SYNW.hasOwnProperty(g)?SYNW[g]:g;o=orig[w]=g}}
 if(s&&FILLER[s]&&!(w==='max'&&(prev==='pro'||prev==='airpods')))return;
 if(s){q.push(s);said[s]=last1=o;s.split(' ').forEach(function(x){if(!said[x])said[x]=o});shown.push(o);headless=''}else{ignored.push(o);if(S.headless(before,o))headless=before+' '+o}});
if(fit.fit&&!/(^|\s)(en\s+ucuz|ucuz\w*)(\s|$)/.test(t))order=0;   /* "en uygun model" means the best match here, not the cheapest */
return {t:t,size:size?[num(size[1]),size[2]==='litre'?'lt':size[2],/^u/.test(size[3])?1:-1]:null,q:q.join(' '),shown:shown.join(' '),lo:lo*100,hi:hi*100,near:near*100,drop:drop,order:order,cheaper:cheaper,pricier:pricier,cue:CUE.test(t),ignored:ignored,said:said,headless:headless,asked:asked.join(' '),fit:fit.fit,rank:fit.fit?[]:rank,many:/(^|\s)(kac|kadar|toplam\w*|tutar\w*|eder)(\s|$|[?.!,])/.test(fold(text))?many:0}}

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
var UNIT=/^\d+(gb|tb|inc|hz|kg|lt|mah|mhz|mm|w|btu|ml)$/,HUE=/^(siyah|beyaz|mavi|kirmizi|yesil|pembe|mor|gri|gumus|altin|sari|turuncu|bej|lacivert|kahverengi)$/;
function cutShown(l,comb){var c=words(comb),o=words(l.q).filter(function(w){return c.indexOf(w)<0});return String(l.shown).split(' ').filter(function(w){return o.indexOf(words(w)[0])<0}).join(' ')}
function trait(old,q){var n=words(q);if(!n.length||!n.every(function(w){return UNIT.test(w)||HUE.test(w)}))return '';
 return words(old).filter(function(w){var u=w.match(UNIT);return !(u&&n.some(function(x){var y=x.match(UNIT);return y&&y[1]===u[1]})||HUE.test(w)&&n.some(function(x){return HUE.test(x)}))}).concat(n).join(' ')}
/* "50 inç üstü": the products whose name says a size on the asked side of the limit */
function sizeText(s){return (String(s[0])+' '+{lt:'litre',inc:'inç',hz:'Hz',kg:'kg',tb:'TB'}[s[1]]+' ve '+(s[2]>0?'üstü':'altı')).replace('.',',')}
function sized(l,s){var re=new RegExp('^(\\d+)'+s[1]+'$');return l.filter(function(it){return wordsOf(it).some(function(w){var m=w.match(re);return m&&(+m[1]-s[0])*s[2]>=0})})}
function limitText(p){var a=priceText(p);return (p.sizeShown||'')+(p.sizeShown&&a?' · ':'')+a}
function priceText(p){return p.near?'yaklaşık '+tl(p.near):(p.lo&&p.hi)?tl(p.lo)+'–'+tl(p.hi)+' arası':(p.hi?tl(p.hi)+' ve altı':(p.lo?tl(p.lo)+' ve üstü':''))}
function priced(list,p){var lo=p.lo,hi=p.hi;if(p.near){lo=Math.round(p.near*0.85);hi=Math.round(p.near*1.15)}
if(lo)list=list.filter(function(it){return it.v>=lo});if(hi)list=list.filter(function(it){return it.v<=hi});return list}
var ddr='',tipText='',without=[],gone0=false;
function answer(raw){gone0=false;var me=bubble('me');me.textContent=raw;tipText=S.tip(raw);raw=S.tidy(raw);var b=bubble('bot');b.classList.add('typing');b.appendChild(el('span','kbot-dots'));
Promise.all([window.kapisCatalogue(),loadInfo(),loadKnow()]).then(function(r){var items=r[0];ready(items);
if(last&&last.id){var pr=items.filter(function(it){return it.id===last.id})[0];if(pr)raw=S.thisOne(raw,pr.n)}
if(ddr&&/\b(ram|bellek)/.test(fold(raw))&&!/ddr/.test(fold(raw)))raw=ddr+' ram';ddr='';   /* "peki ram ne alayım" after "AM5 DDR5 ister" */
if(S.more(raw))return [items,{k:'more'}];
var wo=S.without(last?S.inContext(raw,last):raw);raw=wo[0];without=wo[1];
var w=null,o=ordinal(raw);if(o){keep(o.it);raw=o.rest}try{w=plan(raw,items)}catch(e){w=null}if(o&&!w)w={k:'price',it:o.it};
return Promise.all([w&&w.leaf?getFacts(w.leaf):0,w&&w.month?getMonth():0]).then(function(){return [items,w]})}).then(function(r){var items=r[0],w=r[1];
setTimeout(function(){b.classList.remove('typing');b.textContent='';if(w&&w.k==='more')next5(b);else if(!w||!tell(b,w))reply(b,raw,items);log.scrollTop=Math.max(0,me.parentNode.offsetTop-log.offsetTop-8)},250)   /* the question and the start of its answer */}).catch(function(){b.classList.remove('typing');b.textContent='Ürün listesi yüklenemedi; üstteki arama kutusunu kullanabilirsin.'})}
/* 0.172.0: one question without a conversation, for the search box (find): {list, near: the closest in price when none fits, said, left: words no product had, sorted} */
var ASK=null;
function ready(items){if(!vocab)buildVocab(items);if(!catVocab){var cw={};items.forEach(function(it){words(it.l).forEach(function(w){cw[w]=1})});catVocab=Object.keys(cw)}}
window.kapisAsk=function(raw,items){ready(items);var was=[last,seen,tipText,without,ddr,gone0],got=ASK={list:[],near:[],said:'',left:[],odd:[],sorted:false};
 try{last=null;ddr='';gone0=false;tipText='';raw=S.tidy(raw);if(/^\W*toplama\s+(bilgisayar|pc|kasa|sistem)\w*\W*$/.test(fold(raw)))raw='masaüstü bilgisayar';var wo=S.without(raw);without=wo[1];reply(el('div'),wo[0],items)}finally{ASK=null;last=was[0];seen=was[1];tipText=was[2];without=was[3];ddr=was[4];gone0=was[5]}
 return got};
function more(b,label,href){var a=link(label,href);a.className='kbot-all';b.appendChild(a)}
var leaves=null,UNIT2=/^(tb|gb|mb|mhz|btu|hz|w|mah|inc|inch|mm|cm|lt|l|kg|gr|metre|ml|beden|numara|kisilik|programli|megapiksel|parca|kapili|fanli|li|lu)$/;
function initLeaves(){if(!leaves){var seen={};leaves=[];vocabItems.forEach(function(it){if(!seen[it.l]){seen[it.l]=1;leaves.push({l:it.l,w:words(it.l).filter(function(w){return w!=='ve'})})}})}}
function headsOf(l){return heads({l:l})}
function fullLeaf(qw){initLeaves();var best=null;leaves.forEach(function(x){if(x.w.every(function(w){return qw.some(function(q){return partOf(w,q)})})&&(!best||x.w.length>best.w.length))best=x});return best}
var lcount=null;
/* 0.157.0: the last word of a Turkish name is the product ("işlemci soğutucu" is a cooler); "makinesi" alone names nothing */
function bestLeaf(qw){var best=fullLeaf(qw),at=-1;if(best)return best;if(!lcount){lcount={};vocabItems.forEach(function(it){lcount[it.l]=(lcount[it.l]||0)+1})}
 leaves.forEach(function(x){var kinds=headsOf(x.l),i=-1;if(!kinds.length)kinds=x.w.slice(-1);qw.forEach(function(q,k){if(kinds.some(function(h){return partOf(h,q)}))i=k});
  if(i<0||S.GENERIC.test(qw[i])&&qw.length>1)return;if(i>at||i===at&&lcount[x.l]>lcount[best.l]){best=x;at=i}});return best}
var ACC=/\b(sarj aleti|sarj cihazi|sarj adaptoru|sarj istasyonu|sarj kablosu|sarj standi|adaptor|adaptoru|kilif|kilifi|kapak|kapagi|kablo|kablosu|pil|pili|powerbank|ekran koruyucu|koruyucu|temperli|stand|standi|tutucu|tutucusu|canta|cantasi|sleeve|sogutucu|sogutucusu|pad|padi|magsafe|monitoru|kalemi|aparati|yedek|filtre|filtresi|toz torbasi)\b/;
/* "laptop soğutucu", "monitör kolu": the last word is the product, not the laptop */
function otherHead(leaf,qw){var z=qw[qw.length-1];return qw.length>1&&fullLeaf(qw)===leaf&&!leaf.w.some(function(x){return partOf(x,z)})&&!S.GENERIC.test(z)&&leaves.some(function(x){return headsOf(x.l).some(function(h){return names(h,z)})})}
/* the products of a question; dropped: question words no product had, so they were left out (the Python twin is Catalogue.find_in) */
function findIn(list,q){var qw=words(q),dropped=[],leaf=bestLeaf(qw),hits,parts=qw.filter(function(w){return S.PARTS.test(w)}),
  inLeaf=function(w){return leaf.w.some(function(x){return partOf(x,w)})},
  device=S.DEVICES.some(function(n){return words(n).some(function(h){return qw.some(function(w){return parts.indexOf(w)<0&&partOf(h,w)})})});
 if(parts.length&&(device||!leaf||!parts.some(inLeaf))){hits=search(list,q);   /* a part or an accessory: only products that say so, never the device itself */
  qw.forEach(function(w,i){if(hits.length||parts.indexOf(w)>=0||catWord(w)||qw.length<3)return;hits=search(list,qw.slice(0,i).concat(qw.slice(i+1)).join(' '));dropped=[w]});
  return {list:hits.filter(function(it){return S.DEVICES.indexOf(it.l)<0}),label:'',dropped:dropped}}
 if(leaf&&otherHead(leaf,qw))return {list:search(list,q),label:'',dropped:[]};
 if(leaf){var foreign=qw.filter(function(w){return !inLeaf(w)&&catWord(w)});
  if(foreign.length){hits=search(list,q);   /* "saç kurutma makinesi" is no tumble dryer: every word as it was asked comes first */
   if(hits.length&&hits.some(function(it){return it.l!==leaf.l}))return {list:hits,label:'',dropped:[]};if(hits.length)foreign=[]}
  var other=qw.filter(function(w){return !inLeaf(w)&&foreign.indexOf(w)<0});
  if(other.length&&!fullLeaf(qw)){hits=search(list,q).filter(function(it){return heads(it).some(function(h){return qw.some(function(w){return partOf(h,w)})})});var kinds={};hits.forEach(function(it){kinds[it.l]=1});
   if(hits.length&&!kinds[leaf.l])return {list:hits,label:Object.keys(kinds).length===1?hits[0].l:'',all:hits,dropped:[]}}
  dropped=dropped.concat(foreign);qw=leaf.w.concat(other)}
 hits=search(list,qw.join(' '));
 if(leaf&&!parts.length)hits=hits.filter(function(it){return it.l===leaf.l||!words(it.n).some(function(w){return S.PARTS.test(w)})});   /* a lid set "for Siemens ovens" is no oven */
 if(!hits.length&&qw.length>1){var keep=qw.filter(catWord),loose=qw.filter(function(w){return !catWord(w)});
  /* what is left out first: "makinesi", then plain words from the last one back, then numbers; the brand last */
  var rank=function(i){var w=loose[i];return [S.GENERIC.test(w)?0:1,(leaf?isBrand(w):i===0)?1:0,S.headless('x',w)?1:0,/\d/.test(w)?1:0,-i]};
  var tries=loose.map(function(_,i){return i}).sort(function(a,b){var x=rank(a),y=rank(b);for(var k=0;k<5;k++)if(x[k]!==y[k])return x[k]-y[k];return 0}).map(function(i){return loose.filter(function(_,j){return j!==i})});
  if(leaf)tries=tries.concat(loose.map(function(w){return [w]}),[[]]);
  tries.some(function(left){var trial=keep.concat(left),kind=trial.filter(function(w){return !S.GENERIC.test(w)});
   if(kind.length<trial.length&&!leaf)kind=kind.filter(function(w){return !isBrand(w)});
   var gone1=loose.filter(function(w){return left.indexOf(w)<0});
   if(kind.length===1&&!leaf&&!isBrand(kind[0])&&(S.HUE.test(kind[0])||!(kind[0]===qw[qw.length-1]&&kind[0].length>4&&S.headless('x',kind[0])||gone1.every(function(w){return S.HUE.test(w)}))))kind=[];   /* half of "derin dondurucu" is not what was asked */
   if(!leaf&&kind.every(function(w){return S.SERIES.test(w)}))kind=[];   /* "rx xt" of "rx 7800 xt" names no card */
   hits=kind.length?search(list,trial.join(' ')):[];if(hits.length&&kind.length===1&&!leaf&&!isBrand(kind[0])&&S.shares(hits)[1]<0.5)hits=[];   /* "gümüş" of "kolye gümüş" is phones and watches */
   if(hits.length){dropped=dropped.concat(loose.filter(function(w){return left.indexOf(w)<0}));qw=trial;return true}})}
 qw.forEach(function(w){if(!/^\d+$/.test(w)||!hits.length)return;var exact=hits.filter(function(it){return wordsOf(it).some(function(x){return x===w||x.indexOf(w)===0&&/^[a-z]+$/.test(x.slice(w.length))&&(w.length>2||UNIT2.test(x.slice(w.length)))})});
  if(exact.length)hits=exact;else dropped.push(w)});   /* "redmi note 15" is not the note 150, and when no product has the number we say so */
 var part2;
 if(leaf){var kind=headsOf(leaf.l);if(!kind.length)kind=leaf.w.slice(-1);part2=hits.filter(function(it){return it.l===leaf.l||heads(it).some(function(h){return kind.some(function(k){return names(h,k)||names(k,h)})})})}
 else part2=qw.indexOf('powerbank')<0?hits.filter(function(it){return S.EXTRAS.indexOf(it.l)<0}):[];
 if(part2.length)hits=part2;
 if(!leaf&&hits.length>4&&!/\d/.test(q)&&!qw.some(isBrand)){var sh=S.shares(hits);if(sh[1]>=0.6)hits=hits.filter(function(it){return it.l===sh[0]})}   /* "koltuğu" is a chair, not "koltuk altı" */
 var cats=leaf?qw.filter(catWord):[],catOnly=hits.filter(function(it){var lw=words(it.l);return cats.every(function(w){return lw.some(function(x){return partOf(x,w)})})});
 /* accessories some stores file under the main category are left out unless the question asks for one or the category itself is an accessory category */
 var odd=[];   /* 0.172.0: what the assistant leaves out of a category (named like an accessory, far cheaper than the rest); the search box shows them last */
 if(catOnly.length&&cats.length&&!ACC.test(qw.join(' '))){var plain=catOnly.filter(function(it){return !ACC.test(fold(it.n))});if(plain.length>=3&&plain.length>=catOnly.length*0.5){odd=catOnly.filter(function(it){return plain.indexOf(it)<0});catOnly=plain}}
 if(catOnly.length&&cats.length){var two=S.TWO.filter(function(w){return words(q).indexOf(w)>=0}),named=two.length===1?catOnly.filter(function(it){return words(it.n).some(function(n){return same(n,two[0])})||two[0]==='webcam'&&fold(it.n).indexOf('web kamera')>=0}):[];if(two.join()==='kartus'&&!named.length&&words(q).pop()!=='yazici')return {list:[],label:'',dropped:[]};if(two.join()==='drone'&&!named.length&&words(q).length>1){var r0=findIn(list,'drone');r0.dropped=words(q).filter(function(w){return w!=='drone'&&!catWord(w)});return r0}if(named.length>1||named.length&&two.join()==='drone'){catOnly=named;odd=[]}
  var ps=catOnly.map(function(it){return it.v}).filter(Boolean).sort(function(x,y){return x-y}),med=ps[ps.length>>1]||0;var main=catOnly.filter(function(it){return !med||it.v>=med*0.15});if(main.length>=3)odd=odd.concat(catOnly.filter(function(it){return main.indexOf(it)<0}));return {list:main.length>=3?main:catOnly,label:catOnly[0].l,all:catOnly,dropped:dropped,odd:odd}}
 return {list:hits,label:'',dropped:dropped}}
/* a follow-up that names no product of its own: "yüz için", "laptop bölmeli", words that stand on many shelves ("ıslak kuru") */
function clings(items,q,t){var qw=q.split(' ').filter(Boolean),h;if(!qw.length||qw.length>3||/\b(bolmeli|gozlu)\b/.test(t))return qw.length>0&&qw.length<4;if(/^\W*(\w+\s+){1,2}icin\W*$/.test(t))return true;
 var tail=t.match(/^\W*(?:(\w+)\s+)?(\w{3,}l[iu])(?:\s+ol\w+)?\W*$/);if(tail&&S.adj([tail[2]])&&!(tail[1]&&(catWord(tail[1])||isBrand(tail[1])||S.NOT_OURS.test(tail[1]))))return true;   /* "lcd ekranlı" */
 if(qw.some(function(w){return catWord(w)||isBrand(w)||/^([a-z]+\d{3,}\w*|\d{4,})$/.test(w)||S.NOT_OURS.test(w)}))return false;if(S.CLINGS.test(t))return true;h=search(items,q);
 if(!h.length&&qw.some(function(w){return S.adj([w])}))return qw.every(function(w){return S.adj([w])||S.shares(search(items,w))[1]<0.6});   /* "su tankı büyük olan" */
 return h.length>2&&S.shares(h)[1]<0.6}
/* 0.80.0: the cheapest product of one side of "5070 ile 5060 arasındaki fark"; the category most of its matches are in */
function sideItem(all,s,leaf){var q=parse(s).q;if(!q)return null;var l=findIn(all,q).list,part;if(!l.length)return null;var n={},top=leaf||'';
 /* "7800x3d" is asked as a processor, not as the ready-built PCs that carry it in their name */
 if(!/(bilgisayar|laptop|notebook|\bpc\b|macbook)/.test(fold(s))){part=l.filter(function(it){return it.l!=='Masaüstü bilgisayar'&&it.l!=='Dizüstü bilgisayar'});if(part.length)l=part}
 if(!top)l.forEach(function(it){n[it.l]=(n[it.l]||0)+1;if(!top||n[it.l]>n[top])top=it.l});
 l=nearest(l.filter(function(it){return it.l===top}),words(q));return l.sort(function(x,y){return x.v-y.v})[0]||null}
/* 0.132.0: "iphone 17" is not the 17e, "s25" not the S25 Ultra, "rtx 5060" not the 5060 Ti: the products closest to the asked model name */
var VARIANT={ti:1,'super':1,xt:1,xtx:1,gre:1,pro:1,max:1,ultra:1,plus:1,fe:1,mini:1,lite:1,air:1,edge:1};
function nearest(l,qw){var best=99,out=[];l.forEach(function(it){var f=fold(it.n),n=words(it.n),s=(n.indexOf('yenilenmis')>=0&&qw.indexOf('yenilenmis')<0?1:0)+(['uyumlu','portal','remote'].some(function(w){return n.indexOf(w)>=0&&qw.indexOf(w)<0})&&/^(Oyun konsolu|Akıllı telefon|Akıllı saat|Tablet)$/.test(it.l)?1:0);qw.forEach(function(w){if(catWord(w))return;var i=n.indexOf(w);if(i<0)s+=it._w&&it._w.indexOf(w)>=0?0:2;else if(/[0-9]/.test(w)&&(VARIANT[n[i+1]]&&qw.indexOf(n[i+1])<0||f.indexOf(w+'+')>=0))s+=1});
 if(s<best){best=s;out=[]}if(s===best)out.push(it)});return out}
/* 0.133.1: "rtx 4070" is not on our list: say so instead of answering for another card. The model numbers of a question, and who carries one */
function models(s){return words(s).filter(function(w){return /^ps[1-4]$/.test(w)||/^[a-z]{0,3}[0-9]{2,5}[a-z]{0,3}$/.test(w)&&!/[0-9](gb|tb|mb|mhz|hz|kg|gr|cm|mm|btu|lt|l|w|mp|mah|inc|bin|tl|p)$/.test(w)&&!catWord(w)})}
function carries(w){var a=new RegExp('(^| )[a-z]*'+w.replace(/[a-z](?=[0-9])|[0-9](?=[a-z])/g,'$& ?')+'(?![0-9])');return function(it){return a.test(fold(it.n))}}
function lacks(s,it){return models(s).some(function(w){return !carries(w)(it)})}
function gone(all,s){var m=models(s),c=m.map(carries),q=words(parse(s).q).filter(function(w){return m.indexOf(w)<0&&!catWord(w)});
 return m.length>0&&!all.some(function(it){if(!c.every(function(f){return f(it)}))return false;var n=words(it.n+' '+(it.b||''));return q.every(function(w){return it._w&&it._w.indexOf(w)>=0||n.some(function(x){return x.indexOf(w)===0})})})}
/* 0.133.1: we answer with the S25 FE when the plain S25 is not on our list; say so. '' = it is the asked model */
function notQuite(s,it){var qw=words(s),n=words(it.n),f=fold(it.n);
 return / series x( |$)/.test(fold(s))&&f.indexOf('series x')<0||qw.some(function(w,k){var i=n.indexOf(qw[k-1]);return /^[1-9]$/.test(w)&&i>=0&&/^[1-9]$/.test(n[i+1]||'')&&n[i+1]!==w})||qw.some(function(w){if(!/[0-9]/.test(w)||catWord(w))return false;var i=n.indexOf(w);return i>=0?!!(VARIANT[n[i+1]]&&qw.indexOf(n[i+1])<0)||f.indexOf(w+'+')>=0:n.some(function(x){return x===w+'e'||x===w+'x'||x===w+'f'||x===w+'x3d'})})?'Listemizde tam olarak “'+s.trim()+'” yok; en yakını: '+it.n+'.':''}
/* 0.132.0: what a question is about, before anything is drawn: the files it needs are fetched first. null = the older rules answer */
function exact(all,s){var q=parse(s).q,own=words(q).filter(function(w){return !catWord(w)});if(!own.length)return null;var it=sideItem(all,s);if(!it||lacks(s,it))return null;var n=words(it.n+' '+(it.b||''));
 if(!own.every(function(w){return it._w&&it._w.indexOf(w)>=0||n.some(function(x){return x.indexOf(w)===0})}))return null;   /* "iphone 99" must not answer for another iPhone */
 return own.some(function(w){return /[0-9]/.test(w)})||findIn(all,q).list.length<=6?it:null}
function lastOne(all){return last&&last.id?all.filter(function(it){return it.id===last.id})[0]||null:null}
function pool(all,s){var p=parse(s);if(!p.q&&last&&last.q){p.q=last.q;p.cat=last.cat;if(!p.lo&&!p.hi&&!p.near){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 if(!p.q)return null;var r=findIn(all,p.q),l=priced(r.list,p);if(l.length<3||!r.label)return null;return {p:p,list:l.filter(function(it){return it.l===r.label}),label:r.label+(limitText(p)?' · '+limitText(p):'')}}
/* 0.133.3: "ilkinin emiş gücü kaç", "ikincisi ne kadar": one of the products shown last */
function ordinal(raw){var m=fold(raw).match(/^\s*(?:(?:peki|ya)\s+)?(?:(ilk)(?:i(?:nin|ni|nde)?|\s+urun\w*)|(birinci|ikinci|ucuncu|dorduncu|besinci)(?:s[iu]\w*|nin|nun|\s+urun\w*))(?=\s|$|[?.,!])/);if(!m)return null;
 var it=seen[m[1]?0:['birinci','ikinci','ucuncu','dorduncu','besinci'].indexOf(m[2])];return it?{it:it,rest:fold(raw).slice(m[0].length).replace(/^[\s?.,!]+|[\s?.,!]+$/g,'')||'ozellikleri'}:null}
function plan(raw,items){if(!K)return null;var t=fold(raw),all=items.filter(function(it){return it.v>0}),r,it,x,y;
 if(S.talk&&S.talk(t)||S.calc(t)||S.compat(t))return null;
 r=K.know(t);if(r)return {k:'know',r:r,t:t};if(S.topla(t))return null;
 var w=K.whenAsk(t);if(w!==null){it=w?exact(all,w):lastOne(all);if(it)return {k:'when',it:it,month:1,note:w?notQuite(w,it):''};if(!w)return {k:'which'};if(gone(all,w))return {k:'gone',names:[w]}}
 if(S.itemAsk(t)||S.adds(t))return null;
 r=sidesOf(t);if(r&&!r.length)return {k:'brands'};if(r){x=sideItem(all,r[0]);y=x?sideItem(all,r[1],x.l)||sideItem(all,r[1]):sideItem(all,r[1]);var off=x||y?[[r[0],x],[r[1],y]].filter(function(p){return p[1]?lacks(p[0],p[1]):gone(all,p[0])}):[];if(off.length)return {k:'gone',names:off.map(function(p){return p[0]}),it:[x,y].filter(function(it){return it&&!off.some(function(p){return p[1]===it})})[0]};
  if(x&&y&&x.id!==y.id)return {k:'two',x:x,y:y,leaf:x.a===y.a?x.a:'',note:[notQuite(r[0],x),notQuite(r[1],y)].filter(Boolean).join('\n')}}
 r=K.specAsk(t);if(r){it=r.rest?exact(all,r.rest):lastOne(all);if(it)return {k:'spec',it:it,ask:r,leaf:it.a,note:r.rest?notQuite(r.rest,it):''};if(r.rest&&gone(all,r.rest))return {k:'gone',names:[r.rest]}}
 r=K.bestAsk(t);if(r){x=pool(all,r.rest);if(x)return {k:'best',ask:r,at:x,leaf:x.list[0].a}}
 r=K.hasAsk(t);if(r){x=pool(all,r.rest);if(x)return {k:'has',ask:r,at:x,leaf:x.list[0].a}}
 /* "peki 30 bin altı" after "en güçlü ekran kartı" keeps the ranking */
 if(last&&last.ask){r=parse(raw);if(!r.q&&(r.lo||r.hi||r.near)&&!r.rank.length&&!r.order&&!r.drop&&!r.cheaper&&!r.pricier){x=pool(all,raw);if(x)return {k:last.kind,ask:last.ask,at:x,leaf:x.list[0].a}}}
 r=K.know(t,true);return r?{k:'know',r:r,t:t}:null}
function lines(b,s){s.split('\n').forEach(function(x){text(b,x)})}
/* "airfryer kaç litre olmalı", then "en ucuzu": the advice was about air fryers */
function topicOf(t){var qw=words(parse(t).q).filter(catWord),lf=qw.length&&!/\s(mi|mu)\s/.test(t)?fullLeaf(qw):null;if(lf)last={q:qw.join(' '),shown:lf.l.toLocaleLowerCase('tr'),cat:lf.l,catq:qw.join(' '),lo:0,hi:0,near:0,min:0,max:0}}
/* two makers alone ("msi mı asus mu") are about the last thing asked for; [] = we cannot tell what */
function sidesOf(t){var two=S.sides(t);if(!two||!two.every(function(s){var q=parse(s).q;return q&&q.split(' ').every(isBrand)}))return two;return last&&last.q&&!last.none?two.map(function(s){return last.q+' '+s}):[]}
function keep(it){last={q:words(it.n).slice(0,4).join(' '),shown:it.n,cat:it.l,catq:words(it.l).filter(catWord).join(' '),lo:0,hi:0,near:0,rank:[],id:it.id,min:it.v,max:it.v}}
function side(l){return ['Yan yana karşılaştır →','karsilastir?u='+l.map(function(it){return it.id}).join('-')]}
function tell(b,w){var d=w.leaf?FACT[w.leaf]:null,l,g;if(w.note)lines(b,w.note);
 if(w.k==='brands'){text(b,S.ONLY_BRANDS);return true}
 if(w.k==='know'){topicOf(w.t);text(b,w.r.text);if(w.r.page)more(b,w.r.label+' →',w.r.page);return true}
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
 last={q:p.q,shown:p.shown||w.at.list[0].l,cat:w.at.list[0].l,catq:words(w.at.list[0].l).filter(catWord).join(' '),lo:p.lo,hi:p.hi,near:p.near,rank:[],id:l[0].id,rest:l.slice(5,40),ask:w.ask,kind:w.k,min:Math.min.apply(null,l.map(function(it){return it.v})),max:Math.max.apply(null,l.map(function(it){return it.v}))};
 return true}
function smart(b,raw,items){var t=fold(raw),say=S.talk&&S.talk(t);if(say){text(b,say.text);if(say.page)more(b,say.label+' →',say.page);return true}
 var sum=S.calc(t);if(sum){text(b,sum);return true}
 if(S.topla(t)){var m=parse(raw),money=m.hi||m.near||m.lo;text(b,money?'Kendin Topla sayfasında '+tl(money)+' bütçeyle birbirine uyan parçalardan bir sistem önerebilirim; parçaları sonra değiştirebilirsin.':'Kendin Topla sayfasında işlemciyi seç; sonra yalnızca ona uyan anakart, bellek ve diğer parçalar görünür. Her parça için en düşük fiyatlı mağazayı gösterir, toplamı hesaplar.');
  more(b,'Kendin Topla →','topla'+(money?'?butce='+Math.round(money/100):''));return true}
 var fit=S.compat(t);if(fit){ddr=((fit.text.match(/DDR[45]/)||[''])[0]).toLowerCase();if(ddr){var on=fit.chips?S.boards(items,fit.chips,999).map(function(it){return it.id}):[],aw=on.length?'anakart':'';last={q:aw,shown:aw,cat:aw&&'Anakart',catq:aw,lo:0,hi:0,near:0,min:0,max:0,only:on}}text(b,fit.text);var mb=fit.chips?S.boards(items,fit.chips):[];if(mb.length)products(b,mb,null);more(b,'Kendin Topla →','topla');return true}
 var all=items.filter(function(it){return it.v>0}),ask=S.itemAsk(t);
 if(ask){var one=ask.rest?sideItem(all,ask.rest):null;if(!one&&last&&last.id)one=all.filter(function(it){return it.id===last.id})[0];
  if(!one){text(b,'Hangi ürün ya da tutar için hesaplayayım? Örneğin “12.000 TL 6 taksit ayda ne kadar” ya da ürünün adını yazabilirsin.');return true}
  text(b,S.itemCalc(one,ask));products(b,[one],null);return true}
 var plus=S.adds(t);if(plus){var got=plus.map(function(s){return sideItem(all,s)});
  if(got.every(Boolean)){S.sumText(got,plus.map(S.pieces)).split('\n').forEach(function(s){text(b,s)});products(b,got,null);return true}}
 var two=sidesOf(t);if(two&&two.length){var x=sideItem(all,two[0]),y=x&&(sideItem(all,two[1],x.l)||sideItem(all,two[1]));
  if(x&&y&&x.id!==y.id){S.versus(x,y).split('\n').forEach(function(s){text(b,s)});products(b,[x,y],null,x.l==='Ekran kartı'?'fp':'');return true}
  if(two[0]!==(S.sides(t)||[])[0]){text(b,S.ONLY_BRANDS);return true}}
 return false}
/* "başka göster": the next five of the last list */
function next5(b){var r=last&&last.rest||[];text(b,r.length?S.MORE_TEXT:last&&last.q?S.NO_MORE:S.ASK_AGAIN);if(r.length){last.rest=r.slice(5);products(b,r.slice(0,5),null)}}
function none(b,s){text(b,'“'+S.spelled(s)+'” ile ilgili bir ürün bulamadım. Ürün adı, marka ya da kategori yazabilirsin; sitemiz hakkında da soru sorabilirsin.')}
/* "samsung" after "telefon" narrows the phones; "çaydanlık" after laptops is a new question: only when both share a product */
function narrows(items,lastq,q){var alone=findIn(items,q).list,ids={};if(!alone.length)return false;alone.forEach(function(it){ids[it.id]=1});return search(items,lastq+' '+q).some(function(it){return ids[it.id]})}
/* the last question without its last plain words, so that the new word fits: "altın renk kadın kol saati", then "seiko" */
function keepMost(items,last,p,allOut){var old=last.q.split(' '),loose=old.filter(function(w){return !catWord(w)}),k,out,kept;if(p.q.split(' ').length>3||loose.some(isBrand)||models(last.q).length)return null;
 for(k=1;k<loose.length+(allOut?1:0);k++){if(k===loose.length&&k===old.length)break;out=loose.slice(-k);kept=old.filter(function(w){return out.indexOf(w)<0}).join(' ');if(search(items,kept+' '+p.q).length)return [kept,out]}return null}
function reply(b,raw,items){if(smart(b,raw,items))return;var about=S.shop(raw,info.stores);if(about){text(b,about);return}
var most=K&&K.bestAsk(fold(raw));if(most){if(parse(most.rest).q){raw=most.rest;tipText=tipText||S.NO_ORDER}else if(last&&last.q&&!last.none){text(b,S.NO_ORDER);return}}   /* "pili en uzun" of shelves whose stores do not write it */
var p=parse(raw),first=p.q;var money=!!(p.lo||p.hi||p.near);
var present=p.q.split(' ').some(function(w){return w&&catWord(w)})?null:S.gift(fold(raw),items.filter(function(it){return it.v>0}),p.hi||p.near||p.lo);
if(present&&ASK){ASK.list=present.items;ASK.said='hediye fikirleri';ASK.sorted=true;return}
if(present){text(b,present.text);products(b,present.items,null);return}
if(S.absent(p.asked,catWord)){none(b,p.asked);last={q:fold(p.asked),shown:p.asked,cat:'',catq:'',lo:0,hi:0,near:0,min:0,max:0,none:1};return}
var asks=money||!!p.size||p.drop||p.order||p.cheaper||p.pricier||p.rank.length||without.length;var topic=money||p.rank.length?null:faq(p.t);
if(topic){var tw=[];topic.k.forEach(function(k){tw=tw.concat(k.split(' '))});
 var rest=p.q.split(' ').filter(function(w){return w&&!tw.some(function(k){return k.indexOf(w)===0||w.indexOf(k)===0})});
 if(!rest.some(catWord)&&rest.length<=1&&!(p.lo||p.hi||p.near)){var ans=topic.a();text(b,ans[0]);if(ans[1])more(b,ans[1][0],ans[1][1]);return}
 if(!rest.length){p.q='';p.shown=''}}   /* "5.1 kanal soundbar" is a product, "telegram kanalı" is a question */
var kin=S.family(raw);if(last&&kin.length&&last.cat&&kin.indexOf(last.cat)<0)last=null;   /* "asus zenbook" after an SSD: a new subject */
if(last&&p.order&&!p.q&&/\bsite(de|nizde)/.test(p.t))last=null;
var had=last&&!last.none;   /* the last question named something we have */
var lost=S.told(p.ignored),bare=!p.q||p.q.split(' ').every(function(w){return S.GENERIC.test(w)||!had&&/^\d/.test(w)});   /* "waffle makinesi": only "makinesi" is known */
var joint=!!(had&&last.q&&p.q&&search(items,last.q+' '+p.q).length);
if(had&&last.drop&&p.q&&(/^\W*(peki\s+)?\w+(da|de|ta|te|dan|den|tan|ten)\W*$/.test(p.t)||!last.q&&/\w(dan|den)\b|\b(olan\w*|olsun|peki|sadece|var)\b/.test(p.t)))p.drop=asks=true;   /* "bugün düşenler", then "telefonlardan" */
if(lost.length&&!(had&&joint)&&!bare&&!/[ \d]/.test(p.q)&&!catWord(p.q)&&!isBrand(p.q))bare=!(p.q.length>4&&p.asked.split(' ').pop()===p.said[p.q])||S.shares(search(items,p.q))[1]<0.5;   /* "ali" of "sabahattin ali" is another ali */
var saidQ=p.q?p.q.split(' ').map(function(w){return p.said[w]||w}):[],onlyAdj=S.adj(saidQ.join(' ').split(' ').filter(Boolean));   /* "hoparlörlü", "kadın için": never a new subject */
if(last&&last.none&&(onlyAdj||!p.q&&S.adj(p.ignored)||clings(items,p.q,p.t))){none(b,last.shown+' '+p.asked);return}   /* "siyah deri" after "kadın botu": still about boots we have none of */
onlyAdj=onlyAdj||!!(had&&last.q&&!search(items,last.q+' '+p.q).length&&clings(items,p.q,p.t));
if(had&&last.q&&!p.q&&!p.ignored.length&&S.PRICE_ONLY.test(fold(raw)))p.cue=true;
if(had&&last.q&&p.q&&p.q.split(' ').every(function(w){return S.PARTS.test(w)})&&!search(items,last.q+' '+p.q).length){text(b,'“'+S.spelled(last.shown+' '+p.asked)+'” için ürün bulamadım. Daha genel bir kelime ya da kategori adı dene.');return}   /* "kılıfı var mı" after a phone */
if(had&&last.q&&!p.q&&p.ignored.length&&S.adj(p.ignored)){p.cue=true;lost=p.ignored.slice(0,3)}
if(had&&last.q&&!p.q&&/en\s+iyi|hangisi|tavsiye|oner/.test(p.t))p.cue=asks=true;
if(p.headless||lost.length&&bare&&!p.cue&&!p.drop||p.ignored.some(function(w){return S.VITAL.test(fold(w))})){var na=p.headless&&p.asked.split(' ').length>4?p.headless:p.asked;none(b,na);if(!had)last={q:fold(na),shown:na,cat:'',catq:'',lo:0,hi:0,near:0,min:0,max:0,none:1};return}   /* "kamp çadırı", "valiz 2000 tl" */
/* "elimdeki 5080'e en uygun model hangisi?" after an işlemci search: the question is still about işlemci */
if(p.fit&&!p.q){if(last&&last.q){p.q=last.q;p.shown=last.shown;p.cat=last.cat;if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 else{text(b,'Elindeki ürünle uyumu ya da performansı kıyaslayamıyorum. Ne aradığını yazarsan (örn. “işlemci”, “anakart”) fiyat aralığına göre listelerim; birbirine uyan bilgisayar parçalarını Kendin Topla sayfasında seçebilirsin.');more(b,'Kendin Topla →','topla');return}}
/* follow-ups: "peki 18 bin altı?", "daha ucuzu var mı?", "apple olanlar?" continue the last product */
var no=without.concat(last&&last.no&&!(p.q&&p.q.split(' ').some(catWord))?last.no:[]).filter(function(w,i,l){return l.indexOf(w)===i});
var stand=[],most2,newCat=false;
if(last){newCat=p.q&&p.q.split(' ').some(catWord)&&!(had&&last.q&&onlyAdj);
 var comb;if(newCat&&last.catq&&p.q&&!fullLeaf(words(p.q))){var comb=words(last.catq+' '+p.q),lf=fullLeaf(comb);if(lf&&lf.w.some(function(w){return words(p.q).some(function(q){return w.indexOf(q)===0})})&&lf.w.some(function(w){return words(last.catq).some(function(q){return w.indexOf(q)===0})})){newCat=false;p.cue=true}}
 if(!p.q&&(asks||p.cue)){p.q=last.q;p.shown=last.shown;p.cat=last.cat;if(!p.rank.length&&!p.order&&!p.cheaper&&!p.pricier&&!p.drop)p.rank=last.rank||[];if(!money&&!p.cheaper&&!p.pricier){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 else if(p.q&&!newCat&&last.q&&(comb=trait(last.q,p.q))){p.shown=cutShown(last,comb)+' '+p.shown;if(!search(items,comb).length){text(b,'“'+S.spelled(p.shown)+'” için ürün bulamadım. Listemizde olmayabilir ya da mağazalar rengini, boyutunu yazmamış olabilir.');return}p.q=comb;if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 else if(p.q&&last.q&&p.q.split(' ').every(function(w){return S.TRAITS.test(w)})&&(!onlyAdj||search(items,last.q+' '+p.q).length)){var k0;for(k0 in last.said||{})if(!p.said[k0])p.said[k0]=last.said[k0];p.q=last.q+' '+p.q;p.shown=last.shown+' '+p.shown;if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}   /* "hafif olsun", "sessiz olan" */
 else if(p.q&&had&&last.q&&!newCat&&p.q.split(' ').length<4&&search(items,last.q+' '+p.q).length){var k1;for(k1 in last.said||{})if(!p.said[k1])p.said[k1]=last.said[k1];p.q=last.q+' '+p.q;p.shown=(last.shown+' '+p.shown.split(' ').filter(function(w){return last.shown.split(' ').indexOf(w)<0}).join(' ')).trim();if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}   /* "matkap", then "bosch" */
 else if(p.q&&had&&last.q&&!newCat&&(most2=keepMost(items,last,p,onlyAdj||p.q.split(' ').every(isBrand)))){var goneW=most2[1].map(function(w){return (last.said||{})[w]||w}),gw=goneW.join(' ').split(' ');lost=goneW.filter(function(w,i,l){return l.indexOf(w)===i}).concat(lost);var k3;for(k3 in last.said||{})if(!p.said[k3])p.said[k3]=last.said[k3];p.q=most2[0]+' '+p.q;p.shown=last.shown.split(' ').filter(function(w){return gw.indexOf(w)<0}).concat([p.shown]).join(' ');if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 else if(p.q&&had&&last.q&&onlyAdj){lost=saidQ.join(' ').split(' ').filter(function(w,i,l){return l.indexOf(w)===i}).concat(lost);p.q=last.q;p.shown=last.shown;p.cat=last.cat;var k2;for(k2 in last.said||{})p.said[k2]=last.said[k2];if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}   /* no product has both: keep the subject, say which word was left out */
 else if(p.q&&had&&last.q&&last.shelf&&!newCat&&!(last.catq&&(p.cue||p.q.split(' ').length<=2)&&narrows(items,last.catq,p.q))&&p.q.split(' ').every(isBrand)&&search(items,p.q).some(function(it){return it.l===last.shelf})){stand=[last.shelf];lost=[last.shown].concat(lost);if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}   /* "nike" after "erkek sneaker": the shoes of Nike, not its bags */
 else if(p.q&&had&&last.q&&!last.catq&&p.q.split(' ').every(isBrand)&&/(var\s+mi|ols(un|a)|olan\w*)/.test(p.t)){text(b,'“'+S.spelled(last.shown+' '+p.shown)+'” için ürün bulamadım. Daha genel bir kelime ya da kategori adı dene.');return}
 else if(p.q&&!newCat&&last.catq&&(p.cue||p.q.split(' ').length<=2)&&narrows(items,last.catq,p.q)){p.q=last.catq+' '+p.q;p.shown=(last.cat||last.catq)+' · '+p.shown;if(!money){p.lo=last.lo;p.hi=last.hi;p.near=last.near}}
 else if(p.q&&had&&last.q&&!newCat&&!search(items,last.q+' '+p.q).length&&p.q.split(' ').every(isBrand))tipText=tipText||'“'+S.spelled((last.cat||last.shown)+' '+p.shown)+'” listemizde yok; markanın diğer ürünleri:';   /* "braun" after "saç düzleştirici" */
 if(newCat&&!money&&!p.order&&(last.lo||last.hi||last.near)&&(fullLeaf(words(p.q))||{}).l===last.cat&&priced(findIn(items.filter(function(it){return it.v>0}),p.q).list,last).length){p.lo=last.lo;p.hi=last.hi;p.near=last.near}   /* the budget stays as long as it buys something */
 if(p.cheaper&&last.min){p.hi=last.min-1;p.lo=0;p.near=0;p.order=1}
 if(p.pricier&&last.max){p.lo=last.max+1;p.hi=0;p.near=0;p.order=1}}
if(p.many&&!p.rank.length&&!p.order)p.order=1;   /* "2 tane ssd kaç tutar": cheapest first */
if(!p.q&&(p.cheaper||p.pricier)&&!money&&!p.hi&&!p.lo){text(b,S.ASK_AGAIN);return}   /* "çok pahalı" with nothing shown before */
if(!p.q&&!asks){if(p.ignored.length)none(b,p.ignored.join(' '));else text(b,'Ne aradığını yazar mısın? Bir ürün, marka ya da kategori adı yeter.');return}
if(!p.q&&p.rank[0]==='fp'){text(b,'Hangi ürün için bakayım? Fiyat/performansı ekran kartı, SSD, bellek, hard disk ve güç kaynağında hesaplayabiliyorum.');return}
var all=items.filter(function(it){return it.v>0&&!no.some(function(w){return wordsOf(it).some(function(x){return same(x,w)})})}),sameQ=last&&!newCat&&last.q&&(p.q+' ').indexOf(last.q+' ')===0,only=sameQ?last.only:null;
if(!stand.length)stand=sameQ&&last.stand||[];if(!stand.length)stand=S.shelf(p.asked);
if(!stand.length&&!words(raw).some(function(w){return S.PARTS.test(w)})){stand=S.family(raw);if(!p.q.split(' ').filter(function(w){return w&&catWord(w)}).every(function(w){return stand.some(function(l){return words(l).some(function(x){return partOf(x,w)})})}))stand=[]}   /* "asus zenbook": a laptop, even when we have no Zenbook */
if(stand.length){var onIt=all.filter(function(it){return stand.indexOf(it.l)>=0});if(onIt.length)all=onIt}
p.size=p.size||sameQ&&last.size||null;if(only&&only.length)all=all.filter(function(it){return only.indexOf(it.id)>=0});
var list=all,label=p.cat||'',dropped=[],out=[],quiet=[];
if(p.q){var r=findIn(all,p.q);if(ASK&&!p.drop)ASK.odd=priced(r.odd||[],p);list=r.list;label=r.label||label;dropped=r.dropped.filter(function(w,i,l){return l.indexOf(w)===i&&!(S.QUIET.test(w)&&!S.shelf(p.asked).length)&&(w.length>2||/\d/.test(w)||S.TWO_LETTERS.test(w))});quiet=r.dropped.filter(function(w){return dropped.indexOf(w)<0});var ord=words(p.q),rk=function(w){var i=ord.indexOf(w);return i<0?99:i};dropped.sort(function(x,y){return rk(x)-rk(y)});out=dropped.map(function(w){return p.said[w]||w}).filter(function(w,i,l){return l.indexOf(w)===i});
 if(dropped.some(function(w){return S.VITAL.test(w)})||out.length&&p.shown.split(' ').pop()===out[out.length-1]&&S.headless('x',out[out.length-1])){list=r.list=[];gone0=!r.all}   /* "köpek maması": without that word the list would be about something else */
 if(r.all&&(p.hi||p.near)&&priced(r.list,p).length<1)list=r.all;
 words(p.q).filter(function(w){return HUE.test(w)}).forEach(function(h){var hl=list.filter(function(it){return words(it.n).indexOf(h)>=0||S.alsoKnown(it.n).indexOf(h)>=0});if(hl.length)list=hl});   /* "ankastre fırın", "beyaz": the inox one is "beyaz eşya" too */
 words(p.q).forEach(function(w,i,l){var pr=l[i-1]+' '+w;if(!i||!S.PAIRS.test(pr))return;var pl=list.filter(function(it){return words(it.n).join(' ').indexOf(pr)>=0});if(pl.length)list=pl})}
if(p.size){var fits=sized(list,p.size);if(fits.length){list=fits;p.sizeShown=sizeText(p.size)}else{lost=[sizeText(p.size)].concat(lost);p.size=null}}
if(p.q&&!p.rank.length&&!p.order&&!p.near&&!p.lo&&!p.hi&&!p.drop){var qn=words(p.q);list=list.map(function(it,i){var n=words(it.n);var bw=words(it.b);return {it:it,i:i,k:qn.filter(function(w){return n.some(function(x){return x.indexOf(w)===0})}).length+qn.filter(function(w,k){return k&&n.some(function(x,j){return x===w&&j&&n[j-1]===qn[k-1]})}).length+qn.filter(function(w){return bw.indexOf(w)>=0}).length}}).sort(function(a,c){return c.k-a.k||a.i-c.i}).map(function(x){return x.it})}
var base=list;list=priced(list,p);
if(p.drop)list=list.filter(function(it){return it.c<0}).sort(function(a,c){return a.c-c.c});
var R=null;if(p.rank.length&&list.length){R=S.rank(p.rank,list,label);list=R.list}
else if(!p.fit&&!p.order&&!p.drop&&list.length&&/(en\s+iyi|tavsiye|oner)/.test(p.t)){R=S.rank(['rated'],list,label);if(R.kind!=='rated')R=null;else list=R.list}
if(R){}else if(p.order)list=list.slice().sort(function(a,c){return p.order*(a.v-c.v)});
else if(p.near)list=list.slice().sort(function(a,c){return Math.abs(a.v-p.near)-Math.abs(c.v-p.near)});
else if(p.lo)list=list.slice().sort(function(a,c){return a.v-c.v});else if(p.hi)list=list.slice().sort(function(a,c){return c.v-a.v});
var key={};Object.keys(p.said).forEach(function(k){var v=p.said[k];if(!key[v]||k.length>key[v].length)key[v]=k});var outw=out.join(' ').split(' ');var kept=p.shown.split(' ').filter(function(w){return outw.indexOf(w)<0}).join(' ')||p.shown;
var mute=quiet.map(function(w){return p.said[w]||w}),keepQ=p.q.split(' ').filter(function(w){return dropped.concat(quiet).indexOf(w)<0}).join(' ')||p.q,keepShown=keepQ!==p.q?kept.split(' ').filter(function(w){return mute.indexOf(w)<0}).join(' ')||kept:p.shown;   /* what no product had is not carried into the next question */
var extra=label?p.shown.replace(/^.*· /,'').split(' ').filter(function(w){var f=fold(w).replace(/[^a-z0-9]/g,'');return f&&!SYNW[f]&&!catWord(f)&&!catWord(stem(f)||'~')&&fold(label).indexOf(f)<0&&outw.indexOf(w)<0&&!(key[w]||'~').split(' ').every(catWord)}).join(' '):'';
var name=S.spelled(label?label+(extra?' · '+extra:''):(kept?'“'+kept+'”':''));if(no.length&&name)name+=' ('+no.join(', ')+' hariç)';
var what=name?name+(limitText(p)?' · '+limitText(p):'')+(p.drop?' · bugün fiyatı düşen':''):(p.drop?'Bugün fiyatı düşen ürünler'+(limitText(p)?' · '+limitText(p):''):(limitText(p)?limitText(p)+' ürünler':'Ürünler'));
var missing=out.concat(lost).filter(function(w,i,l){return l.indexOf(w)===i});
var catq=p.q.split(' ').filter(catWord).join(' ')||(label?words(label).filter(catWord).join(' '):'')||(last&&last.catq)||'';
if(!list.length){var last0=last,none0=gone0&&p.q===first;
 if(!(last&&p.q!==first&&!base.length))last=none0?{q:fold(p.asked),shown:p.asked,cat:'',catq:'',lo:0,hi:0,near:0,min:0,max:0,none:1}:{q:keepQ,shown:keepShown,said:p.said,cat:label,catq:catq,lo:p.lo,hi:p.hi,near:p.near,drop:p.drop,min:0,max:0};   /* a follow-up that finds nothing leaves the conversation where it was */
 if(p.q&&!base.length){text(b,'“'+S.spelled(last0&&p.q!==first?p.shown:p.asked||p.shown)+'” için ürün bulamadım. Daha genel bir kelime ya da kategori adı dene.');return}
 if(ASK&&p.drop&&!money){ASK.list=base;ASK.said=(p.q?name:'')+' · bugün fiyatı düşen yok, hepsi';return}
 if(p.drop&&!money){text(b,(p.q?name+' için ':'')+'bugün belirgin bir fiyat düşüşü görmedik.');more(b,'Bugün düşenlerin hepsi →','bugun-dusenler');return}
 var target=p.near||(p.cheaper?p.hi:0)||(p.pricier?p.lo:0)||p.lo||p.hi,near=base.slice().sort(function(a,c){return Math.abs(a.v-target)-Math.abs(c.v-target)}).slice(0,3);
 var top=base.reduce(function(m,it){return it.v>m?it.v:m},0),bottom=base.reduce(function(m,it){return it.v<m?it.v:m},Infinity);
 if(missing.length)text(b,S.leftOut(missing));
 text(b,(p.cheaper?name+' için bundan daha ucuzu yok.':p.pricier?name+' için bundan daha pahalısı yok.':what+' için ürün yok.')+(top&&(p.lo||p.near)&&!p.cheaper?' Bu üründe en yüksek fiyat '+tl(top)+'.':'')+(bottom<Infinity&&(p.hi||p.near)&&!p.pricier?' En düşük fiyat '+tl(bottom)+'.':'')+(near.length&&!p.cheaper&&!p.pricier?' En yakınları:':''));
 if(ASK){ASK.near=near;ASK.said=what;return}
 if(near.length&&!p.cheaper&&!p.pricier)products(b,near,null);if(p.fit)text(b,NOTE_FIT);return}
if(ASK){ASK.list=list;ASK.said=what;ASK.left=missing;ASK.sorted=!!(R||p.order||p.near||p.lo||p.hi||p.drop);return}
var shown=list.slice(0,5);
last={q:keepQ,shown:keepShown,said:p.said,cat:label,catq:catq,lo:p.lo,hi:p.hi,near:p.near,rank:p.rank,id:shown[0].id,no:no,drop:p.drop,only:only,stand:stand,size:p.size,shelf:(function(s){return s[1]>=0.6?s[0]:''})(S.shares(list)),rest:list.slice(5,40),min:Math.min.apply(null,shown.map(function(it){return it.v})),max:Math.max.apply(null,shown.map(function(it){return it.v}))};
if(tipText)text(b,tipText);
if(missing.length)text(b,S.leftOut(missing));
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
window.__kbotReset=function(){last=null;seen=[];ddr=''};   /* starts a new conversation (used by the page's own tests) */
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
/* 0.153.0: where a click to a store came from (yer-<table, button or card>-<kind of page>), beside the count of the store itself; the names
   are in app/site_popular.py PLACES. The product and the visitor are not in it. A middle click opens the store too. */
function place(a){if(a.classList.contains('store-link'))return'firsat';var m=/\/(urun|model|kategori|marka|magaza|karsilastir|topla|pc-toplama)(?=[\/.]|$)/.exec(location.pathname),
p=m?({kategori:'liste',marka:'liste',magaza:'liste','pc-toplama':'topla'})[m[1]]||m[1]:'diger';return(a.closest('table')?'tablo-':a.classList.contains('shop')?'kart-':'dugme-')+p}
function toStore(e){if(e.type==='auxclick'&&e.button!==1)return;var a=e.target.closest&&e.target.closest('a');if(!a)return;
if(a.dataset.paket){window.kapisCount('cikis-'+a.dataset.paket,'Hazır paket');window.kapisCount('yer-paket','Mağazaya tıklama yeri')}
else if(/^cikis-/.test(a.dataset.goatcounterClick||''))window.kapisCount('yer-'+place(a),'Mağazaya tıklama yeri')}
document.addEventListener('click',toStore);document.addEventListener('auxclick',toStore);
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
var rows=[].slice.call(box.querySelectorAll('[data-sim]')),self=box.querySelector('[data-sim-me]');
if(self&&me.p){var mb=document.createElement('b');mb.textContent=me.p;self.appendChild(mb)}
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
/* 0.150.1: the bar leaves by itself after 10 seconds on a page and the assistant button comes back */
var gone=false;function leave(){if(bar.contains(document.activeElement)){setTimeout(leave,4000);return}gone=true;barOn=false;showBar(false)}
function showBar(on){if(!bar)return;bar.hidden=!on;document.body.classList.toggle('has-kbar',on)}
if(bar){bar.querySelector('[data-kbar-close]').addEventListener('click',function(){put(BAR,'1');barOn=false;showBar(false)});
if(phone&&!get(BAR))window.addEventListener('scroll',function(){if(!gone&&!barOn&&!askOn&&!get(BAR)&&window.scrollY>400){barOn=true;showBar(true);setTimeout(leave,10000)}},{passive:true})}
if(!ask)return;var id=ask.getAttribute('data-ask'),seen={};try{seen=JSON.parse(get(ASK)||'{}')||{}}catch(e){seen={}}
var ids=seen.ids||[],no=seen.n||0;function save(){seen.ids=ids.slice(-200);seen.n=no;put(ASK,JSON.stringify(seen))}
function remember(){if(ids.indexOf(id)<0)ids.push(id);save()}
[].slice.call(document.querySelectorAll('.alarm a')).forEach(function(a){a.addEventListener('click',remember)});
var target=document.querySelector('.prod + h2,.prod + .simbox + h2');if(!target||ids.indexOf(id)>=0||no>=3)return;var done=false;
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
