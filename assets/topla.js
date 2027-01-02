
(function(root){
var SIZE={'ITX':1,'mATX':2,'ATX':3,'E-ATX':4},ORDER=['cpu','mb','ram','gpu','ssd','psu','kasa','fan'];
var DDR={AM4:4,AM5:5,LGA1851:5};
function ceil50(x){return Math.ceil(x/50)*50}
/* the smallest power supply this choice needs: the graphics card maker's advice, or our own sum with 20% to spare */
function need(sel){var c=sel.cpu&&sel.cpu.k,g=sel.gpu&&sel.gpu.k;if(!c&&!g)return 0;
 return Math.max(g?g.p:0,ceil50(((c?c.w:100)+(g?g.w:0)+100)*1.2))}
/* '' when the part fits everything chosen so far, otherwise the reason in Turkish */
function clash(slot,it,sel){var k=it.k,c=sel.cpu&&sel.cpu.k,m=sel.mb&&sel.mb.k,r=sel.ram&&sel.ram.k,p=sel.psu&&sel.psu.k,b=sel.kasa&&sel.kasa.k,t={},x;
 if(slot==='cpu'){if(m&&m.s!==k.s)return 'soketi seçili anakarta uymuyor';if(r&&DDR[k.s]&&DDR[k.s]!==r.d)return 'DDR'+r.d+' bellekle çalışmaz'}
 if(slot==='mb'){if(c&&c.s!==k.s)return 'soketi seçili işlemciye uymuyor';if(r&&r.d!==k.d)return 'DDR'+r.d+' bellek takılmaz';if(b&&SIZE[k.f]>SIZE[b.f])return 'seçili kasaya sığmaz'}
 if(slot==='ram'){if(m&&m.d!==k.d)return 'seçili anakart DDR'+m.d+' ister';if(!m&&c&&DDR[c.s]&&DDR[c.s]!==k.d)return 'seçili işlemci DDR'+DDR[c.s]+' ister'}
 if(slot==='kasa'&&m&&SIZE[m.f]>SIZE[k.f])return 'seçili anakart sığmaz';
 if(slot==='cpu'||slot==='gpu'||slot==='psu'||slot==='kasa'){for(x in sel)t[x]=sel[x];t[slot]=it;var w=need(t);
  if(slot==='psu'&&w&&k.w<w)return 'en az '+w+' W gerekiyor';
  if(slot==='kasa'&&k.w&&!p&&w&&k.w<w)return 'içindeki güç kaynağı yetersiz';
  if((slot==='cpu'||slot==='gpu')&&p&&p.w<w)return 'seçili güç kaynağı yetersiz';
  if((slot==='cpu'||slot==='gpu')&&!p&&b&&b.w&&b.w<w)return 'seçili kasanın güç kaynağı yetersiz'}
 return ''}
function fits(parts,slot,sel){return parts[slot].filter(function(it){return !clash(slot,it,sel)})}
/* what still has to be chosen; the case may bring its own power supply, the processor its own graphics */
function missing(sel){return ORDER.filter(function(s){if(sel[s])return false;if(s==='psu')return !(sel.kasa&&sel.kasa.k.w);
 if(s==='gpu')return !(sel.cpu&&sel.cpu.k.v===1);return true})}
/* an everyday rule, not a measurement: over ~100 W a 12 cm fan, over ~200 W a 240 mm radiator */
function cools(f,c){return c.k.w>200?f.k.q===1&&f.k.r>=240:c.k.w>100?f.k.q===1||f.k.mm>=120:f.k.q===0}
function total(sel){return ORDER.reduce(function(n,s){return n+(sel[s]?sel[s].v:0)},0)}
function first(list,ok){for(var i=0;i<list.length;i++)if(!ok||ok(list[i]))return list[i];return null}
/* what a suggestion adds to "it fits": no entry chipset under a processor that draws a lot, no board older than its processor */
function late(m,c){return m.o&&(c.g==='AM59'||c.g==='LGA170014')}
function suits(m,c,g){return !(c.w>140&&/^(A|H)\d/.test(m.k))&&!late(m,c)&&!(m.e===3&&c.e!==3&&g&&g.k.l===8)}
/* 0.129.0 (owner, 23.12.2026): current sockets, whose memory is DDR5. AMD goes on with AM5; AM4 and Intel 1700 get no new processors */
var FRESH={AM5:1,LGA1851:1};
/* memory a suggestion may take: the speeds the processors are measured with, not the slow modules that cost the same */
function brisk(k){return k.d===5?k.m>=5600&&(!k.c||k.c<=40):k.m>=3200}
/* fills the empty places with the cheapest parts that fit (lists are sorted by price); null when something has no match.
   want: s socket, cores, q / a (least gaming / all-core speed of the processor), cpu ('amd', 'intel'), noGpu, modern (no DDR4),
   fresh (current sockets only), ddr (4 or 5), play (a gaming system: DDR4 in two modules, a single one costs too much),
   ram, dual (two modules), ssd, psu (least 80 Plus class) */
/* 0.116.0 (user, 19.12.2026): two single modules are a dual kit too, often a cheaper one; a suggestion may take two of one */
function two(it){return it._two||(it._two={id:it.id,n:'2 × '+it.n,h:it.h,i:it.i,v:it.v*2,st:it.st,s:it.s,k:{d:it.k.d,gb:it.k.gb*2,n:2,m:it.k.m,c:it.k.c},b:it.b,x:2,one:it})}
function rams(parts,sel){var l=fits(parts,'ram',sel),d=l.filter(function(it){return it.k.n===1}).map(two);return d.length?l.concat(d).sort(function(a,b){return a.v-b.v}):l}
function entry(m){return /^(A|H)\d|^B840/.test(m.k)}
function firm(slot,q,sel){var k=q.k;return slot==='mb'?!entry(k):slot==='psu'?k.u===1&&k.e>=(need(sel)>=650?3:2):slot==='fan'?(k.q?k.r>=240:k.i===1&&k.mm>=120):true}
function complete(parts,chosen,want){want=want||{};var best=null,cpus=chosen.cpu?[chosen.cpu]:[],seen={};
 if(!cpus.length)fits(parts,'cpu',chosen).forEach(function(c){var k=c.k,key=k.s+(k.v===1);   /* the cheapest with and without its own graphics */
  /* 0.131.0: also the cheapest of each generation and power class: a dearer processor can need a cheaper board or cooler */
  key+=k.g+(k.w>140)+(k.w>100);if(want.q||want.a?(k.q||0)<(want.q||0)||(k.a||0)<(want.a||0):k.c<(want.cores||6))return;
  if(seen[key]||want.s&&k.s!==want.s||want.cpu&&(k.s.charAt(0)==='A'?'amd':'intel')!==want.cpu||want.noGpu&&k.v!==1||want.modern&&k.s==='AM4'||want.fresh&&!FRESH[k.s])return;seen[key]=1;cpus.push(c)});
 cpus.forEach(function(c){[4,5].forEach(function(d){[0,1].forEach(function(own){var sel={},x,it;for(x in chosen)sel[x]=chosen[x];sel.cpu=c;if((want.modern||want.fresh)&&d===4||want.ddr&&d!==want.ddr)return;
  /* 0.131.0 (owner): parts to keep for years, by what a name can prove: a board that is not entry class, two memory modules, 1 TB,
     a power supply of its own with 80+ Bronze (Gold from 650 W), a 12 cm cooler that names its sockets */
  function put(slot,ok){if(sel[slot])return true;it=first(fits(parts,slot,sel),function(q){return (!ok||ok(q))&&(!want.solid||firm(slot,q,sel))});if(it)sel[slot]=it;return !!it}
  if(sel.mb?sel.mb.k.d!==d:!put('mb',function(q){return q.k.d===d&&suits(q.k,c.k,sel.gpu)})&&!put('mb',function(q){return q.k.d===d&&suits(q.k,c.k)})&&!put('mb',function(q){return q.k.d===d}))return;
  /* a board that came out before the newer processors gives way to a newer one that costs at most 750 TL more: its BIOS is current */
  if(want.play&&!chosen.mb&&sel.mb.k.o){var young=first(fits(parts,'mb',sel),function(q){return q.k.d===d&&!q.k.o&&suits(q.k,c.k,sel.gpu)&&(!want.solid||firm('mb',q,sel))});if(young&&young.v-sel.mb.v<=75000)sel.mb=young}
  function big(q){return q.k.gb>=(want.ram||16)&&(!want.dual&&!want.solid||q.k.n===2)}
  if(!sel.ram){var rl=rams(parts,sel);if(!(sel.ram=first(rl,function(q){return big(q)&&brisk(q.k)&&(d===5||!want.play||q.k.n===2)})||first(rl,big)))return}
  if(!sel.gpu&&c.k.v!==1&&!put('gpu',function(q){return q.k.z>0})&&!put('gpu'))return;
  if(!put('ssd',function(q){return q.k.m&&q.k.gb>=(want.ssd||(want.solid?960:480))}))return;
  if(own&&want.solid&&!sel.kasa)return;
  if(!sel.kasa&&!put('kasa',function(q){return own&&!sel.psu?q.k.w>=need(sel)&&q.k.e>=(want.psu||1):!q.k.w}))return;
  if(!sel.psu&&!sel.kasa.k.w&&!put('psu',function(q){return q.k.e>=(want.psu||1)}))return;
  if(!put('fan',function(q){return cools(q,c)}))return;
  if(!best||total(sel)<total(best))best=sel})})});return best}

/* 0.86.0 (user): suggestions by use. Games: [name, frames aimed at, what medium, high and ultra ask, 1 = has DLSS or FSR to turn on].
   The three figures are a card's average in the speed test at the chosen resolution; they come from the makers' own requirement
   tables (Ubisoft, EA, CD PROJEKT, Riot, KRAFTON, Rockstar), where the named card's average was looked up, and for CS2, PUBG and
   Red Dead 2 from measured results. Where a table stops short the step between presets is ours. */
var GAMES={lol:['League of Legends',144,12,15,18],cs2:['Counter-Strike 2',144,38,52,65],val:['Valorant',144,18,21,25],pubg:['PUBG',144,55,70,80,1],
 fc:['EA Sports FC 27',60,36,41,45],gta:['GTA V',60,35,45,62,1],bf6:['Battlefield 6',60,42,51,69,1],ac:['Assassin’s Creed Black Flag Resynced',60,62,80,88,1],
 cp:['Cyberpunk 2077',60,48,58,70,1],rdr:['Red Dead Redemption 2',60,36,45,52,1],
 /* 0.88.0 (user): demanding and much played. From measured averages without upscaling (Notebookcheck, read 16.12.2026), set
    against the same cards' averages in the speed test: Wukong medium / high / cinematic, Monster Hunter Wilds medium / -, ultra
    (its high is the step between), Baldur's Gate 3 medium / high / ultra. Black Flag's own table assumes upscaling too (RTX 4090,
    4K ultra, "Quality"), so it is marked as having it. */
 wukong:['Black Myth: Wukong',60,64,82,125,1],mhw:['Monster Hunter Wilds',60,70,77,84,1],bg3:['Baldur’s Gate 3',60,36,41,43,1]};
function brand(g){return /^RX/.test(g.k.m)?'amd':/^Arc/.test(g.k.m)?'intel':'nvidia'}
/* what this card gives of what the game asks, 1 = exactly enough */
function share(g,game,q,r){var d=GAMES[game],x=g.k.f[r]/d[2+q];return d[2+q]>=41&&(r===2&&g.k.gb<12||r===1&&q===2&&d[2+q]>=62&&g.k.gb<12)?Math.min(x,.9):x}
/* 3 comfortably, 2 enough, 1 enough with DLSS or FSR on, 0 falls short, -1 not known */
function runs(sel,game,q,r){var g=sel.gpu,d=GAMES[game],c=sel.cpu&&pace(sel.cpu.k,sel.ram&&sel.ram.k),x;if(!g)return d[2+q]<=18&&r===0&&sel.cpu&&sel.cpu.k.v===1?2:0;if(!g.k.f)return -1;
 x=share(g,game,q,r);if(c&&c<(d[1]>60?50:40))return x>=1?1:0;return x>=1.25?3:x>=1?2:boost(g,game,q,r,x)?1:0}
/* DLSS or FSR counts at 4K or on ultra, where the makers' own tables use it too, when the game has it; not on 8 GB above Full HD */
function boost(g,game,q,r,x){if(!GAMES[game][5]||r>0&&g.k.gb<12)return false;if(r===2||q===2)return x>=.7;
 /* 0.90.0 (eksik bulucu): a card that runs the game on ultra with DLSS/FSR runs it on lower settings with them too; before, ultra
    could come out cheaper than high */
 return share(g,game,2,r)>=.7}
/* a slow processor holds a fast card back: the least and the most worth pairing with this card */
function pair(g){var f=g.k.f[0];return f>=150?[72,100]:f>=120?[65,97]:f>=85?[52,78]:[44,70]}
function watts(g){return g.k.w>=300?3:g.k.w>=150?2:1}
/* 0.129.0 (owner, 23.12.2026: "insanlar DDR4 gibi eski nesil bir sistemi niye tercih etsin?"): what the memory does to the processor, as
   measured (sources in docs/PC_REHBERI.md). Intel 1700 takes both kinds and loses 9-14% with DDR4 (Tom's Hardware, 2026, 15 games); a
   single DDR5 module costs 8-11%, 3% on an X3D processor (Tom's Hardware, 13 games); a single DDR4 module about a fifth. Those are
   losses of the processor's speed (measured with the fastest card), so they count through it: a slower card feels less of them. */
function kind(c,r){return (c.q||0)*(c.s==='LGA1700'&&r&&r.d===4?.88:1)}
function pace(c,r){return kind(c,r)*(!r||r.n>=2?1:r.d===5?c.x?.97:.9:.8)}
/* and a little for the slowest moments, where one module is felt most */
function sticks(c,r){return r.n>=2?1:r.d===5?c.x?.99:.98:.93}
/* 0.118.0: how strong a gaming system is: the card, the memory, a 1 TB disk, how well the processor suits the card (a slower one than
   the card's least holds it back) and PCIe 3.0, from the processor or the board, with an x8 card. 32 GB counts a little, more beside
   the fastest cards: most games run as well with 16 GB */
function speed(s){var g=s.gpu,c=s.cpu&&s.cpu.k,r=s.ram&&s.ram.k,pr,q;if(!g||!g.k.y||!c||!r)return 0;pr=pair(g);q=pace(c,r);
 return g.k.y*sticks(c,r)*(s.ssd.k.gb>=960?1:.97)*(r.gb>=32?1:g.k.f&&g.k.f[0]>=150?.97:.985)*(q<pr[0]?q/pr[0]:1+.1*Math.min(1,(q-pr[0])/(pr[1]-pr[0])))*
  (g.k.l===8&&(c.e===3||s.mb&&s.mb.k.e===3)?g.k.gb<=8?.9:.97:1)}
/* what the system is worth later, our weighting and not a measurement: on AM5 a new processor fits the same board and memory; Intel
   leaves 1851 after this generation, but the DDR5 moves on to the next board; 1700 with DDR5 keeps only the memory; a DDR4 system
   (AM4, or 1700 with DDR4) has to be replaced whole, so it is suggested only when it is clearly stronger for the money */
function ahead(s){var k=s.cpu&&s.cpu.k.s;return k==='AM5'?1:s.ram&&s.ram.k.d===4?.8:k==='LGA1851'?.96:.9}
function fresh(s){return !!(s&&s.cpu&&FRESH[s.cpu.k.s])}
/* the measure the suggestions choose by */
function worth(s){return speed(s)*ahead(s)}
/* 0.118.0 (owner, 19.12.2026): a store's ready-made system, read part by part from its package page (app/store_packages.py). The
   parts are those of a system (k, x, one as for our own); the package's price is pk.v. Kept only when the parts fit by the same
   rules as ours and nothing is missing; a processor sold without its cooler needs one in the package. */
function pack(r){var p={pk:{id:r[0],n:r[1],u:r[2],v:r[3],st:r[4],at:r[5],as:r[7]||'',ex:r[8]||[],ad:r[9],sk:r[10]||''}},s,x,q,y,sel={},ok=true;
 for(s in r[6]){x=r[6][s];q={id:'k'+r[0]+s,n:x[0],k:x[1],v:0,st:r[4]};
  if(x[2]>1){q.n=x[2]+' × '+x[0];q.x=x[2];q.one={n:x[0],k:x[1]};q.k={};for(y in x[1])q.k[y]=x[1][y];if(s==='ram'){q.k.gb=x[1].gb*x[2];q.k.n=x[1].n*x[2]}}
  p[s]=q}
 ORDER.forEach(function(s){if(!ok||!p[s])return;if(clash(s,p[s],sel))ok=false;sel[s]=p[s]});
 return ok&&p.cpu&&!(p.cpu.k.t&&!p.fan)&&!missing(p).filter(function(s){return s!=='fan'}).length?p:null}
var MIXES=[[1,960,32],[1,960,16],[0,960,16],[1,0,16],[0,0,16]];   /* two modules, disk, memory */
function grow(parts,chosen,want,budget,steps){var sel=complete(parts,chosen,want);if(!sel||total(sel)>budget)return null;
 steps.forEach(function(s){var w={},x,n;for(x in want)w[x]=want[x];w[s[0]]=s[1];if((want[s[0]]||0)>=s[1])return;n=complete(parts,chosen,w);if(n&&total(n)<=budget){sel=n;want=w}});return sel}
/* opt: use, games, q (0-2), r (0-2), cpu, gpu (makers), budget in kuruş (0: not said). Returns {min, best, other, note} */
function recommend(parts,opt){var o=opt||{},budget=o.budget||0,q=o.q===undefined?1:o.q,r=o.r||0,out={min:null,best:null,other:null,enough:true},seen={},base={cpu:o.cpu||'',solid:o.solid?1:0};
 function w(extra){var n={},x;for(x in base)n[x]=base[x];for(x in extra)n[x]=extra[x];return n}
 function cards(maker,ok){var s={};return parts.gpu.filter(function(g){var key=g.k.m+g.k.gb;if(!g.k.f||s[key]||maker&&brand(g)!==maker||ok&&!ok(g))return false;s[key]=1;return true})}
 /* 0.90.0: every card; the first ten missed cheaper systems (eksik bulucu). 0.129.0: when one memory module or a slow processor keeps
    the card from running the game, two modules or a faster processor, whichever costs less */
 function cheapest(list,want,good){var b=null;list.forEach(function(g){var wg=want(g),n=complete(parts,{gpu:g},wg);
  if(n&&good&&!good(n)){n=null;[{dual:1},{q:57},{dual:1,q:57}].forEach(function(v){var t={},y,m;for(y in wg)t[y]=wg[y];for(y in v)t[y]=Math.max(v[y],wg[y]||0);
   m=complete(parts,{gpu:g},t);if(m&&good(m)&&(!n||total(m)<total(n)))n=m})}
  if(n&&(!b||total(n)<total(b)))b=n});return b}
 /* 0.90.0 (user): office, AI and video get a third answer too: the same recipe as the strongest one, built for the price
    halfway between the cheapest and the strongest */
 function between(f){if(!out.min||!out.best)return null;var lo=total(out.min),hi=total(out.best),m;if(hi<lo*1.4)return null;m=f((lo+hi)/2);
  return m&&idOf(m)!==idOf(out.min)&&idOf(m)!==idOf(out.best)&&total(m)>lo*1.1?m:null}
 if(o.use==='ofis'){var of=function(b){return grow(parts,{},w({noGpu:1,cores:6}),b,[['dual',1],['ssd',960],['a',29],['a',37]])};
  out.min=complete(parts,{},w({noGpu:1,cores:6}));if(budget){out.best=of(budget);out.mid=between(of)}return same(out)}
 if(o.use==='video'){out.min=complete(parts,{},w({noGpu:1,a:29,ram:32}));
  var vf=function(b){var v=cards(o.gpu,function(g){return g.k.gb>=8&&g.v<=b*.35}).sort(function(a,c){return c.k.y-a.k.y||a.v-c.v}),r=null,i;
   for(i=0;i<v.length&&!r;i++)r=newer({gpu:v[i]},w({a:29,ram:32,psu:watts(v[i])}),b,[['a',37],['a',50],['ssd',960],['a',66],['dual',1],['a',72],['a',80],['a',90]]);
   return r||grow(parts,{},w({noGpu:1,a:29,ram:32}),b,[['a',37],['a',50],['ssd',960],['a',66],['a',72]])};
  if(budget){out.best=vf(budget);out.mid=between(vf)}
  return same(out)}
 if(o.use==='yapay'){var maker=o.gpu||'nvidia',ai=cards(maker,function(g){return g.k.gb>=12}),aw=function(g){return w({q:44,ram:32,ssd:960,psu:watts(g)})};
  out.min=cheapest(ai,aw);ai.sort(function(a,b){return b.k.gb-a.k.gb||b.k.y-a.k.y||a.v-b.v});
  var af=function(b){for(var a=0,r=null;a<ai.length&&!r;a++)r=newer({gpu:ai[a]},aw(ai[a]),b,[['dual',1],['a',37],['a',50],['q',65],['a',66]]);return r};
  if(budget){out.best=af(budget);out.mid=between(af)}
  return same(out)}
 var games=(o.games||[]).filter(function(g){return GAMES[g]}),fast=games.some(function(g){return GAMES[g][1]>60});
 /* at 4K or on ultra a game with DLSS or FSR counts as run when it is enough with them on; the result then says so */
 function ok(g){return games.every(function(n){var x=share(g,n,q,r);return x>=1||boost(g,n,q,r,x)})}
 /* the whole system runs every game asked for: the card, the processor and the memory together */
 function able(s){return games.every(function(g){return runs(s,g,q,r)>0})}
 function want(g){var p=pair(g);return w({q:Math.max(p[0],fast?52:0),modern:p[0]>=65&&o.cpu!=='intel',psu:watts(g),play:1})}
 function plus(a,b){var n={},x;for(x in a)n[x]=a[x];for(x in b)n[x]=b[x];return n}
 /* 0.129.0: the same recipe on a current socket first; the older one only when that does not fit the budget */
 function newer(chosen,wish,b,steps){return grow(parts,chosen,plus(wish,{fresh:1}),b,steps)||grow(parts,chosen,wish,b,steps)}
 if(games.length&&!o.gpu&&r===0&&games.every(function(g){return GAMES[g][2+q]<=18}))out.min=complete(parts,{},w({noGpu:1,q:60}));   /* LoL: the processor's own graphics */
 else if(games.length)out.min=cheapest(cards(o.gpu,ok),want,able);
 /* 0.116.0 (user, 19.12.2026): every card with every processor that suits it, each with the cheapest system around the pair; the
    fastest within the budget wins. A processor above the card's least counts a little (up to a tenth), so leftover money buys a
    better one; within half a percent the cheaper system wins. Before, a card was tried only with the cheapest processor that
    suits it and processors went up in big steps, so systems a store sells for less were missed. Two memory modules (dual channel,
    single costs games about a sixth) and a 1 TB disk are wanted first and given up only when the budget is short. */
 var procs=null;
 function cpus(){if(procs)return procs;procs=parts.cpu.filter(function(c){var k=c.k;if(!k.q||o.cpu&&(k.s.charAt(0)==='A'?'amd':'intel')!==o.cpu)return false;
   return !parts.cpu.some(function(d){return d!==c&&d.k.s===c.k.s&&d.k.v===k.v&&(d.k.q||0)>=k.q&&d.v<=c.v&&((d.k.q||0)>k.q||d.v<c.v||d.id<c.id)})});return procs}
 function top(maker){var best=null,score=0,runsIt=false,rest=['mb','ram','ssd','kasa','fan'].reduce(function(n,x){return n+(parts[x].length?parts[x][0].v:0)},0);
  /* 0.129.0: every mix of memory (one or two modules, 16 or 32 GB, on Intel 1700 also DDR4 or DDR5) and disk is weighed by worth(),
     the same measure the store packages are weighed by; before, the first mix that fitted was taken and the generation did not count */
  cards(maker).sort(function(a,b){return b.k.y-a.k.y||a.v-b.v}).forEach(function(g){var wg=want(g);
   if(g.k.y*1.1<=score&&(runsIt||!ok(g)))return;
   cpus().forEach(function(c){if(c.k.q<(wg.q||0)||wg.modern&&c.k.s==='AM4'||g.v+c.v+rest>budget)return;
    (c.k.s==='LGA1700'?[5,4]:[0]).forEach(function(d){MIXES.forEach(function(v){
     var n=complete(parts,{gpu:g,cpu:c},plus(wg,{ddr:d,dual:v[0],ssd:v[1],ram:v[2]})),sc;if(!n||total(n)>budget)return;
     sc=worth(n);var a=able(n);if(a<runsIt)return;   /* one that runs the games asked for goes before a faster one that does not */
     if(!best||a>runsIt||sc>score*1.005||sc>=score*.995&&total(n)<total(best)){best=n;score=sc;runsIt=a}})})})});
  return best&&(grow(parts,{gpu:best.gpu,cpu:best.cpu},plus(want(best.gpu),{ddr:best.ram.k.d,dual:best.ram.k.n>1?1:0,ssd:best.ssd.k.gb>=960?960:0,ram:best.ram.k.gb}),budget,
   [['dual',1],['ssd',960],['ram',32]])||best)}
 if(budget){out.best=top(o.gpu);if(out.best&&!o.gpu)out.other=top(brand(out.best.gpu)==='nvidia'?'amd':'nvidia');
  if(out.best&&games.length)out.enough=able(out.best);
  if(!out.best){out.best=grow(parts,{},w({noGpu:1,cores:6}),budget,[['a',29]]);out.enough=games.length>0&&!!out.best&&games.every(function(g){return runs(out.best,g,q,r)>0})}}
 /* 0.88.0 (user): more than two answers. Every card that does the job, each with the cheapest system around it; of those, the one
    that gives the most speed for its price, and one between the cheapest and the strongest */
 if(games.length||budget){var pool=[],taken=[idOf(out.min),idOf(out.best),idOf(out.other)],floorY=out.min&&out.min.gpu?out.min.gpu.k.y:0;
  /* a card already offered is offered again only when it comes with a system at least a tenth cheaper */
  function sum(s){return {s:s,t:total(s),w:worth(s),g:worth(s)/total(s)}}
  var used=[out.min,out.best,out.other].filter(function(s){return s&&s.gpu}).map(sum),now=!out.best||!out.best.gpu||fresh(out.best);
  function free(x){return !used.some(function(u){return u.s.gpu.k.m===x.s.gpu.k.m&&u.t<x.t*1.1})}
  /* 0.129.0: each card with every processor and one or two modules; when the strongest is on a current socket, so are these */
  cards(o.gpu,games.length?ok:null).forEach(function(g){var wg=want(g);
   cpus().forEach(function(c){if(c.k.q<(wg.q||0)||now&&!FRESH[c.k.s]||wg.modern&&c.k.s==='AM4')return;(c.k.s==='LGA1700'?[5,4]:[0]).forEach(function(d){[1,0].forEach(function(two){
    var x=complete(parts,{gpu:g,cpu:c},plus(wg,{ddr:d,dual:two}));if(x&&(!budget||total(x)<=budget)&&able(x)&&taken.indexOf(idOf(x))<0)pool.push(sum(x))})})})});
  var lo=out.min?total(out.min):pool.length?Math.min.apply(null,pool.map(function(x){return x.t})):0,hi=out.best?total(out.best):lo*2,mid,rest=pool.concat(used);
  function finest(list){return list.sort(function(a,b){return b.g-a.g||a.t-b.t})[0]||null}
  /* what it is called has to be true: "best for its price" only when nothing here gives more for its price; else it is the cheaper
     answer, and then clearly cheaper */
  function above(x){return x.s.gpu.k.y>floorY&&free(x)}
  /* without a budget the answers stay near the cheapest one: League of Legends does not ask for a 100 thousand lira system */
  var val=out.best?finest(pool.filter(above)):finest(pool.filter(function(x){return above(x)&&x.t<=lo*1.8}))||finest(pool.filter(above));
  if(val){out.gain=rest.every(function(x){return val.g>=x.g*.995});
   if(!out.gain&&out.best&&val.t>hi*.93)val=finest(pool.filter(function(x){return above(x)&&x.t<=hi*.93&&x.t>=hi*.7}))}
  out.value=val?val.s:null;
  /* between that and the strongest: faster than the cheaper answers, and nothing else is both cheaper and better. Without a budget it
     is between the cheapest and the best for its price, or a step above */
  var least=out.min&&out.min.gpu?worth(out.min):0;
  if(out.best){if(val){lo=Math.max(lo,val.t);least=Math.max(least,val.w)}mid=(lo+hi)/2}else{mid=val?(lo+val.t)/2:lo*1.4;hi=lo*2.3}
  out.mid=val||least?(pool.filter(function(x){return x!==val&&x.w>least*1.05&&x.t>lo*1.05&&x.t<hi*.95&&free(x)&&(!val||x.s.gpu.k.m!==val.s.gpu.k.m)&&!rest.some(function(y){return y!==x&&y.t<=x.t&&y.w>=x.w})})
   .sort(function(a,b){return Math.abs(a.t-mid)-Math.abs(b.t-mid)})[0]||{s:null}).s:null;
  /* 0.129.0 (owner, 23.12.2026): when the strongest is on an older socket, the strongest current system the budget reaches is shown too */
  if(out.best&&out.best.gpu&&!fresh(out.best)){cards(o.gpu,games.length?ok:null).forEach(function(g){var x=grow(parts,{gpu:g},plus(want(g),{fresh:1}),budget,[['q',65],['dual',1],['q',77],['ssd',960]]);
    if(x&&fresh(x)&&able(x)&&(!out.next||worth(x)>worth(out.next)))out.next=x});
   if(out.next){if(!out.gain)out.value=null;out.mid=null}}
  /* few cards do the job: the cheapest one's card with a stronger processor, more memory and disk, up to the middle price */
  if(!out.value&&!out.mid&&!out.next&&out.min&&out.min.gpu&&out.best){var g0=out.min.gpu,m0=newer({gpu:g0},want(g0),mid,[['dual',1],['ssd',960],['q',65],['q',72],['q',77],['q',82],['q',86],['ram',32]]);
   if(m0&&able(m0)&&taken.indexOf(idOf(m0))<0&&total(m0)>lo*1.1)out.mid=m0}}
 /* 0.118.0: the strongest store package within the budget (or, without one, the price of our cheapest answer), shown when it is
    stronger than our strongest system or as strong for clearly less */
 if(parts.packs&&parts.packs.length&&(budget||games.length)&&o.way!=='parca'){var all=[],ref=out.best||out.min,ceil=budget||(ref?total(ref):0),bp=null,bw=0;
  parts.packs.forEach(function(p){var g=p.gpu,v;if(!g||!g.k.f||p.ram.k.gb<16||p.ssd.k.gb<480||p.pk.v>ceil)return;
   if(o.cpu&&(p.cpu.k.s.charAt(0)==='A'?'amd':'intel')!==o.cpu||o.gpu&&brand(g)!==o.gpu)return;
   if(games.length&&!(ok(g)&&able(p)))return;
   all.push(p);v=worth(p);if(!bp||v>bw*1.005||v>=bw*.995&&p.pk.v<bp.pk.v){bp=p;bw=v}});
  if(bp){var rw=ref?worth(ref):0,less=ref&&bp.pk.v<total(ref)*.98;
   /* 0.129.0: weighed with the generation, but the badge names what is really better; when nothing is, no package is shown */
   var why=!ref||bw>rw*1.02&&speed(bp)>speed(ref)*1.02?'daha güçlü':bw>=rw*.99&&less?'daha ucuz':bw>=rw*.99&&fresh(bp)&&!fresh(ref)?'daha yeni nesil':'';
   if(why)out.pack={s:bp,why:why,ref:ref};
   /* 0.131.0 (owner): for somebody who wants it built: the strongest package, the one with the most for its price and the cheapest */
   if(o.way==='hazir'){var near=function(f){return all.slice().sort(f)[0]},used={};out.pack=null;out.packs=[[bp,'en güçlüsü'],[near(function(a,b){return worth(b)/b.pk.v-worth(a)/a.pk.v}),'fiyat/performansı en iyisi'],[near(function(a,b){return a.pk.v-b.pk.v}),'en ucuzu']]
     .filter(function(x){return !used[x[0].pk.id]&&(used[x[0].pk.id]=1)}).map(function(x){return {s:x[0],why:x[1],ref:ref}})}}}
 out.floor=complete(parts,{},w({noGpu:1,cores:6,solid:0}));return same(out);
 function same(x){x.over=!!(budget&&x.min&&total(x.min)>budget);
  /* 0.129.0: an answer on an older socket says what the same card costs on a current one */
  [x.min,x.value,x.mid,x.best,x.other].forEach(function(s){if(!s||fresh(s))return;var n=complete(parts,s.gpu?{gpu:s.gpu}:{},s.gpu?plus(want(s.gpu),{fresh:1,ram:s.ram.k.gb}):w({noGpu:1,cores:6,fresh:1,ram:s.ram.k.gb}));s.up=n?total(n):0;
   (s.gpu&&parts.packs||[]).forEach(function(p){if(fresh(p)&&p.gpu&&p.gpu.k.m===s.gpu.k.m&&p.gpu.k.gb===s.gpu.k.gb&&p.ram.k.gb>=16&&p.ssd.k.gb>=480&&(!s.up||p.pk.v<s.up))s.up=p.pk.v})});
if(x.other&&x.min&&idOf(x.other)===idOf(x.min))x.other=null;   /* 0.131.0: not the same system under two names */
if(x.best&&x.min&&idOf(x.best)===idOf(x.min))x.min=null;return x}}
/* 0.132.1: everything from one store (one parcel, one invoice): the same questions asked of each store's own parts alone. A part is
   listed at the store where it is cheapest, so a store shows only what it sells at the lowest price we read; the page says so */
function oneStore(parts,opt){var o={},low={},x,seen={},all=[],floor=null,ref;for(x in opt||{})o[x]=opt[x];o.way='parca';ref=recommend(parts,o);ref=ref.best||ref.min;
 for(x in o)low[x]=o[x];low.budget=0;if(o.use==='oyun'&&!(o.games&&o.games.length))low.games=['gta'];   /* what the store asks at least for such a system */
 function full(s){return s&&!missing(s).length&&(s.gpu||!(ref&&ref.gpu)&&o.use!=='oyun'||ref&&!ref.gpu)}
 (parts.cpu||[]).forEach(function(c){var st=c.st,own={},f,s;if(!st||seen[st])return;seen[st]=1;ORDER.forEach(function(k){own[k]=(parts[k]||[]).filter(function(p){return p.st===st})});
  f=recommend(own,o);s=f.best||f.min;if(!full(s)||o.budget&&total(s)>o.budget)s=recommend(own,low).min;if(!full(s))return;
  if(o.budget&&total(s)>o.budget){if(!floor||total(s)<total(floor.s))floor={s:s,st:st}}else all.push({s:s,st:st})});
 all.sort(function(a,b){return (o.budget&&a.s.gpu&&b.s.gpu?speed(b.s)-speed(a.s):0)||total(a.s)-total(b.s)});return {list:all.slice(0,3),floor:floor,ref:ref}}
/* 0.129.0: the generation in a few words, and what it means later. Short, plain, and only what the makers have said */
function era(s){var k=s.cpu.k.s,d=s.ram.k.d;return (FRESH[k]?'Yeni nesil':'Önceki nesil')+' ('+(k.charAt(0)==='A'?k:'Intel '+k.slice(3))+', DDR'+d+')'}
function outlook(s,play){var k=s.cpu.k.s,r=s.ram.k,out=[];
 out.push(k==='AM5'?'Soketi güncel: ileride anakartı ve belleği değiştirmeden daha güçlü bir işlemci takabilirsin.':k==='LGA1851'?'Belleği güncel. Intel sonraki nesilde soketi değiştiriyor; işlemciyi yenilemek istersen anakart da değişir.':
  r.d===5?'Soketi önceki nesil: ileride anakart ve işlemci değişir, DDR5 belleği taşıyabilirsin.':'Önceki nesil: ileride işlemciyi yenilemek istersen anakart ve bellek de değişir.');
 if(s.up)out[0]+=' '+(s.gpu?'Aynı ekran kartıyla yeni':'Yeni')+' nesil sistem '+whole(s.up)+'’den başlıyor.';
 if(r.n<2&&r.d===5)out.push('Tek modül '+r.gb+' GB: aynısından bir tane daha takınca oyunlar biraz daha hızlanır'+(r.gb<32?', bellek '+r.gb*2+' GB olur.':'.'));
 if(play&&s.gpu&&s.gpu.k.gb===8)out.push('8 GB ekran belleği Full HD’ye yeter; 1440p’de ve en yüksek ayarda sınıra takılabilir.');
 return out}
/* the system in one line, for the budget pages */
function brief(s){return [shortName(s.cpu),s.gpu?s.gpu.k.m+' '+s.gpu.k.gb+' GB':'',s.ram.k.gb+' GB DDR'+s.ram.k.d+(s.ram.k.n>1?' (çift modül)':' (tek modül)'),size(s.ssd.k.gb)+' SSD'].filter(Boolean).join(', ')}
/* one answer for the assistant's "60 bine bilgisayar topla" link */
function suggest(parts,budget){return recommend(parts,{use:'oyun',budget:budget}).best}
function idOf(s){return s?ORDER.map(function(p){return s[p]?s[p].id:0}).join():''}
/* 0.88.0 (user): a list shows only what suits the system being built. '' when it suits, otherwise why not: cards that do not run
   the chosen games at the chosen settings, processors that hold the chosen card back, too little memory or disk for games, an
   entry board under a processor that draws a lot, a cooler too small for the processor */
function apt(slot,it,sel,aim){var k=it.k,g=sel.gpu&&sel.gpu.k,c=sel.cpu&&sel.cpu.k,games=aim&&aim.games||[],play=games.length>0||!!(g&&g.f),t={},x;
 if(slot==='gpu'&&games.length){if(!k.f)return 'oyun ölçümü yok';for(x in sel)if(x!=='cpu')t[x]=sel[x];t.gpu=it;
  if(!games.every(function(m){return runs(t,m,aim.q,aim.r)>0}))return 'seçtiğin oyunlara yetmez'}
 if(slot==='cpu'&&g&&g.f&&(k.q||0)<pair(sel.gpu)[0])return 'seçili ekran kartını yavaşlatır';
 if(slot==='cpu'&&games.some(function(m){return GAMES[m][1]>60})&&(k.q||0)<52)return 'saniyede 144 kare için yavaş';
 if(slot==='ram'&&play&&k.gb<8)return 'oyun için küçük';
 if(slot==='ssd'&&play&&k.gb<480)return 'oyunlar için küçük';
 if(slot==='mb'&&c&&c.w>140&&/^(A|H)\d/.test(k.k))return 'bu işlemci için giriş sınıfı';
 if(slot==='fan'&&c&&(c.w>200&&!(k.q&&k.r>=240)||c.w>100&&!k.q&&k.mm&&k.mm<120))return 'bu işlemciyi soğutmaya yetmez';
 return ''}
/* level of a graphics card (by speed figure) or processor (by gaming speed): 0 entry, 1 middle, 2 upper, 3 top; -1 not measured */
function tier(slot,it){var k=it.k;if(slot==='gpu')return k.z?k.z>=200?3:k.z>=150?2:k.z>=100?1:0:-1;if(slot==='cpu')return k.q?k.q>=85?3:k.q>=70?2:k.q>=55?1:0:-1;return -1}
function load(d,slots){var out={};(slots||ORDER).forEach(function(s){out[s]=(d.parts[s]||[]).map(function(r){return {id:r[0],n:r[1],h:'urun/'+r[2]+'',i:r[3]?'img/'+r[3]:'',v:r[4],st:r[5],s:r[6],k:r[7],b:r[8]||''}})});
 if(!slots)out.packs=(d.packs||[]).map(pack).filter(Boolean);return out}
var API={need:need,clash:clash,fits:fits,missing:missing,total:total,complete:complete,suggest:suggest,recommend:recommend,oneStore:oneStore,runs:runs,GAMES:GAMES,load:load,ORDER:ORDER,apt:apt,tier:tier,worth:worth,speed:speed,fresh:fresh,era:era,outlook:outlook,versus:versus,brief:brief};
if(typeof module!=='undefined'&&module.exports){module.exports=API;return}
root.kapisTopla=API;

var box=document.getElementById('topla');if(!box)return;
var EXTRA=['monitor','klavye','mouse','ses','kfan'];
var NAMES={cpu:'İşlemci',mb:'Anakart',ram:'Bellek (RAM)',gpu:'Ekran kartı',ssd:'SSD',psu:'Güç kaynağı',kasa:'Kasa',fan:'İşlemci soğutucu',monitor:'Monitör',klavye:'Klavye',mouse:'Mouse',ses:'Kulaklık',kfan:'Kasa fanı'};
var TAB={ram:'Bellek',fan:'Soğutucu',kfan:'Kasa fanı'},LEVELS=['Giriş','Orta','Üst','Zirve'];
var ICON={cpu:'<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',mb:'<rect x="4" y="3" width="16" height="18" rx="1"/><rect x="7" y="6" width="5" height="5"/><path d="M15 6v7M17 6v7M7 15h10M7 18h6"/>',
 ram:'<rect x="2" y="8" width="20" height="8" rx="1"/><path d="M6 10v3M10 10v3M14 10v3M18 10v3M5 16v2M19 16v2"/>',gpu:'<rect x="4" y="7" width="18" height="10" rx="1"/><circle cx="10" cy="12" r="2.6"/><circle cx="17" cy="12" r="2.6"/><path d="M2 5v14M7 17v2h6v-2"/>',
 ssd:'<rect x="3" y="7" width="18" height="10" rx="1"/><path d="M6 10h4v4H6zM13 10h5M13 14h3"/>',psu:'<rect x="3" y="5" width="18" height="14" rx="1"/><circle cx="10" cy="12" r="4"/><path d="M17 9v2M17 14v1"/>',kasa:'<rect x="6" y="2" width="12" height="20" rx="1"/><circle cx="12" cy="8" r="2.5"/><path d="M9 14h6M9 17h6"/>',
 fan:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.8"/><path d="M12 10c0-4 4-5 4-2s-2 3-4 4M14 12c4 0 5 4 2 4s-3-2-4-4M12 14c0 4-4 5-4 2s2-3 4-4M10 12c-4 0-5-4-2-4s3 2 4 4"/>',monitor:'<rect x="2" y="4" width="20" height="13" rx="1"/><path d="M12 17v3M8 20h8"/>',
 klavye:'<rect x="2" y="7" width="20" height="10" rx="1"/><path d="M5 10h1M9 10h1M13 10h1M17 10h2M7 14h10"/>',mouse:'<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 6v4"/>',ses:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',
 kfan:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.5"/><path d="M12 10.5c-1-2 0-4 2-3.5M13.5 12c2-1 4 0 3.5 2M12 13.5c1 2 0 4-2 3.5M10.5 12c-2 1-4 0-3.5-2"/>'};
var PLATFORMS=[['','Hepsi',''],['AM5','AMD AM5','yeni nesil · DDR5'],['AM4','AMD AM4','önceki nesil · DDR4'],['LGA1851','Intel 1851','yeni nesil · DDR5'],['LGA1700','Intel 1700','önceki nesil · DDR4 ya da DDR5']];
var USES=[['oyun','Oyun'],['ofis','Ofis ve günlük işler'],['yapay','Yapay zeka'],['video','Müzik ve video']],QUALITY=['Orta','Yüksek','Ultra'],RES=['Full HD (1080p)','2K (1440p)','4K (2160p)'];
var parts=null,extras=null,sel={},cnt={},open='',plat='',find='',order='fiyat',show=12,mark='',lvl=-2,note='',wiz={use:'',games:[],q:1,r:0,cpu:'',gpu:'',budget:'',way:'',solid:'',shop:''},found=null,aim=null;
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function button(cls,text,fn){var b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b}
function icon(slot){var s=el('span','tp-ico');s.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[slot]+'</svg>';return s}
function tl(k){return (k/100).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' TL'}
function whole(k){return Math.round(k/100).toLocaleString('tr-TR')+' TL'}
/* 0.97.0 (big list R10): the chosen system as a picture drawn in the browser; shared through the phone's share menu or downloaded.
   Only what the page already shows: part names, our last prices, the total and the page address. Nothing is sent anywhere. */
function picture(){var chosen=ORDER.concat(EXTRA).filter(function(x){return sel[x]});if(!chosen.length)return;
 var W=1080,H=Math.max(1080,430+chosen.length*96),c=document.createElement('canvas');c.width=W;c.height=H;var g=c.getContext('2d'),F='"Segoe UI",Roboto,Arial,sans-serif',stores={};
 function fit(t,max){if(g.measureText(t).width<=max)return t;while(t.length>4&&g.measureText(t+'…').width>max)t=t.slice(0,-1);return t+'…'}
 var site=(document.title.split('·').pop()||'').trim(),day=new Date().toLocaleDateString('tr-TR');
 g.fillStyle='#0f1b2d';g.fillRect(0,0,W,H);g.fillStyle='#e8b24a';g.font='600 34px '+F;g.fillText('Kendin Topla · '+site,64,90);
 g.fillStyle='#ffffff';g.font='700 56px '+F;g.fillText('Toplamayı düşündüğüm sistem',64,170);
 var y=250;chosen.forEach(function(x){var it=sel[x],n=count(x);stores[it.st]=1;g.fillStyle='#9fb0c4';g.font='400 26px '+F;g.fillText(NAMES[x]+(n>1?' · '+n+' adet':''),64,y);
  g.fillStyle='#e8b24a';g.font='600 32px '+F;var price=whole(it.v*n),pw=g.measureText(price).width;g.fillText(price,W-64-pw,y+38);
  g.fillStyle='#ffffff';g.font='400 32px '+F;g.fillText(fit(it.n,W-160-pw),64,y+38);y+=96});
 g.fillStyle='#2b4059';g.fillRect(64,y-20,W-128,2);g.fillStyle='#ffffff';g.font='700 60px '+F;g.fillText('Toplam '+whole(sum()),64,y+60);
 g.fillStyle='#9fb0c4';g.font='400 26px '+F;g.fillText(chosen.reduce(function(n,x){return n+count(x)},0)+' ürün · '+Object.keys(stores).length+' mağaza · kargo dâhil · '+day+' fiyatları',64,y+110);
 g.fillText('Fiyatlar değişebilir; almadan önce mağaza sayfasına bak.',64,y+150);g.fillStyle='#e8b24a';g.font='600 30px '+F;g.fillText(location.host+location.pathname,64,H-56);
 c.toBlob(function(blob){if(!blob)return;var f=null;try{f=new File([blob],'sistemim.png',{type:'image/png'})}catch(e){}
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],text:'Toplamayı düşündüğüm sistem: '+location.href}).catch(function(){});return}
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='sistemim.png';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1000)},'image/png')}
function size(gb){return gb>=1000?(gb/1000).toLocaleString('tr-TR')+' TB':gb+' GB'}
function fold(s){return String(s).toLocaleLowerCase('tr').replace(/[çğıöşü]/g,function(c){return {'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u'}[c]})}
function isExtra(s){return EXTRA.indexOf(s)>=0}
function count(s){return sel[s]&&cnt[s]>1?cnt[s]:1}
/* 0.88.0 (user): how many of a part: memory up to the board's slots (2 on ITX, else 4: check the board's page), up to 4 disks,
   up to 10 case fans. A graphics card stays one: games have not used two cards since SLI and CrossFire ended. */
