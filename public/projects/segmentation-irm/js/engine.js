/* Engine: one paused GSAP master timeline, beats, navigation, keys, overlays, presenter link. */
(function(){
var Q=new URLSearchParams(location.search),MODE=Q.get('mode')||'show',EMB=MODE!=='show';
var D=window.Deck={extras:[],slots:{},mode:MODE,lite:Q.has('lite')||EMB};
var tl,beats=[{name:'Start',notes:'',time:0,scene:-1}],scenes=[],cur=0,tween=null,blk=null,pres=null,ready=false,pending=null,ovOpen=false,sel=0,numBuf='',nt,hide;
function $(i){return document.getElementById(i)}
if(EMB)document.body.classList.add('emb');
/* watchers: the timeline tweens plain objects; fn redraws when values change (checked each frame) */
function J(o){return JSON.stringify(o,function(k,v){return k==='_gsap'?undefined:v})}var W=[];D.watch=function(o,f){var w={o:o,f:f,s:J(o)};W.push(w);f(o)};
gsap.ticker.add(function(){W.forEach(function(w){var s=J(w.o);if(s!==w.s){w.s=s;w.f(w.o)}})});
D.slot=function(n,B){(D.slots[n]||[]).forEach(function(f){f(B)})};
/* helpers */
D.split=function(el){var out=[];var words=el.textContent.trim().split(/\s+/),html=el.innerHTML;if(el.querySelector('em')){var ems=el.querySelector('em').textContent;
 el.innerHTML=html.replace(ems,'§')}else el.textContent='';
 var src=el.querySelector&&el.innerHTML.indexOf('§')>=0?null:null;
 function wrap(node,txt){txt.split(/(\s+)/).forEach(function(w){if(!w.trim()){node.appendChild(document.createTextNode(' '));return}var sw=document.createElement('span');sw.style.display='inline-block';
  w.split('').forEach(function(ch){var s=document.createElement('span');s.textContent=ch;s.style.display='inline-block';sw.appendChild(s);out.push(s)});node.appendChild(sw)})}
 if(html.indexOf('<em>')>=0){var m=html.match(/^(.*?)<em>(.*?)<\/em>(.*)$/);el.textContent='';wrap(el,m[1]);var e=document.createElement('em');wrap(e,m[2]);el.appendChild(e);wrap(el,m[3])}else{el.textContent='';wrap(el,words.join(' '))}
 return out};
D.counter=function(el,fmt){var o={v:0};D.watch(o,function(){el.textContent=fmt?fmt(o.v):Math.round(o.v)});return o};
D.typer=function(el,text){text=text||el.textContent;var o={n:0},sp=[];el.textContent='';text.split('').forEach(function(c){var s=document.createElement('span');s.textContent=c;el.appendChild(s);sp.push(s)});
 D.watch(o,function(){sp.forEach(function(s,i){s.style.visibility=i<Math.round(o.n)?'visible':'hidden'})});return o};
D.decode=function(el,text){text=text||el.textContent;var o={p:0},G='█▓▒░#%&@$*+=<>/\\|';D.watch(o,function(){var k=Math.floor(o.p*text.length),f=Math.floor(o.p*24),s='';
 for(var i=0;i<text.length;i++)s+=(i<k||text[i]===' ')?text[i]:(o.p<=0?'\u00a0':G[(i*7+f*13)%G.length]);el.textContent=s});return o};
/* start-up */
function loaded(f){var done=false;function go(){if(!done){done=true;f()}}setTimeout(go,8000);
 var fp=Promise.race([Promise.all(['600 20px "Inter Tight"','italic 20px "Instrument Serif"','20px "JetBrains Mono"'].map(function(x){return document.fonts.load(x)})),new Promise(function(r){setTimeout(r,5000)})]);
 var ips=Array.prototype.map.call(document.images,function(i){return i.complete?1:new Promise(function(r){i.onload=i.onerror=r})});
 fp.then(function(){return Promise.all(ips)}).then(go,go)}
D.start=function(fn){loaded(function(){build(fn)})};
function build(fn){
 tl=gsap.timeline({paused:true});
 var B={tl:tl,scene:function(t){scenes.push(t)},t:function(){return tl.duration()},
  beat:function(n,notes){var l=beats[beats.length-1].time;if(tl.duration()<=l+.001)tl.to({},{duration:.05},l);beats.push({name:n,notes:notes||'',time:tl.duration(),scene:scenes.length-1})}};
 fn(B);D.extras.forEach(function(f){f(B)});
 var i=EMB?0:parseInt(location.hash.slice(1))||0;cur=Math.max(0,Math.min(beats.length-1,i));tl.time(beats[cur].time,false);
 ready=true;$('loader').style.display='none';if(pending!==null)go(pending.i,false);sync();
 if(EMB){try{parent.postMessage({t:'ready'},'*')}catch(e){}}}
/* navigation */
function flash(f){var fl=$('flash');gsap.killTweensOf(fl);fl.style.opacity=1;f();gsap.to(fl,{opacity:0,duration:.25})}
function go(i,anim){i=Math.max(0,Math.min(beats.length-1,i));if(tween)tween.progress(1);if(i===cur)return;var d=Math.abs(beats[i].time-beats[cur].time),fw=i>cur;
 if(anim&&Math.abs(i-cur)===1)tween=gsap.to(tl,{time:beats[i].time,duration:fw?d:d/1.8,ease:'none',onComplete:function(){tween=null}});
 else if(EMB)tl.time(beats[i].time,false);else flash(function(){tl.time(beats[i].time,false)});
 cur=i;sync()}
function page(i){return beats[i].scene+1}
function sync(){if(!ready)return;var n=beats.length-1;$('pg').textContent=cur?page(cur):'';$('line').style.width=(n?cur/n*100:0)+'%';
 if(!EMB){history.replaceState(null,'','#'+cur)}markOv();
 if(pres&&!pres.closed)pres.postMessage({t:'state',i:cur,beats:beats,scenes:scenes},'*')}
function jumpPage(p){for(var i=0;i<beats.length;i++)if(page(i)===p){go(i,false);return true}return false}
/* black / white */
function setBlank(c){blk=c;var b=$('blank');b.style.background=c||'#000';gsap.to(b,{opacity:c?1:0,duration:.35})}
/* overlays */
function help(){var r=[['→ ↓ PageDown Space N Enter, left-click','Next click'],['← ↑ PageUp Backspace, right-click','Back'],['F, F5','Full screen on/off'],['B or .','Black screen'],['W or ,','White screen'],['P','Presenter view'],['G or O','Overview'],['digits, then Enter','Jump to page number'],['Home / End','First / last click'],['H or ?','This help'],['D','Key tester on/off'],['L','Progress line on/off'],['Esc','Close any overlay']];
 $('help').innerHTML='<h2>Controls</h2><table>'+r.map(function(x){return'<tr><td>'+x[0]+'</td><td>'+x[1]+'</td></tr>'}).join('')+'</table>'}
function ovBuild(){var h='',g=-2;beats.forEach(function(b,i){if(b.scene!==g){g=b.scene;var c=beats.filter(function(x){return x.scene===g}).length;h+=(i?'</div>':'')+'<div class="grp">'+(g<0?'START':'PAGE '+(g+1)+' · '+scenes[g].toUpperCase()+' · '+c+' click'+(c>1?'s':''))+'</div><div class="cells">'}
 h+='<div class="cell" data-i="'+i+'"><small>click '+i+'</small>'+b.name+'<br><small style="margin-top:8px">snapshots not made yet</small></div>'});$('ov').innerHTML=h+'</div>';
 Array.prototype.forEach.call($('ov').querySelectorAll('.cell'),function(c){c.onclick=function(e){e.stopPropagation();go(+c.dataset.i,false);closeAll()}})}
function markOv(){Array.prototype.forEach.call(document.querySelectorAll('.cell'),function(c){var i=+c.dataset.i;c.classList.toggle('cur',i===cur);c.classList.toggle('sel',ovOpen&&i===sel)})}
function openOv(){ovBuild();$('ov').style.display='block';ovOpen=true;sel=cur;markOv();scrollSel()}
function scrollSel(){var c=$('ov').querySelector('.sel');if(c)c.scrollIntoView({block:'nearest'})}
function closeAll(){$('ov').style.display=$('help').style.display='none';ovOpen=false;markOv()}
function toggle(id,fn){var e=$(id),on=e.style.display!=='block';closeAll();if(on){if(fn)fn();e.style.display='block'}}
/* actions */
var K={ArrowRight:'next',ArrowDown:'next',PageDown:'next',' ':'next',n:'next',N:'next',Enter:'next',ArrowLeft:'back',ArrowUp:'back',PageUp:'back',Backspace:'back',f:'full',F:'full',F5:'full',b:'black',B:'black','.':'black',w:'white',W:'white',',':'white',p:'pres',P:'pres',g:'ov',G:'ov',o:'ov',O:'ov',Home:'first',End:'last',h:'help','?':'help',d:'tester',D:'tester',l:'line',L:'line',Escape:'esc'};
function act(a){if(!ready)return'wait';
 if(blk&&(a==='next'||a==='back')){setBlank(null);return'picture back'}
 switch(a){case'next':go(cur+1,true);break;case'back':go(cur-1,true);break;case'first':go(0,false);break;case'last':go(beats.length-1,false);break;
 case'black':case'white':setBlank(blk===a?null:a==='black'?'#000':'#fff');blk=blk?null:a;if(blk)$('blank').style.background=a==='black'?'#000':'#fff';gsap.to($('blank'),{opacity:blk?1:0,duration:.35});break;
 case'full':document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();break;
 case'pres':pres=window.open('presenter.html','presenter','width=1200,height=760');break;
 case'ov':toggle('ov',openOv);break;case'help':toggle('help',help);break;case'esc':closeAll();break;
 case'tester':{var t=$('tester');t.style.display=t.style.display==='block'?'none':'block';break}
 case'line':{var l=$('line');l.style.display=l.style.display==='block'?'none':'block';break}}
 return a}
D.act=act;
if(!EMB){
 var tp=function(s){var t=$('tester');if(t.style.display==='block')t.textContent=s};
 addEventListener('keydown',function(e){if(e.ctrlKey||e.altKey||e.metaKey)return;var a=K[e.key];e.preventDefault();
  if(ovOpen){if(e.key==='Enter'||e.key===' '){go(sel,false);closeAll()}else if(a==='next'){sel=Math.min(beats.length-1,sel+1)}else if(a==='back'){sel=Math.max(0,sel-1)}else if(a==='esc'||a==='ov')closeAll();markOv();scrollSel();tp(e.key+' → overview');return}
  if(/^[0-9]$/.test(e.key)){numBuf+=e.key;$('numbox').style.display='block';$('numbox').textContent='page '+numBuf;clearTimeout(nt);nt=setTimeout(function(){numBuf='';$('numbox').style.display='none'},3000);tp(e.key+' → page digit');return}
  if(e.key==='Enter'&&numBuf){var ok=jumpPage(+numBuf);numBuf='';$('numbox').style.display='none';tp('Enter → jump '+(ok?'ok':'no such page'));return}
  if(!a){tp(e.key+' → not mapped');return}tp(e.key+' → '+act(a))});
 addEventListener('mousedown',function(e){if(e.target.closest&&e.target.closest('.ov'))return;if(e.button===0)act('next');else if(e.button===2)act('back')});
 addEventListener('contextmenu',function(e){e.preventDefault()});
 addEventListener('mousemove',function(){document.body.classList.remove('nocur');clearTimeout(hide);hide=setTimeout(function(){document.body.classList.add('nocur')},2000)});
}
/* presenter link: postMessage works on file:// */
addEventListener('message',function(e){var d=e.data;if(!d)return;
 if(d.t==='hello'&&!EMB){pres=e.source;sync()}
 else if(d.t==='cmd'&&!EMB){pres=e.source;act(d.a)}
 else if(d.t==='go'&&EMB){if(ready)go(d.i,!!d.anim);else pending={i:d.i}}});
/* stage scaling */
function fit(){var s=Math.min(innerWidth/1920,innerHeight/1080),st=$('stage');st.style.transform='scale('+s+') translate(-50%,-50%)';st.style.left='50%';st.style.top='50%'}
addEventListener('resize',fit);fit();
})();
