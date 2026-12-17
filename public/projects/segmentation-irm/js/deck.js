/* La chorégraphie : chaque clic, chaque transition et les notes du présentateur. */
Deck.start(function(B){
 var tl=B.tl,C=Cloud.S;
 function $(i){return document.getElementById(i)}
 function fr(v,d){return v.toFixed(d).replace('.',',')}
 /* compteur animé : to = valeur finale, d = décimales */
 function cnt(id,to,d,t,dur){var o=D.counter($(id),function(v){return fr(v,d)});tl.to(o,{v:to,duration:dur||1.3,ease:'power2.out'},t)}
 var D=Deck;
 gsap.set(C,{op:.32});

 /* ---- démo en direct : vraie coupe 65, seuils puis k-moyennes (mêmes règles que kmeans.py) ---- */
 function setupDemo(){
  var SL=window.SLICE,W=SL.w,HT=SL.h,raw=atob(SL.d),px=new Uint8Array(W*HT),i,n=0,vals=[];
  for(i=0;i<px.length;i++){px[i]=raw.charCodeAt(i);if(px[i]){n++;vals.push(px[i])}}
  var sorted=vals.slice().sort(function(a,b){return a-b});
  function pct(p){var k=(sorted.length-1)*p/100,f=Math.floor(k),c=Math.min(f+1,sorted.length-1);return sorted[f]+(sorted[c]-sorted[f])*(k-f)}
  var ce=[pct(10),pct(50),pct(90)],hist=[ce.slice()];
  for(var it=0;it<100;it++){var sm=[0,0,0],ct=[0,0,0];
   vals.forEach(function(v){var k=0,b=Math.abs(v-ce[0]);for(var j=1;j<3;j++){var d=Math.abs(v-ce[j]);if(d<b){b=d;k=j}}sm[k]+=v;ct[k]++});
   var nw=ce.map(function(c,j){return ct[j]?sm[j]/ct[j]:c});
   var ok=nw.every(function(c,j){return Math.abs(c-ce[j])<=.01});
   ce=nw;if(ok)break;hist.push(nw.slice())}
  var bT=[40.5,83.5],bK=[(ce[0]+ce[1])/2,(ce[1]+ce[2])/2];
  function cls(v,b1,b2){return v<b1?0:(v<b2?1:2)}
  var cT=new Int8Array(px.length),cK=new Int8Array(px.length),dn=0;
  for(i=0;i<px.length;i++)if(px[i]){cT[i]=cls(px[i],bT[0],bT[1]);cK[i]=cls(px[i],bK[0],bK[1]);if(cT[i]!==cK[i])dn++}
  var dpct=100*dn/n,hc=[];for(i=0;i<150;i++)hc.push(0);vals.forEach(function(v){hc[v]++});
  var mxc=Math.max.apply(null,hc),COL=[[91,134,255],[95,209,106],[255,211,78]];
  var O={show:0,b1:0,b2:256,m:0,c1:hist[0][0],c2:hist[0][1],c3:hist[0][2],diff:0};
  var mx=$('dmap').getContext('2d'),img=mx.createImageData(W,HT),hcv=$('dhist'),hx=hcv.getContext('2d'),CW=hcv.width,CH=hcv.height;
  function bnd(){var m=O.m;return[O.b1*(1-m)+(O.c1+O.c2)/2*m,O.b2*(1-m)+(O.c2+O.c3)/2*m]}
  function draw(){
   var b=bnd(),cnt=[0,0,0],sh=O.show,dd=O.diff,j;
   for(i=0;i<px.length;i++){var v=px[i],o=4*i;
    if(!v){img.data[o]=img.data[o+1]=img.data[o+2]=0;img.data[o+3]=255;continue}
    var g=Math.min(255,v*1.75),c=cls(v,b[0],b[1]),r=g,gg=g,bb=g;cnt[c]++;
    if(sh>0){var k=COL[c],a=.78*sh;r=g*(1-a)+k[0]*a;gg=g*(1-a)+k[1]*a;bb=g*(1-a)+k[2]*a}
    if(dd>0&&cT[i]!==cK[i]){r=r*(1-dd)+255*dd;gg=gg*(1-dd)+79*dd;bb=bb*(1-dd)+216*dd}
    img.data[o]=r;img.data[o+1]=gg;img.data[o+2]=bb;img.data[o+3]=255}
   mx.putImageData(img,0,0);
   hx.clearRect(0,0,CW,CH);var L=34,R=CW-14,T=46,BM=CH-60,bw=(R-L)/146;
   for(var q=1;q<146;q++){var h=hc[q]/mxc*(BM-T),c2=cls(q,b[0],b[1]);
    hx.fillStyle=sh>0?'rgba('+COL[c2].join(',')+','+(.35+.55*sh)+')':'rgba(143,160,255,.55)';
    hx.fillRect(L+q*bw,BM-h,Math.max(1,bw-1),h)}
   hx.strokeStyle='#26307a';hx.lineWidth=2;hx.beginPath();hx.moveTo(L,BM+.5);hx.lineTo(R,BM+.5);hx.stroke();
   hx.fillStyle='#8f9ad0';hx.font='22px "JetBrains Mono",monospace';hx.textAlign='center';
   [0,40,80,120].forEach(function(t){hx.fillText(t,L+t*bw,BM+54)});
   if(sh>0){hx.setLineDash([10,8]);hx.lineWidth=3;hx.strokeStyle='rgba(255,255,255,'+sh+')';
    b.forEach(function(x){var X=L+x*bw;hx.beginPath();hx.moveTo(X,T-6);hx.lineTo(X,BM);hx.stroke()});hx.setLineDash([]);
    hx.fillStyle='rgba(255,255,255,'+sh+')';b.forEach(function(x){hx.fillText(Math.round(x),L+x*bw,T-14)})}
   if(O.m>0){[O.c1,O.c2,O.c3].forEach(function(c,k){var X=L+c*bw;hx.globalAlpha=O.m;hx.fillStyle='rgb('+COL[k].join(',')+')';
    hx.beginPath();hx.moveTo(X,BM+4);hx.lineTo(X-12,BM+28);hx.lineTo(X+12,BM+28);hx.closePath();hx.fill();hx.globalAlpha=1})}
   var tot=cnt[0]+cnt[1]+cnt[2];for(j=0;j<3;j++)$('dp'+(j+1)).textContent=fr(100*cnt[j]/tot,1)+' %';
   $('dmode').textContent=dd>.5?fr(dpct,1)+' % des pixels changent de classe':O.m>.5?'k-moyennes · centres '+[O.c1,O.c2,O.c3].map(function(c){return fr(c,1)}).join(' · '):sh>0?'Seuils d’histogramme : 40 et 83':'Intensité de chaque voxel du cerveau'}
  D.watch(O,draw);
  return{
   1:function(t){tl.to(O,{show:1,duration:.6,ease:'power2.out'},t);tl.to(O,{b1:bT[0],b2:bT[1],duration:2.4,ease:'power2.inOut'},t+.2);
    tl.to(C,{burst:.35,duration:.35,ease:'power2.out'},t+.2);tl.to(C,{burst:0,duration:.9,ease:'power2.in'},t+.55)},
   2:function(t){tl.to(O,{m:1,duration:.7,ease:'power2.inOut'},t);
    for(var k=1;k<hist.length;k++)tl.to(O,{c1:hist[k][0],c2:hist[k][1],c3:hist[k][2],duration:1,ease:'power2.inOut'},t+.5+(k-1)*1.1)},
   3:function(t){tl.to(O,{diff:1,duration:.9,ease:'power2.out'},t)}}
 }
 var DM=setupDemo();

 var SC=[
  {id:'s1',n:'Titre',bg:{x:1.2,scale:.9,tilt:.3,h1:225,h2:290,s:0},steps:[
    'Bonjour. Projet 5 : classer LCR, substance grise et substance blanche sur une IRM T1, avec MeVisLab 5.0. Binôme Haitam et Malak.']},
  {id:'s2',n:'Données',bg:{x:1.4,scale:.8,tilt:.2,h1:215,h2:260,s:0},steps:[
    'Image MRHead.nrrd, 256 par 256 par 130, voxels de 1 par 1 par 1,3 mm. Trois classes à séparer.',
    'Code couleur utilisé partout : bleu LCR, vert SG, jaune SB. Chaîne complète : masque, histogramme, Otsu multiple, k-moyennes, carte, volumes, Dice.']},
  {id:'s3',n:'Méthode',bg:{x:1.5,scale:.75,tilt:.35,h1:235,h2:300,s:.3},steps:[
    'Voici le réseau ss.mlab dans MeVisLab.',
    'Étape 1 : masque du cerveau.','Étape 2 : histogramme.','Étape 3 : classification. Étape 4 : évaluation par volumes et Dice.']},
  {id:'s3b',n:'Réseau animé',bg:{x:1.2,scale:.6,tilt:.2,h1:220,h2:290,s:.3},steps:[
    'Étape 1 : l’IRM passe dans un seuil 40 à 120, une érosion, une dilatation et une fermeture, puis le Mask l’applique.',
    'SubImage garde les coupes utiles. L’histogramme et l’Otsu lisent l’IRM masquée.',
    'Trois classifications en parallèle : seuils (IT_LCR, IT_SG, IT_SB), Otsu multiple, k-moyennes. Et le tracé manuel dans DrawVoxels3D.',
    'Sorties : volumes avec CalculateVolume, cartes dans View2D1, comparaison avec le tracé manuel dans View2D2.']},
  {id:'s4',n:'Masque',bg:{x:-1.3,scale:.7,tilt:.15,h1:200,h2:250,s:.3},steps:[
    'Premier masque : il garde du bruit autour du cerveau.','Masque retenu après érosion 9, dilatation 9 et fermeture 11.',
    'Après SubImage (Y 0 à 176) : on retire le bas du crâne.',
    'Seuil 40 à 120. Le volume par seuils passe de 2 042,71 mL avant la coupe à 1 437,49 mL après.']},
  {id:'s5',n:'Histogramme',bg:{x:1.4,scale:.7,tilt:.1,h1:260,h2:310,s:.5},steps:[
    'Histogramme de l’IRM masquée, après correction du masque.',
    'Les intensités vont de 0 à environ 130.','Les seuils retenus : 1 à 40, 41 à 83, 84 à 130.']},
  {id:'s6',n:'Seuillage',bg:{x:-1.4,scale:.65,tilt:.3,h1:180,h2:240,s:.5},steps:[
    'Otsu multiple avec 3 seuils : trois niveaux de gris.','IT_LCR : intensités 1 à 40.','IT_SG : 41 à 83.','IT_SB : 84 à 130. Captures avant la coupe SubImage.']},
  {id:'s7',n:'Carte colorée',bg:{x:1.5,scale:.7,tilt:.2,h1:150,h2:200,s:.6},steps:[
    'Carte colorée superposée à l’IRM, coupe 65.','Table de couleurs : 1 bleu, 2 vert, 3 jaune.','0 transparent : seul le cerveau est coloré.']},
  {id:'s8',n:'K-moyennes',bg:{x:1.5,scale:.75,tilt:.25,h1:280,h2:330,s:.7},steps:[
    'Carte des k-moyennes, k égal 3, coupe 65.','Départ sur les percentiles 10, 50 et 90.','Centres : 43,8 ; 70,5 ; 90,2.']},
  {id:'sd',n:'Démo',bg:{x:1.3,scale:.55,tilt:.1,h1:230,h2:280},steps:[
    'Démonstration en direct sur la coupe 65 de MRHead, masquée comme dans le réseau (masque recalculé en Python). À droite, l’histogramme : chaque barre compte les voxels d’une intensité.',
    'Deux frontières, 40 et 83, glissent sur l’histogramme. Sur cette coupe : LCR 7,9 %, SG 82,3 %, SB 9,8 %. Ces pourcentages sont ceux de la coupe, pas du volume.',
    'Les k-moyennes partent des percentiles 10, 50 et 90 et convergent en trois itérations. Centres sur la coupe : 41,8 ; 66,5 ; 84,3. LCR 22,1 %, SG 52,5 %, SB 25,5 %.',
    'En magenta : les pixels qui changent de classe entre les deux méthodes, 29,8 % de la coupe. C’est là que le LCR dépend du choix du seuil.']},
  {id:'s9',n:'Volumes',bg:{x:0,scale:.6,tilt:.1,h1:230,h2:280,s:.8},steps:[
    'Par seuils : LCR 54,37 mL (3,8 %), SG 838,44 mL (58,3 %), SB 544,68 mL (37,9 %).',
    'Par k-moyennes : LCR 169,50 mL (11,8 %), SG 632,14 mL (44,0 %), SB 636,03 mL (44,2 %).',
    'Par Otsu multiple : LCR 214,44 mL (15,1 %), SG 603,33 mL (42,4 %), SB 605,42 mL (42,5 %). Les classes d’Otsu : 26 à 61, 62 à 81, 82 et plus ; les intensités 1 à 25 sont classées comme fond.',
    'Total par seuils : 2 042,71 mL avant SubImage, 1 437,49 mL après. Le LCR varie de 54 à 214 mL selon la méthode.']},
  {id:'s9b',n:'Modèles',bg:{x:-.6,scale:.65,tilt:.15,h1:200,h2:260,s:.8},steps:[
    'Seuils : deux frontières fixées à la main sur l’histogramme. LCR 54 mL, SG 838, SB 545. Dice manuel du LCR : 0,545.',
    'k-moyennes : trois centres qui convergent tout seuls. LCR 170 mL, SG 632, SB 636. Dice manuel du LCR : 0,708, le meilleur.',
    'Otsu multiple : trois seuils calculés automatiquement. LCR 214 mL, SG 603, SB 605. Dice manuel du LCR : 0,637.',
    'Le LCR varie d’un facteur 4 selon le modèle ; les k-moyennes sont les plus proches du tracé manuel.']},
  {id:'s10',n:'Dice',bg:{x:1.2,scale:.7,tilt:.3,h1:210,h2:270,s:.9},steps:[
    'Dice du LCR : 0,486 entre k-moyennes et seuils, 0,807 entre k-moyennes et Otsu.',
    'SG : 0,860 et 0,927. SB : 0,923 et 0,975.','Le LCR est la classe la moins stable.']},
  {id:'s11',n:'Manuel',bg:{x:1.4,scale:.75,tilt:.15,h1:170,h2:230,s:1},steps:[
    'Zone de 40 par 40, x 100 à 139, y 80 à 119, coupe 65. Ventricule peint en bleu : 323 voxels. Corps calleux en jaune : 123 voxels. Le reste du tissu de la zone compte comme substance grise : 1 154 voxels sur 1 600.',
    'Dice entre le tracé manuel et chaque méthode. LCR : les k-moyennes sont les plus proches, 0,708 ; les seuils 0,545. SG : les seuils sont les meilleurs, 0,772. SB : environ 0,4 pour les trois, car seuls 123 voxels de corps calleux ont été peints.',
    'Limites : une seule coupe, une zone de 40 par 40, une personne. Le Dice mesure l’accord avec un tracé partiel, pas l’exactitude.']},
  {id:'s12',n:'Limites',bg:{x:-1.3,scale:.7,tilt:.2,h1:240,h2:300,s:1},steps:[
    'Classe sombre de l’Otsu : LCR mélangé au cortex.','LCR : 54 mL par seuils, 170 par k-moyennes, 214 par Otsu.',
    'Masque imparfait, volume partiel SG / SB. IntervalThreshold au lieu de l’Otsu simple, fermeture à la place de itkBinaryFillhole.','Validation manuelle : une coupe, une zone de 40 par 40, une personne.']},
  {id:'s13',n:'Questions',bg:{x:1.2,scale:.9,tilt:.3,h1:225,h2:290,s:0},steps:[
    'Le LCR va de 54 mL par seuils à 214 mL par Otsu ; la substance blanche est la plus stable. Sur la zone tracée à la main, les k-moyennes sont les plus proches pour le LCR, Dice 0,71. Merci, des questions ?']}
 ];
 /* fonds : cerveau (s = 1) sur les pages de titre, pics d’histogramme (s = 2) sur la page histogramme, champ calme ailleurs */
 var BG={s1:{x:1.45,scale:1.25,tilt:.25,s:1},s2:{x:1.6,y:.1,scale:.8,tilt:.2,s:1},s5:{x:1.35,y:-.15,scale:.95,tilt:.12,h1:270,h2:45,s:2,wave:.5},s13:{x:1.4,scale:1.2,tilt:.25,s:1}};
 SC.forEach(function(S){S.bg=Object.assign({y:0,wave:0,burst:0},S.bg,{s:0},BG[S.id]||{})});

 /* animations propres à certaines pages : hooks[page][clic] */
 var H={
  s3b:{0:function(t){net(0,t)},1:function(t){net(1,t)},2:function(t){net(2,t)},3:function(t){net(3,t)}},
  s8:{2:function(t){cnt('c1',43.8,1,t);cnt('c2',70.5,1,t+.15);cnt('c3',90.2,1,t+.3)}},
  s9:{0:function(t){bars('a',[3.8,58.3,37.9],[54.37,838.44,544.68],t)},1:function(t){bars('b',[11.8,44.0,44.2],[169.5,632.14,636.03],t)},2:function(t){bars('c',[15.1,42.4,42.5],[214.44,603.33,605.42],t)}},
  s11:{1:function(t){var M=[[.545,.637,.708],[.772,.682,.703],[.403,.389,.382]];M.forEach(function(r,i){r.forEach(function(v,j){cnt('m'+(i+1)+(j+1),v,3,t+.2+(i*3+j)*.08,1.2)})})}},
  s9b:{0:function(t){mrow(1,[54.37,838.44,544.68,.545],t)},1:function(t){mrow(2,[169.5,632.14,636.03,.708],t)},2:function(t){mrow(3,[214.44,603.33,605.42,.637],t)}},
  s10:{0:function(t){dice('1',.486,.807,t)},1:function(t){dice('2',.860,.927,t);dice('3',.923,.975,t+.25)}}
 };
 H.sd=DM;
 gsap.set('#s3b .nd',{opacity:0,scale:.7,transformOrigin:'125px 40px'});gsap.set('#s3b .ed',{strokeDashoffset:1,strokeDasharray:1});gsap.set('#s3b .pk',{opacity:0});
 function net(s,t){var q='#s3b .st'+s;
  tl.to(q+'.ed',{strokeDashoffset:0,duration:1.1,stagger:.12,ease:'power2.inOut'},t);
  tl.to(q+'.nd',{opacity:1,scale:1,duration:.55,stagger:.14,ease:'back.out(1.7)'},t+.25);
  tl.to(q+'.pk',{opacity:1,duration:.4},t+1.3)}
 function bars(k,pc,ml,t){var cls=k==='a'?['sb1','sg1','sy1']:k==='b'?['sb2','sg2','sy2']:['sb3','sg3','sy3'];
  cls.forEach(function(c,i){tl.to('.'+c,{width:pc[i]+'%',duration:1.4,ease:'power3.inOut'},t+.2+i*.12);cnt('v'+(i+1)+k,ml[i],2,t+.3+i*.12,1.5);
   if(pc[i]>20)(function(id,v){var s=$(id);s.textContent=fr(v,1)+' %'})('p'+(i+1)+k,pc[i])});
  gsap.set('.sp',{opacity:0});tl.to('#p2'+k+',#p3'+k,{opacity:1,duration:.5},t+1.4)}
 function mrow(r,v,t){var row=$('s9b').querySelectorAll('.mr')[r-1];
  tl.fromTo(row.querySelector('.ln'),{scaleX:0},{scaleX:1,duration:1,ease:'power3.inOut'},t);
  tl.fromTo(row.querySelector('.nm'),{x:-40},{x:0,duration:.8,ease:'back.out(1.6)'},t);
  v.forEach(function(x,i){cnt('q'+r+(i+1),x,i<3?2:3,t+.3+i*.12,1.3)})}
 function dice(r,a,b,t){[['a',a],['b',b]].forEach(function(x,i){tl.to('#d'+r+x[0],{width:(x[1]*100)+'%',duration:1.3,ease:'power3.out'},t+.2+i*.15);cnt('n'+r+x[0],x[1],3,t+.2+i*.15,1.3)})}

 var prev=null;
 SC.forEach(function(S,i){
  var sc=$(S.id);B.scene(S.n);gsap.set(sc,{autoAlpha:0,scale:1.025,y:18,filter:'blur(14px)'});
  var title=sc.querySelector('h1,h2'),chars=title?D.split(title):[],kick=sc.querySelector('.kick');
  var all=[].slice.call(sc.querySelectorAll('.a'));
  var steps=[];all.forEach(function(el){var k=+(el.dataset.s||0);(steps[k]=steps[k]||[]).push(el)});
  if(i===0){var big=sc.querySelector('.big'),who=sc.querySelector('.who');steps[0]=(steps[0]||[]).concat([big,who])}
  if(S.id==='s13'){var bg2=sc.querySelectorAll('.big');steps[0]=(steps[0]||[]).concat([].slice.call(bg2).filter(function(x){return steps[0].indexOf(x)<0}))}
  /* états de départ */
  gsap.set(chars,{opacity:0,y:50});if(kick)gsap.set(kick,{opacity:0,y:20});
  [].concat.apply([],steps.filter(Boolean)).forEach(function(el){if(!el)return;
   if(el.classList.contains('fig'))gsap.set(el,{opacity:1,clipPath:'inset(-60px 100% -120px -60px)'});
   gsap.set(el,{opacity:el.classList.contains('fig')?1:0,y:el.classList.contains('fig')?0:36});
   if(el.classList.contains('fig'))gsap.set(el.querySelector('img'),{scale:1.14,opacity:0})});
  var ec=sc.querySelectorAll('.fig');
  S.steps.forEach(function(note,k){
   var t=B.t();
   if(k===0){
    if(prev)tl.to(prev,{autoAlpha:0,y:-34,scale:1.012,filter:'blur(9px)',duration:.58,ease:'power3.in'},t);
    var t0=t+(prev?.5:0);
    tl.to(sc,{autoAlpha:1,scale:1,y:0,filter:'blur(0px)',duration:.82,ease:'power3.out'},t0);
    if(kick)tl.to(kick,{opacity:1,y:0,duration:.6,ease:'power2.out'},t0);
    tl.to(chars,{opacity:1,y:0,duration:.8,stagger:.025,ease:'power3.out'},t0+.1);
    tl.to(C,S.bg,t0).to(C,{spin:.2+i*.04,duration:2},t0);
    t=t0+.25;
   }
   (steps[k]||[]).forEach(function(el,j){
    if(el.classList.contains('fig')){
     tl.to(el,{clipPath:'inset(-60px -60px -120px -60px)',duration:1,ease:'power3.inOut'},t+j*.12)
       .to(el.querySelector('img'),{scale:1,opacity:1,duration:1.2,ease:'power3.out'},t+j*.12);
    }else tl.to(el,{opacity:1,y:0,duration:.7,ease:'power3.out'},t+j*.12);
   });
   if(H[S.id]&&H[S.id][k])H[S.id][k](t);
   B.beat(S.n+(S.steps.length>1?' '+(k+1)+'/'+S.steps.length:''),note);
  });
  prev=sc;
 });
 Deck.slot('afterTest',B);
});