function most(s){if(s==='ram')return sel.ram?Math.max(1,Math.floor((sel.mb&&sel.mb.k.f==='ITX'?2:4)/sel.ram.k.n)):1;return s==='ssd'?4:s==='kfan'?10:1}
function sum(){return ORDER.concat(EXTRA).reduce(function(n,s){return n+(sel[s]?sel[s].v*count(s):0)},0)}
function amount(s){var m=most(s);if(m<2||!sel[s])return null;var x=el('select','tp-qty');x.setAttribute('aria-label',NAMES[s]+' adedi');
 for(var i=1;i<=m;i++){var o=el('option','',i+' adet');o.value=i;o.selected=count(s)===i;x.appendChild(o)}
 x.addEventListener('click',function(e){e.stopPropagation()});x.addEventListener('change',function(){cnt[s]=Number(x.value);save();draw()});return x}
function facts(slot,k){if(slot==='cpu')return [k.s,k.c?k.c+' çekirdek':'',k.v===0?'görüntü çıkışı yok, ekran kartı şart':k.v===1?'kendi görüntü çıkışı var':'',k.t?'kutusuz (tray)':''];
 if(slot==='mb')return [k.s,k.k,'DDR'+k.d,k.f];if(slot==='ram')return ['DDR'+k.d+(k.m?' '+k.m+' MHz':'')+(k.c?' CL'+k.c:''),k.gb+' GB',k.n>1?k.n+' modül':'tek modül'];
 if(slot==='gpu')return [k.m,k.gb?k.gb+' GB':'','en az '+k.p+' W güç kaynağı',k.z?'hız ~'+k.z:''];
 if(slot==='ssd')return [size(k.gb),k.m?'M.2':'SATA'];if(slot==='psu')return [k.w+' W'];
 if(slot==='kasa')return ['en büyük '+k.f+' anakart',k.w?k.w+' W güç kaynağı içinde':''];if(slot==='fan')return [k.q?'sıvı'+(k.r?' '+k.r+' mm':''):'hava',k.i?'':'soket desteğine bak'];return []}
function save(){ORDER.concat(EXTRA).forEach(function(s){if(!sel[s]||cnt[s]>most(s))cnt[s]=sel[s]?most(s):0});
 var ids=ORDER.concat(EXTRA).filter(function(s){return sel[s]}).map(function(s){return sel[s].id+(count(s)>1?'x'+count(s):'')}).join(',');
 if(history.replaceState)history.replaceState(null,'',location.pathname+(ids?'#p='+ids+(aim?'&o='+aim.games.join('.')+'-'+aim.q+'-'+aim.r:''):''))}
/* 0.85.0 (user): the facts of a part without choosing it: the picture opens a window (tap, or resting the mouse on it, as on the
   product cards) with these lines and the 30-day price chart; the name goes to the product page */
function detail(slot,k){if(slot==='cpu')return [['Soket',k.s],['Çekirdek',k.c],['Görüntü çıkışı',k.v===1?'Kendi üzerinde var':k.v===0?'Yok, ekran kartı şart':''],['Satış şekli',k.t?'Kutusuz (tray): soğutucu gelmez, garantisini mağazaya sor':'']];
 if(slot==='mb')return [['Soket',k.s],['Yonga seti',k.k],['Bellek türü','DDR'+k.d],['Boyut',k.f],['Ekran kartı yuvası',k.e===3?'PCIe 3.0':''],['Nesil',FRESH[k.s]?'Güncel soket':'Önceki nesil soket']];
 if(slot==='ram')return [['Tür','DDR'+k.d],['Hız',k.m?k.m+' MHz'+(k.c?', CL'+k.c:''):''],['Kapasite',k.gb+' GB'],['Modül',k.n>1?k.n+' adet':'1 adet']];
 if(slot==='gpu')return [['Model',k.m],['Ekran belleği',k.gb?k.gb+' GB':''],['Önerilen güç kaynağı','en az '+k.p+' W'],['Oyun hızı puanı',k.z?'yaklaşık '+k.z+' (RTX 5060 = 100)':'']];
 if(slot==='ssd')return [['Kapasite',size(k.gb)],['Bağlantı',k.m?'M.2':'SATA']];
 if(slot==='psu')return [['Güç',k.w+' W']];
 if(slot==='kasa')return [['Sığan en büyük anakart',k.f],['Güç kaynağı',k.w?k.w+' W, içinde':'Ayrıca alınır']];
 if(slot==='fan')return [['Tür',k.q?'Sıvı soğutma':'Hava soğutma'],['Radyatör',k.q&&k.r?k.r+' mm':''],['Fan',k.mm?k.mm+' mm':''],['Soket bilgisi',k.i?'Adında yazıyor':'Ürün sayfasından kontrol et']];return []}
function pairs(rows){var t=el('dl');rows.forEach(function(r){if(!r[1])return;t.appendChild(el('dt','',r[0]));t.appendChild(el('dd','',String(r[1])))});return t}
function facet(slot,it){return function(){var d=el('div','tp-pop');if(it.i){var im=el('img');im.src=it.i;im.alt='';d.appendChild(im)}d.appendChild(pairs(detail(slot,it.k).concat([['Fiyat',tl(it.v)+' · '+it.st]])));return d}}
function pic(it){var p=el('span','tp-pic');if(it.i){var im=el('img');im.src=it.i;im.alt='';im.loading='lazy';p.appendChild(im)}else p.appendChild(el('b','',it.n.slice(0,2)));return p}
function look(slot,it){var p=pic(it);p.className='tp-pic tp-look';p.tabIndex=0;p.setAttribute('role','button');p.setAttribute('aria-label',it.n+' özelliklerini aç');p.dataset.chart=it.h;p.dataset.title=it.n;
 p.appendChild(el('i','','i'));if(root.kapisPop)root.kapisPop(p,facet(slot,it));return p}
function info(slot,it){var d=el('span','tp-info');var a=el('a','',it.n);a.href=it.h;a.target='_blank';a.title='Ürün sayfasını aç';var b=el('b');b.appendChild(a);d.appendChild(b);d.appendChild(el('small','',facts(slot,it.k).filter(Boolean).join(' · ')));return d}
function go(id){var e=document.getElementById(id);if(e&&e.scrollIntoView)e.scrollIntoView({block:'start',behavior:'smooth'})}
function turn(slot){open=slot;find='';order='fiyat';show=12;mark='';lvl=sel[slot]?tier(slot,sel[slot]):-2;if(lvl<0)lvl=-2;
 if(isExtra(slot)&&!extras){extras={};fetch('assets/toplama-ek.json').then(function(r){return r.json()}).then(function(d){extras=load(d,EXTRA);draw()}).catch(function(){extras=null;note='Liste yüklenemedi; yeniden dene.';open=ORDER[0];draw()})}
 draw()}
function pick(slot,it){sel[slot]=it;note='';save();var left=missing(sel);if(!isExtra(slot)&&left.length)turn(left[0]);else draw();go(left.length||isExtra(slot)?'tp-tabs':'tp-sum')}
function chips(list,on,fn){var d=el('div','filters tp-chips');list.forEach(function(x){var b=button('chip'+(on(x[0])?' on':''),x[1],function(){fn(x[0])});b.setAttribute('aria-pressed',on(x[0])?'true':'false');if(x[2])b.appendChild(el('small','',' '+x[2]));d.appendChild(b)});return d}
function chooser(slot){var wrap=el('div','tp-list'),extra=isExtra(slot),src=extra?extras&&extras[slot]:parts[slot];
 if(!src){wrap.appendChild(el('p','note','Liste yükleniyor…'));return wrap}
 if(slot==='cpu'||slot==='mb')wrap.appendChild(chips(PLATFORMS.filter(function(p){return !p[0]||parts.cpu.some(function(c){return c.k.s===p[0]})}),function(p){return plat===p},function(p){plat=p;
  if(plat){if(sel.cpu&&sel.cpu.k.s!==plat)delete sel.cpu;if(sel.mb&&sel.mb.k.s!==plat)delete sel.mb;if(sel.ram&&DDR[plat]&&sel.ram.k.d!==DDR[plat])delete sel.ram}show=12;save();draw()}));
 var fit=extra?src:fits(parts,slot,sel).filter(function(it){return !plat||slot!=='cpu'&&slot!=='mb'||it.k.s===plat}),
  all=extra?src:fit.filter(function(it){return !apt(slot,it,sel,aim)}),hid=fit.length-all.length;
 /* 0.90.0 (eksik bulucu): hiding would leave nothing (an AM4 board under an RTX 5080, a 750 W supply for Wukong in 4K): show the
    fitting ones with the reason instead of an empty list */
 var soft=!extra&&!all.length&&fit.length>0;if(soft){all=fit;hid=0}
 if(slot==='gpu'||slot==='cpu'){var have=LEVELS.map(function(_,i){return all.some(function(it){return tier(slot,it)===i})});if(lvl>=0&&!have[lvl])lvl=-2;
  var lv=[[-2,'Hepsi']].concat(LEVELS.map(function(t,i){return [i,t]}).filter(function(x){return have[x[0]]}));
  if(lv.length>2){var cl=chips(lv,function(x){return lvl===x},function(x){lvl=x;show=12;draw()});cl.insertBefore(el('b','tp-lbl','Seviye'),cl.firstChild);wrap.appendChild(cl)}
  if(lvl>=0)all=all.filter(function(it){return tier(slot,it)===lvl})}
 var marks={},label={};all.forEach(function(it){var f=fold(it.b);if(!f)return;marks[f]=(marks[f]||0)+1;label[f]=label[f]||it.b});if(mark&&!marks[mark])mark='';
 var count=el('p','tp-count');wrap.appendChild(count);
 var tools=el('div','tp-tools'),q=el('input');q.type='search';q.placeholder=NAMES[slot]+' içinde ara';q.value=find;q.setAttribute('aria-label',q.placeholder);tools.appendChild(q);
 var s=el('select');s.setAttribute('aria-label','Sırala');[['fiyat','En ucuz'],['pahali','En pahalı']].concat(slot==='gpu'?[['fp','Fiyat/performans'],['hiz','En hızlı']]:[]).forEach(function(o){var x=el('option','',o[1]);x.value=o[0];x.selected=order===o[0];s.appendChild(x)});
 s.addEventListener('change',function(){order=s.value;show=12;list()});tools.appendChild(s);
 var names=Object.keys(marks).sort(function(a,b){return a.localeCompare(b,'tr')});
 if(names.length>1){var bs=el('select');bs.setAttribute('aria-label','Marka');[['','Tüm markalar']].concat(names.map(function(m){return [m,label[m]+' ('+marks[m]+')']})).forEach(function(o){var x=el('option','',o[1]);x.value=o[0];x.selected=mark===o[0];bs.appendChild(x)});
  bs.addEventListener('change',function(){mark=bs.value;show=12;list()});tools.appendChild(bs)}
 wrap.appendChild(tools);
 if(!extra&&!fit.length){var tips=ORDER.filter(function(x){return x!==slot&&sel[x]}).map(function(x){var t={},y;for(y in sel)if(y!==x)t[y]=sel[y];return [x,fits(parts,slot,t).length]}).filter(function(t){return t[1]});
  /* 0.90.0 (eksik bulucu): nothing fits (a Mini-ITX case and a processor with no ITX board on sale): say which part to change */
  wrap.appendChild(el('p','tp-warn','Seçtiğin parçalara uyan '+NAMES[slot].toLocaleLowerCase('tr')+' şu an satışta yok.'+(tips.length?' '+tips.map(function(t){return NAMES[t[0]]+' değişirse '+t[1]+' ürün uyar'}).join(', ')+'.':'')))}
 if(soft){var why={};fit.forEach(function(it){var a=apt(slot,it,sel,aim);if(a)why[a]=(why[a]||0)+1});var top=Object.keys(why).sort(function(a,b){return why[b]-why[a]})[0]||'';
  wrap.appendChild(el('p','tp-warn','Seçtiğin parçalarla bu listedeki ürünlerin hepsi zayıf kalıyor'+(top?' ('+top+')':'')+'; yine de hepsini gösteriyoruz. '+
   (slot==='cpu'?'Daha hızlı işlemciler için daha yeni bir anakart seç ya da ekran kartını değiştir.':slot==='gpu'?'Oyunu kaldıran kartlar seçili güç kaynağına ya da kasaya uymuyor olabilir; onları değiştir ya da oyun ayarını düşür.':'Seçtiğin diğer parçalardan birini değiştirmeyi dene.')))}
 if(hid)wrap.appendChild(el('p','note',hid+' ürün seçtiğin sisteme '+(slot==='gpu'&&aim?'ya da oyunlarına ':'')+'göre zayıf ya da yetersiz kaldığı için listede yok.'));
 if(slot==='cpu'&&(sel.mb||sel.ram))wrap.appendChild(el('p','note','Yalnızca seçtiğin '+(sel.mb?'anakarta':'belleğe')+' uyan işlemciler görünüyor. Başka bir nesle ya da markaya geçmek için yukarıdan platform seç.'));
 if(slot==='cpu')wrap.appendChild(el('p','note','“Kutusuz (tray)” işlemci üreticinin kutusu ve soğutucusu olmadan satılır; çalışması aynıdır.'));
 var rows=el('div');wrap.appendChild(rows);
 function list(){rows.textContent='';var qw=fold(find).split(/\s+/).filter(Boolean),l=all.filter(function(it){var n=fold(it.n);return (!mark||fold(it.b)===mark)&&qw.every(function(w){return n.indexOf(w)>=0})});
  if(order==='pahali')l=l.slice().reverse();else if(slot==='gpu'&&order!=='fiyat')l=l.filter(function(it){return it.k.z}).sort(function(a,b){return order==='hiz'?b.k.z-a.k.z||a.v-b.v:a.v/a.k.z-b.v/b.k.z});
  if(sel[slot])l=l.filter(function(it){return it.id===sel[slot].id}).concat(l.filter(function(it){return it.id!==sel[slot].id}));   /* the chosen one first */
  count.textContent='';count.appendChild(el('b','',String(l.length)));count.appendChild(document.createTextNode(extra?' ürün':' uyumlu ürün'));
  if(!l.length)rows.appendChild(el('p','note',!src.length?'Şu an bu parçadan fiyatını okuduğumuz ürün yok.':find||mark?'Aramana uyan ürün yok.':'Seçtiklerine uyan '+NAMES[slot].toLocaleLowerCase('tr')+' yok. Bir parçayı değiştirip yeniden dene.'));
  l.slice(0,show).forEach(function(it){var mine=sel[slot]&&sel[slot].id===it.id,r=el('div','tp-row'+(mine?' mine':''));r.appendChild(look(slot,it));r.appendChild(info(slot,it));
   var pr=el('span','tp-price');pr.appendChild(el('b','',tl(it.v)));pr.appendChild(el('small','',it.st));r.appendChild(pr);
   if(mine){var act=el('span','tp-act2'),qn=amount(slot);if(qn)act.appendChild(qn);act.appendChild(button('tp-link','✓ Seçili · Çıkar',function(){delete sel[slot];save();draw()}));r.appendChild(act)}
   else r.appendChild(button('btn','Seç',function(){pick(slot,it)}));rows.appendChild(r)});
  if(l.length>show)rows.appendChild(button('more tp-more','Daha fazla göster ('+(l.length-show)+')',function(){show+=24;list()}))}
 q.addEventListener('input',function(){find=q.value;show=12;list()});list();return wrap}
function tabs(){var wrap=el('div','tp-tabs'),bar=el('div','tp-tabrow');wrap.id='tp-tabs';bar.setAttribute('role','tablist');
 ORDER.concat(EXTRA).forEach(function(s){if(s===EXTRA[0])bar.appendChild(el('span','tp-sep','Ekler'));var b=button('tp-tab'+(open===s?' on':''),'',function(){turn(s)});b.setAttribute('role','tab');b.setAttribute('aria-selected',open===s?'true':'false');
  b.appendChild(icon(s));b.appendChild(el('span','',TAB[s]||NAMES[s]));if(sel[s])b.appendChild(el('i','','✓'));bar.appendChild(b)});wrap.appendChild(bar);
 var n=ORDER.concat(EXTRA).filter(function(s){return sel[s]}).length,mini=button('tp-mini',n?n+' ürün seçildi · '+whole(sum())+' · Sistemini gör ↓':'Henüz parça seçmedin',function(){go('tp-sum')});mini.disabled=!n;wrap.appendChild(mini);return wrap}
function panel(){var c=el('section','tp-slot');c.id='tp-panel';var h=el('div','tp-head');h.appendChild(el('h2','',NAMES[open]));c.appendChild(h);
 if(isExtra(open))c.appendChild(el('p','note','İsteğe bağlı. Bunları önerilere biz eklemeyiz; istersen sen seçersin.'));
 else if(!sel[open]&&missing(sel).indexOf(open)<0)c.appendChild(el('p','note',open==='psu'?'Seçtiğin kasanın içinde güç kaynağı var; ayrıca almana gerek yok.':'Seçtiğin işlemcinin kendi görüntü çıkışı var; oyun için ekran kartı ekleyebilirsin.'));
 c.appendChild(chooser(open));return c}
function warnings(){var out=[],c=sel.cpu&&sel.cpu.k,m=sel.mb&&sel.mb.k;
 if(c&&m&&late(m,c))out.push('Bu anakart, seçtiğin işlemciden önce çıktı. Kutusundan güncel BIOS ile çıkıp çıkmadığını mağazaya sor.');
 if(c&&m&&c.w>140&&/^(A|H)\d/.test(m.k))out.push('Bu işlemci çok güç çeker; '+m.k+' giriş sınıfı bir anakarttır. B, X ya da Z serisi bir anakart daha güvenli olur.');
 if(sel.kasa&&sel.kasa.k.w&&sel.psu&&sel.kasa.k.w>=need(sel))out.push('Seçtiğin kasanın içinde '+sel.kasa.k.w+' W güç kaynağı zaten var. Ayrı güç kaynağını çıkarırsan '+tl(sel.psu.v)+' azalır.');
 if(sel.gpu&&/^GT /.test(sel.gpu.k.m))out.push(sel.gpu.k.m+' yalnızca görüntü vermek içindir, oyun kartı değildir. Oyun için ekran kartını (gerekirse güç kaynağını da) değiştir.');
 if(m&&m.e===3&&sel.gpu&&sel.gpu.k.l===8&&c&&c.e!==3)out.push(m.k+' anakartın ekran kartı yuvası PCIe 3.0. '+sel.gpu.k.m+' sekiz hat kullandığı için burada hız kaybeder; B550 anakart bu kart için daha uygun.');
 if(sel.ram&&sel.ram.k.n*count('ram')===1)out.push(sel.ram.k.d===5?'Tek modül DDR5 oyunlarda yaklaşık %10, adı X3D ile biten işlemcilerde %3 kadar yavaştır. Sonradan aynısından bir tane daha takabilirsin.':'Tek modül DDR4 oyunları belirgin yavaşlatır; iki modüllü takım seç ya da adedi 2 yap.');
 if(m&&m.s==='LGA1700'&&m.d===4)out.push('Bu soket DDR5 ile de çalışır; DDR4 ile oyunlarda %9-14 daha yavaştır. Elinde DDR4 bellek yoksa DDR5’li anakart daha iyi bir seçim.');
 if(c&&!FRESH[c.s])out.push('Önceki nesil soket: ileride işlemciyi yenilemek istersen anakartı da'+(sel.ram&&sel.ram.k.d===4||c.s==='AM4'?' belleği de':'')+' değiştirmen gerekir. Güncel soketler AM5 ve Intel 1851.');
 if(count('ram')>1)out.push('Belleği '+count('ram')+' ayrı paket alıyorsun: hepsi aynı ürün olsun. Anakartının bellek yuvası sayısını ürün sayfasından kontrol et (çoğunda 4, ITX anakartlarda 2).');
 if(sel.ram&&(sel.gpu&&sel.gpu.k.f||aim)&&sel.ram.k.gb*count('ram')<16)out.push('Oyun için toplam en az 16 GB bellek önerilir; adedi artırabilir ya da daha büyük bellek seçebilirsin.');
 if(count('ssd')>1)out.push('Birden çok SSD için anakartın M.2 yuva sayısını ürün sayfasından kontrol et.');
 if(count('kfan')>1)out.push('Kasaya kaç fan takılabildiğini ve fan bağlantılarını kasanın ürün sayfasından kontrol et.');
 if(c&&c.q&&sel.gpu&&sel.gpu.k.f&&c.q<pair(sel.gpu)[0])out.push('Bu ekran kartına göre işlemci zayıf kalabilir; biraz daha güçlü bir işlemci kartın hızını daha iyi kullanır.');
 if(sel.fan&&sel.cpu&&!cools(sel.fan,sel.cpu)&&sel.cpu.k.w>100&&(sel.fan.k.mm||sel.cpu.k.w>200))out.push('Bu işlemci yük altında fazla ısınır; daha büyük bir soğutucu seçmek iyi olur.');
 if(sel.fan&&!sel.fan.k.i)out.push('Soğutucunun adında soket bilgisi yok; işlemcinin soketini desteklediğini ürün sayfasından kontrol et.');
 if(sel.kasa&&(sel.gpu||sel.fan))out.push('Ekran kartının boyu, soğutucunun yüksekliği ve radyatör ürün adında yazmaz; kasanın ölçülerine mağaza sayfasından bak.');return out}
var SAYS={'3':['iyi','Rahat çalışır'],'2':['orta','Yeterli'],'1':['dlss','DLSS/FSR açınca yeterli'],'0':['az','Zorlanır'],'-1':['','Ölçümü yok']};
function verdicts(s,a){var d=el('ul','tp-fit');a.games.forEach(function(g){var v=SAYS[runs(s,g,a.q,a.r)],li=el('li','',GAMES[g][0]);li.appendChild(el('b',v[0],v[1]));d.appendChild(li)});return d}
function finish(){var keep={},x;ORDER.forEach(function(p){if(sel[p])keep[p]=sel[p]});var c=complete(parts,keep,{s:plat})||complete(parts,keep,{s:plat,ram:1,ssd:100,cores:1});
 if(c){for(x in c)sel[x]=c[x];note='Kalan parçalar en düşük fiyatlı uyumlu ürünlerle tamamlandı. İstediğini değiştirebilirsin.'}else note='Seçtiklerine uyan eksiksiz bir sistem bulamadım; bir parçayı değiştirmeyi dene.';save();draw()}
function summary(){var s=el('aside','tp-sum');s.id='tp-sum';s.appendChild(el('h2','','Sistemin'));s.appendChild(el('p','tp-total',tl(sum())));
 var chosen=ORDER.concat(EXTRA).filter(function(x){return sel[x]}),left=missing(sel),stores={};chosen.forEach(function(x){stores[sel[x].st]=1});
 s.appendChild(el('p','note',chosen.length?chosen.reduce(function(n,x){return n+count(x)},0)+' ürün · '+Object.keys(stores).length+' mağaza · kargo dâhil'+(need(sel)?' · en az '+need(sel)+' W':''):'Henüz parça seçmedin.'));
 if(chosen.length){var ul=el('ul','tp-mine');chosen.forEach(function(x){var it=sel[x],li=el('li');li.appendChild(look(x,it));var b=button('tp-go','',function(){turn(x);go('tp-tabs')});b.appendChild(el('small','',NAMES[x]+(count(x)>1?' · '+count(x)+' adet':'')));b.appendChild(el('span','',it.n));b.appendChild(el('b','',tl(it.v*count(x))));b.title='Değiştir';li.appendChild(b);
  var qn=amount(x);if(qn)li.appendChild(qn);var rm=button('tp-x','×',function(){delete sel[x];delete cnt[x];note='';save();draw()});rm.setAttribute('aria-label',NAMES[x]+' parçasını çıkar');li.appendChild(rm);ul.appendChild(li)});s.appendChild(ul)}
 if(note)s.appendChild(el('p','tp-note',note));
 if(left.length)s.appendChild(el('p','note','Kalan: '+left.map(function(x){return NAMES[x]}).join(', ')));else s.appendChild(el('p','tp-ok','✓ Sistem tamam, parçalar birbirine uyuyor.'));
 if(left.length)s.appendChild(button('btn',left.length<ORDER.length?'Kalanını en ucuz uyumlu parçalarla tamamla':'En ucuz sistemi kur',finish));
 if(aim&&sel.gpu&&sel.cpu){s.appendChild(el('h3','tp-h3',QUALITY[aim.q]+' ayar, '+RES[aim.r]));s.appendChild(verdicts(sel,aim))}
 if(chosen.length){s.appendChild(el('p','note','Fiyatlar son okumalarımızdır; satın almadan önce mağaza sayfasına bak.'));var row=el('div','tp-act');
  var copy=button('tp-link','Bağlantıyı kopyala',function(){if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(function(){copy.textContent='Kopyalandı ✓'},function(){})});row.appendChild(copy);
  row.appendChild(button('tp-link','Resim olarak paylaş',picture));
  row.appendChild(button('tp-link','Temizle',function(){sel={};note='';save();turn('cpu')}));s.appendChild(row)}
 warnings().forEach(function(w){s.appendChild(el('p','tp-warn',w))});return s}
/* ---- "Sana göre hazırlayalım": purpose, games, quality, makers, budget -> up to three systems ---- */
function money(raw){var n=parseFloat(String(raw).replace(/\s*(bin|k)\b/i,'000').replace(/[^\d,]/g,'').replace(',','.'));return n?n<1000?n*1000:n:0}
function shortName(it){var m=it.n.match(/Ryzen \d \w+(?: Dual Edition)?|Core (?:Ultra \d|i\d)[ -]\w+(?: Plus)?/i);return m?m[0].replace(/^core/i,'Core').replace(/^ryzen/i,'Ryzen'):it.n}
function take(s){var keep={};EXTRA.forEach(function(e){if(sel[e])keep[e]=sel[e]});ORDER.forEach(function(p){if(s[p])keep[p]=s[p].one||s[p]});sel=keep;ORDER.forEach(function(p){delete cnt[p];if(s[p]&&s[p].x)cnt[p]=s[p].x});note='Öneri seçildi. Parçaların hepsini değiştirebilirsin.';save();if(isExtra(open))open='cpu';draw()}
function option(title,s,why){var c=el('div','tp-opt'),g=s.gpu;c.appendChild(el('h3','',title));c.appendChild(el('p','tp-total',whole(total(s))));
 c.appendChild(pairs([['İşlemci',shortName(s.cpu)],['Ekran kartı',g?g.k.m+' '+g.k.gb+' GB':'İşlemcinin kendi görüntüsü'],['Bellek',s.ram.k.gb+' GB DDR'+s.ram.k.d+(s.ram.x?' ('+s.ram.x+' × '+s.ram.one.k.gb+' GB)':s.ram.k.n===2?' (2 × '+s.ram.k.gb/2+' GB)':'')],['SSD',size(s.ssd.k.gb)],['Anakart',wiz.solid?s.mb.k.k:''],['Güç kaynağı',wiz.solid&&s.psu?s.psu.k.w+' W, 80+ '+['','Standart','Bronze','Gold'][s.psu.k.e]:''],['Nesil',era(s)],['Hız puanı',g&&g.k.z&&wiz.use==='oyun'?g.k.z+' (RTX 5060 = 100)':'']]));
 if(aim)c.appendChild(verdicts(s,aim));c.appendChild(later(s));if(why)c.appendChild(el('p','note',why));
 c.appendChild(button('btn','Bu sistemi seç',function(){take(s);go('tp-tabs')}));return c}
/* what is true of every system on the page is said once under them, not on each card */
function shared(){var l=['min','value','mid','next','best','other'].map(function(k){return found[k]}).concat(found.pack?found.pack.s:null).filter(Boolean).map(function(s){return outlook(s,wiz.use==='oyun')});
 return l.length<2?[]:l[0].filter(function(t){return l.every(function(x){return x.indexOf(t)>=0})})}
function later(s){var u=el('ul','tp-later'+(fresh(s)?'':' old')),all=shared();outlook(s,wiz.use==='oyun').forEach(function(t){if(all.indexOf(t)<0)u.appendChild(el('li','',t))});u.hidden=!u.firstChild;return u}
/* 0.118.0: the store package card; what it says comes from the package page, read at pk.at */
function when(at){var d=new Date(at);function z(n){return (n<10?'0':'')+n}return isNaN(d)?'':z(d.getDate())+'.'+z(d.getMonth()+1)+' '+z(d.getHours())+':'+z(d.getMinutes())}
/* what the package has more and less than our system, in the figures the two cards show; then the price difference */
function versus(p,ref,v){var plus=[],minus=[],g=p.gpu.k,h=ref.gpu&&ref.gpu.k,c=p.cpu.k.q||0,e=ref.cpu.k.q||0,d=v-total(ref),n;
 if(!h)plus.push('ekran kartı var');else if(g.z&&h.z){n=Math.round((g.z/h.z-1)*100);if(n>=3)plus.push('%'+n+' daha hızlı ekran kartı');else if(n<=-3)minus.push('ekran kartı %'+(-n)+' daha yavaş');
  else if(g.y&&h.y&&g.y>h.y*1.03)plus.push('ışın izlemede daha güçlü ekran kartı')}
 c=kind(p.cpu.k,p.ram.k);e=kind(ref.cpu.k,ref.ram.k);
 if(c>e+2)plus.push('daha hızlı işlemci');else if(c<e-2)minus.push('daha yavaş işlemci');
 if(p.ram.k.d>ref.ram.k.d)plus.push('yeni nesil DDR5 bellek');else if(p.ram.k.d<ref.ram.k.d)minus.push('eski nesil DDR4 bellek');
 if(p.ram.k.n>=2&&ref.ram.k.n<2)plus.push('çift kanal bellek');else if(p.ram.k.n<2&&ref.ram.k.n>=2)minus.push('tek kanal bellek');
 if(p.ram.k.gb>ref.ram.k.gb)plus.push(p.ram.k.gb+' GB bellek');else if(p.ram.k.gb<ref.ram.k.gb)minus.push('daha az bellek ('+p.ram.k.gb+' GB)');
 /* 0.131.0 (owner): where a package saves its money: the board and the power supply */
 if(p.mb&&ref.mb){if(entry(p.mb.k)&&!entry(ref.mb.k))minus.push('giriş sınıfı anakart');else if(!entry(p.mb.k)&&entry(ref.mb.k))plus.push('bir sınıf üstü anakart')}
 if(!p.psu&&ref.psu)minus.push('kasayla gelen güç kaynağı');else if(p.psu&&!ref.psu)plus.push('ayrı güç kaynağı');
 if(p.ssd.k.gb>ref.ssd.k.gb)plus.push('daha büyük disk ('+size(p.ssd.k.gb)+')');else if(p.ssd.k.gb<ref.ssd.k.gb)minus.push('daha küçük disk ('+size(p.ssd.k.gb)+')');
 return 'Parça parça toplanan sisteme göre: '+(plus.length?plus.join(', '):'aynı güçte')+(minus.length?'; buna karşılık '+minus.join(', '):'')+'. '+
  (d<0?whole(-d)+' daha ucuz.':d<=total(ref)*.02?'Yalnızca '+whole(d)+' fark.':whole(d)+' daha pahalı.')}
function packOption(x){var p=x.s,k=p.pk,ref=x.ref,g=p.gpu,c=el('div','tp-opt tp-pkg'),a;
 c.appendChild(el('span','tp-badge','Mağaza paketi · '+x.why));c.appendChild(el('h3','','Hazır paket: '+k.n.split('/')[0].trim()));c.appendChild(el('p','tp-total',whole(k.v)));
 c.appendChild(pairs([['Mağaza',k.st+' · tek siparişte'],['İşlemci',shortName(p.cpu)],['Ekran kartı',g.k.m+' '+g.k.gb+' GB'],['Bellek',p.ram.k.gb+' GB DDR'+p.ram.k.d+(p.ram.x?' ('+p.ram.x+' × '+p.ram.one.k.gb+' GB)':'')],
  ['SSD',size(p.ssd.k.gb)],['Kasa ve güç kaynağı',p.psu?'Pakette var':'Pakette var (kasayla gelen '+p.kasa.k.w+' W)'],['Montaj',/yapılmadan/.test(k.as)?'Ücretsiz; ekran kartını ve soğutucuyu sen takarsın':/^Montaj/.test(k.as)?'Ücretsiz':/^Test/.test(k.as)?'Test edilip paketlenir; ekran kartı ve soğutucu ayrı gelebilir':/^Mağazaya/.test(k.as)?'Parçalar toplanmadan da gelir; toplatmak istersen paket sayfasında seç':''],
  ['Nesil',era(p)],['Hız puanı',g.k.z?g.k.z+' (RTX 5060 = 100)':'']]));
 if(aim)c.appendChild(verdicts(p,aim));
 if(ref)c.appendChild(el('p','tp-win',versus(p,ref,k.v)));c.appendChild(later(p));
 if(k.ex.length)c.appendChild(el('p','note','Pakette ayrıca: '+k.ex.join(', ')+'.'));
 if(p.fan&&p.cpu.k.w>180&&!cools(p.fan,p.cpu))c.appendChild(el('p','tp-warn','Paketteki işlemci soğutucusu bu işlemci için küçük kalabilir; mağazada daha büyüğünü seçebilirsin.'));
 c.appendChild(el('p','note','Paketi mağaza hazırlar; içindeki parçaların garantisi ayrı ayrıdır. Paketin sayfasında diski ya da belleği büyüterek de alabilirsin. Fiyatını ve içeriğini mağazanın paket sayfasından okuduk ('+when(k.at)+'); almadan önce orada kontrol et. Parçaları kendin seçmek istersen parça parça toplanan sistemi seç.'));
 a=el('a','btn','Paketi mağazada gör →');a.href=k.u;a.dataset.paket=k.sk;a.target='_blank';a.rel=k.ad?'sponsored nofollow noopener':'nofollow noopener';c.appendChild(a);
 if(k.ad)c.appendChild(el('small','adnote','Reklam · '+k.st+' ortaklık bağlantısı'));return c}
function search(){var b=money(wiz.budget);aim=wiz.use==='oyun'&&wiz.games.length?{games:wiz.games.slice(),q:wiz.q,r:wiz.r}:null;
 found=recommend(parts,{use:wiz.use,games:wiz.games,q:wiz.q,r:wiz.r,cpu:wiz.cpu,gpu:wiz.use==='ofis'?'':wiz.gpu,budget:b*100,way:wiz.use==='oyun'?wiz.way:'',solid:wiz.solid&&wiz.way!=='hazir'});found.budget=b;
 found.single=wiz.shop&&!(wiz.use==='oyun'&&wiz.way==='hazir')?oneStore(parts,{use:wiz.use,games:wiz.games,q:wiz.q,r:wiz.r,cpu:wiz.cpu,gpu:wiz.use==='ofis'?'':wiz.gpu,budget:b*100,solid:wiz.solid}):null;draw()}
function maker(s){return s.gpu?{nvidia:'Nvidia',amd:'AMD',intel:'Intel'}[brand(s.gpu)]:''}
function brandNote(s){var m=s.gpu&&brand(s.gpu);return m==='nvidia'?'Nvidia: DLSS daha çok oyunda var, ışın izlemede daha güçlü.':m==='amd'?'AMD: ışın izleme kapalıyken fiyatına göre hızlı; DLSS yerine FSR kullanır.':''}
function results(){var d=el('div','tp-res'),f=found,use=wiz.use,msg='';
 if(use==='oyun'&&wiz.way==='hazir'){if(f.packs&&f.packs.length){var pr=el('div','tp-opts');f.packs.forEach(function(x){pr.appendChild(packOption(x))});d.appendChild(pr);
   d.appendChild(el('p','note','Yalnızca parçalarını tek tek okuyup uyumunu kontrol ettiğimiz mağaza paketleri. Parça parça toplanan sistemleri görmek için yukarıdan "Fark etmez"i seç.'));return d}
  d.appendChild(el('p','tp-warn',(f.budget?'Bu bütçeye':'Bu seçime')+' uyan hazır paket bulamadım. Parça parça toplanabilecek sistemler aşağıda.'))}
 if(f.single){var o1=f.single,r1=o1.ref,ro=el('div','tp-opts');
  if(o1.list.length){o1.list.forEach(function(x){ro.appendChild(option('Hepsi tek mağazadan: '+x.st,x.s,r1?'Farklı mağazalardan toplanan sistem: '+(r1.gpu?r1.gpu.k.m+' '+r1.gpu.k.gb+' GB ekran kartıyla ':'')+whole(total(r1))+'.':''))});d.appendChild(ro);
   d.appendChild(el('p','note','Tek kargo, tek fatura, sorun çıkarsa tek muhatap. Her mağazanın yalnızca en ucuz olduğu parçalara bakıyoruz; mağazanın kendi sitesinde daha çok seçenek olabilir.'));return d}
  d.appendChild(el('p','tp-warn',o1.floor?'Bu bütçeye tek mağazadan eksiksiz sistem çıkmadı; en ucuzu '+whole(total(o1.floor.s))+' ('+o1.floor.st+'). Farklı mağazalardan toplananlar aşağıda.':'Bu seçimin bütün parçaları tek mağazada bir arada yok. Farklı mağazalardan toplananlar aşağıda.'))}
 if(!f.min&&!f.best)msg=f.floor&&f.budget?'Bu bütçeye eksiksiz bir sistem sığmadı. Şu anki fiyatlarla en ucuzu '+whole(total(f.floor))+' (ekran kartsız).':f.budget||wiz.games.length||use!=='oyun'?'Bu seçime uyan bir sistem bulamadım. Marka ya da kalite seçimini değiştirmeyi dene.':'Önce oyun seç ya da bütçeni yaz; ikisini birlikte verirsen öneri daha isabetli olur.';
 else if(f.over&&f.min)msg='Bütçen bu seçime yetmiyor: şu anki fiyatlarla en az '+whole(total(f.min))+' gerekiyor.'+(aim&&(wiz.q||wiz.r)?' Kaliteyi ya da çözünürlüğü bir basamak düşürmeyi dene.':'');
 else if(use==='oyun'&&f.best&&!f.best.gpu)msg='Bu bütçeye ekran kartı sığmadı; bu sistem günlük işler ve hafif oyunlar içindir.';
 if(msg)d.appendChild(el('p','tp-warn',msg));var row=el('div','tp-opts');
 if(f.min)row.appendChild(option(use==='oyun'?'Seçtiklerine yeten en uygunu':'Yeten en uygunu',f.min,use==='ofis'?'Ofis, internet ve film için ekran kartı gerekmez.':use==='yapay'?'12 GB ekran belleği başlangıç için yeterlidir.':use==='video'?'Müzik ve hafif kurgu için. Müzikte ekran kartı gerekmez, bellek önemlidir.':f.min.gpu?brandNote(f.min):'Bu oyunlar işlemcinin kendi görüntüsüyle de açılır; ekran kartı sonra eklenebilir.'));
 [f.value,f.mid].filter(Boolean).sort(function(a,b){return total(a)-total(b)}).forEach(function(x){row.appendChild(x===f.value?option(f.gain?'Fiyat/performansı en iyisi':!f.best||total(x)>total(f.best)?'Daha güçlü seçenek':'Daha ucuz seçenek',x,
   (f.gain?'Hızına ve ileride yenilenebilmesine göre paranın karşılığını en çok veren seçenek. ':!f.best||total(x)>total(f.best)?'En uygununun bir adım üstü. ':'Bütçenin hepsini harcamak istemezsen. ')+brandNote(x)):!f.best&&f.value&&total(x)>total(f.value)?option('Daha güçlü seçenek',x,'Fiyatı artar, hızı da artar. '+brandNote(x)):
   option('Dengeli seçim',x,(f.best?'Bütçeni zorlamadan bir basamak daha güçlü. ':'En uygunundan daha hızlı, ötekinden daha ucuz. ')+brandNote(x)))});
 if(f.next)row.appendChild(option('Yeni nesil seçenek',f.next,'Aynı bütçede güncel soket ve DDR5. Bugün ekran kartı daha yavaş, ama ileride işlemciyi ve ekran kartını tek tek yenileyebilirsin.'));
 if(f.best)row.appendChild(option((f.pack&&f.pack.why==='daha güçlü'?'Parça parça en güçlüsü':'Bütçenin en güçlüsü')+(f.other?' · '+maker(f.best):''),f.best,use==='ofis'?'Daha hızlı açılış ve daha çok yer. Ofis işi için bundan fazlasına para vermen gerekmez.':use==='yapay'?wiz.gpu==='amd'?'AMD kartlarda bazı yapay zeka programları ek kurulum ister ya da çalışmaz.':'Yapay zeka programlarının çoğu önce Nvidia için hazırlanır. Ekran belleği büyüdükçe daha büyük modeller çalışır.':use==='video'?'Kurgu ve dışa aktarmada çekirdek sayısı ile 32 GB bellek öne çıkar.':brandNote(f.best)));
 if(f.pack)row.appendChild(packOption(f.pack));
 if(f.other)row.appendChild(option(maker(f.other)+' ile',f.other,brandNote(f.other)));
 if(!row.firstChild)return d;d.appendChild(row);
 var all=shared();if(all.length)d.appendChild(el('p','tp-all','Bu sistemlerin hepsi için: '+all.join(' ')));
 if(aim)d.appendChild(el('p','note','Oyun sonuçları yaklaşıktır: yapımcıların açıkladığı gereksinimlerle bağımsız hız ölçümlerinden hesaplanır. Hedef '+(aim.games.some(function(g){return GAMES[g][1]>60})?'rekabetçi oyunlarda saniyede 144, diğerlerinde 60 karedir.':'saniyede 60 karedir.')));return d}
function wizard(){var w=el('section','tp-wiz');w.appendChild(el('h2','','Sana göre hazırlayalım'));
 function line(t,node){var d=el('div','tp-line');d.appendChild(el('b','',t));d.appendChild(node);w.appendChild(d)}
 function set(k){return function(v){wiz[k]=v;found=null;draw()}}function is(k){return function(v){return wiz[k]===v}}
 function numbered(list){return list.map(function(t,i){return [i,t]})}
 line('Ne için kullanacaksın?',chips(USES,is('use'),set('use')));if(!wiz.use){w.appendChild(el('p','note','Ya da aşağıdan parçaları kendin seç.'));return w}
 if(wiz.use==='oyun'){line('Hangi oyunlar? (birden çok seçebilirsin)',chips(Object.keys(GAMES).map(function(g){return [g,GAMES[g][0]]}),function(g){return wiz.games.indexOf(g)>=0},function(g){var i=wiz.games.indexOf(g);if(i<0)wiz.games.push(g);else wiz.games.splice(i,1);found=null;draw()}));
  line('Görüntü kalitesi',chips(numbered(QUALITY),is('q'),set('q')));line('Çözünürlük',chips(numbered(RES),is('r'),set('r')))}
 line('İşlemci markası',chips([['','Fark etmez'],['amd','AMD'],['intel','Intel']],is('cpu'),set('cpu')));
 if(wiz.use!=='ofis')line('Ekran kartı markası',chips([['','Fark etmez'],['nvidia','Nvidia'],['amd','AMD']],is('gpu'),set('gpu')));
 if(wiz.use==='oyun')line('Nasıl gelsin?',chips([['','Fark etmez'],['hazir','Hazır paket','toplanmış gelir'],['parca','Parça parça','kendim toplarım']],is('way'),set('way')));
 if(wiz.way!=='hazir'||wiz.use!=='oyun'){line('Parça seçimi',chips([['','En uygun fiyat'],['1','Uzun ömürlü']],is('solid'),set('solid')));
  if(wiz.solid)w.appendChild(el('p','note','Giriş sınıfı olmayan anakart, bilinen markadan ayrı güç kaynağı (en az 80+ Bronze), 12 cm soğutucu, çift modül bellek ve 1 TB SSD. Biraz daha pahalıdır, yıllarca rahat eder.'));
  line('Mağaza',chips([['','En ucuz mağazalar'],['1','Hepsi tek mağazadan','tek kargo, tek fatura']],is('shop'),set('shop')))}
 var f=el('form','tp-budget'),i=el('input');i.type='text';i.inputMode='numeric';i.placeholder='Örneğin 80.000';i.value=wiz.budget;i.setAttribute('aria-label','Bütçen, TL');i.addEventListener('input',function(){wiz.budget=i.value});f.appendChild(i);
 var b=el('button','btn','Sistemleri göster');b.type='submit';f.appendChild(b);f.addEventListener('submit',function(e){e.preventDefault();wiz.budget=i.value;search();go('tp-found')});line('Bütçen (TL)',f);
 if(found){var r=results();r.id='tp-found';w.appendChild(r)}return w}
function draw(){if(!open)open=missing(sel)[0]||'cpu';var bar=box.querySelector('.tp-tabrow'),x=bar?bar.scrollLeft:0;box.textContent='';box.appendChild(wizard());box.appendChild(tabs());var grid=el('div','tp-grid');grid.appendChild(panel());grid.appendChild(summary());box.appendChild(grid);
 bar=box.querySelector('.tp-tabrow');bar.scrollLeft=x;var on=bar.querySelector('.on');if(on.offsetLeft<bar.scrollLeft||on.offsetLeft+on.offsetWidth>bar.scrollLeft+bar.clientWidth)bar.scrollLeft=on.offsetLeft-20}
fetch('assets/toplama.json').then(function(r){return r.json()}).then(function(d){parts=load(d);var m=location.hash.match(/p=([\dx,]+)/),b=location.search.match(/[?&]butce=(\d+)/),
 o=location.hash.match(/[&#]o=([a-z0-9.]+)-([0-2])-([0-2])/),many={};
 if(o){var gl=o[1].split('.').filter(function(g){return GAMES[g]});if(gl.length)aim={games:gl,q:+o[2],r:+o[3]}}
 if(!m){if(b){wiz.use='oyun';wiz.budget=Number(b[1]).toLocaleString('tr-TR');search();if(found.best)take(found.best)}else draw();return}
 var ids=m[1].split(',').map(function(x){var y=x.split('x');if(y[1])many[y[0]]=+y[1];return +y[0]});
 function keep(s,it){sel[s]=it;if(many[it.id])cnt[s]=many[it.id]}
 ORDER.forEach(function(s){parts[s].forEach(function(it){if(ids.indexOf(it.id)>=0&&!clash(s,it,sel))keep(s,it)})});
 function done(){var n=ids.length-ORDER.concat(EXTRA).filter(function(s){return sel[s]}).length;if(n>0)note=n+' ürün artık listemizde yok ya da fiyatı okunamıyor.';save();draw()}
 if(ORDER.filter(function(s){return sel[s]}).length===ids.length){draw();return}
 fetch('assets/toplama-ek.json').then(function(r){return r.json()}).then(function(d){extras=load(d,EXTRA);EXTRA.forEach(function(s){(extras[s]||[]).forEach(function(it){if(ids.indexOf(it.id)>=0)keep(s,it)})});done()}).catch(done)
}).catch(function(){box.textContent='Parça listesi yüklenemedi. Sayfayı yenilemeyi dene.'});
})(typeof window!=='undefined'?window:this);
