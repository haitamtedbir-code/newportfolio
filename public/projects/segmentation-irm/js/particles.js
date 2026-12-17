/* Living background: one WebGL point cloud that morphs between shapes.
   CAMERA MATHS (to pin labels to dots): a dot at model position p is spun about Y by (ang+sway), tilted about X by tilt,
   multiplied by S.scale, then moved by (S.x,S.y). Camera sits 4 units back, focal 2.4:
   stageX = 960 + 960 * (p.x*2.4/(16/9)) / (4 - p.z);   stageY = 540 - 540 * (p.y*2.4) / (4 - p.z)   (stage is 1920x1080).
   The shape number S.s is tweened by the timeline: 0 = shape 0, 1 = shape 1 ... fractions are mid-morph. */
(function(){
var Q=new URLSearchParams(location.search),LITE=Q.has('lite')||(Q.get('mode')&&Q.get('mode')!=='show');
if(LITE)document.body.classList.add('lite');
var N=LITE?7000:30000,cv=document.getElementById('gl'),gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true});
var S={s:0,scale:1,tilt:.15,spin:.15,lock:0,sway:.1,op:.9,size:1,noise:.08,wave:0,burst:0,x:0,y:0,h1:225,h2:290,swirl:1.2};
window.Cloud={S:S,N:N};if(!gl)return;
function rng(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function revolve(prof,seed){var r=rng(seed),L=[],tot=0,i,a=new Float32Array(N*3);
 for(i=0;i<prof.length-1;i++){var p=prof[i],q=prof[i+1],w=Math.hypot(q[0]-p[0],q[1]-p[1])*(p[0]+q[0])/2+1e-4;tot+=w;L.push(tot)}
 for(i=0;i<N;i++){var u=r()*tot,k=0;while(L[k]<u)k++;var p0=prof[k],p1=prof[k+1],f=r(),rad=p0[0]+(p1[0]-p0[0])*f,y=p0[1]+(p1[1]-p0[1])*f,th=r()*6.2832;
  a[i*3]=Math.cos(th)*rad;a[i*3+1]=y;a[i*3+2]=Math.sin(th)*rad}return a}
function field(seed){var r=rng(seed),a=new Float32Array(N*3);for(var i=0;i<N;i++){var x=(r()-.5)*5,z=(r()-.5)*3;a[i*3]=x;a[i*3+1]=.3*Math.sin(x*1.6)*Math.cos(z*2)+(r()-.5)*.1;a[i*3+2]=z}return a}
/* cerveau : deux hémisphères séparés par une fissure, sillons, cervelet et tronc */
function brain(seed){var r=rng(seed),a=new Float32Array(N*3),i,x,y,z;
 for(i=0;i<N;i++){var u=r();
  if(u<.8){var th=Math.acos(2*r()-1),ph=r()*6.2832,sx=Math.sin(th)*Math.cos(ph),sy=Math.cos(th),sz=Math.sin(th)*Math.sin(ph);
   var g=1+.07*Math.sin(11*sx+5*sy)*Math.cos(9*sz)+.05*Math.sin(17*sy+7*sz);
   x=.82*sx*g;y=.8*sy*g;z=1.0*sz*g;if(y<-.3)y=-.3+(y+.3)*.55;x=(x>=0?1:-1)*(Math.abs(x)+.05)}
  else if(u<.95){var th2=Math.acos(2*r()-1),ph2=r()*6.2832,gx=Math.sin(th2)*Math.cos(ph2),gy=Math.cos(th2),gz=Math.sin(th2)*Math.sin(ph2),st=1+.06*Math.sin(26*gy);
   x=.48*gx*st;y=-.6+.3*gy*st;z=-.74+.36*gz*st}
  else{var q=r(),ph3=r()*6.2832;x=.1*Math.cos(ph3);y=-.62-q*.45;z=-.34+.1*Math.sin(ph3)}
  a[i*3]=x;a[i*3+1]=y;a[i*3+2]=z}return a}
/* histogramme : trois pics (LCR, SG, SB) sur un plan */
function peaks(seed){var r=rng(seed),a=new Float32Array(N*3),i;
 function f(x){return .5*Math.exp(-Math.pow((x+1.5)/.28,2))+1.25*Math.exp(-Math.pow((x-.1)/.5,2))+1.0*Math.exp(-Math.pow((x-.95)/.32,2))}
 for(i=0;i<N;i++){var x=(r()-.5)*4.6,h=f(x),yy,zz;
  if(r()<.12){yy=-.8;zz=(r()-.5)*2.2}else{yy=-.8+Math.pow(r(),.55)*h;zz=(r()-.5)*(.25+.7*h)}
  a[i*3]=x;a[i*3+1]=yy;a[i*3+2]=zz}return a}
/* (ancienne forme : objectif) lens: barrel with ridges, front glass disc, narrower mount */
var shapes=[field(1),brain(2),peaks(3)];
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}
var pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec3 a,b;attribute vec4 r;uniform float m,t,ang,tilt,sc,asp,size,noise,wave,burst,swirl,sway,bw;uniform vec2 off;varying float v;'+
'vec3 rY(vec3 p,float x){float c=cos(x),s=sin(x);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}'+
'void main(){float k=clamp((m-r.x*.45)/.55,0.,1.);k=k*k*(3.-2.*k);vec3 p=mix(a,b,k);p=rY(p,sin(k*3.14159)*swirl*(r.y*2.-1.)*2.);'+
'p+=(r.yzw-.5)*noise*(.5+.5*sin(t*.8+r.x*40.));p.y+=wave*sin(p.x*2.+t*2.)*.15;p*=1.+burst*(.5+r.y);p=rY(p,ang+sway*sin(t*.4));'+
'float c=cos(tilt),s=sin(tilt);p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);p=p*sc;p.xy+=off;v=r.y;'+
'gl_Position=vec4(p.x*2.4/asp,p.y*2.4,0.,4.-p.z);gl_PointSize=size*bw/1920.*30./(4.-p.z);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision mediump float;uniform vec3 c1,c2;uniform float op;varying float v;void main(){float a=smoothstep(.5,0.,length(gl_PointCoord-.5))*op;gl_FragColor=vec4(mix(c1,c2,v)*a,a);}'));
gl.linkProgram(pr);gl.useProgram(pr);
var bufs=shapes.map(function(a){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);return b});
var rr=rng(9),R=new Float32Array(N*4);for(var i=0;i<N*4;i++)R[i]=rr();var rb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,rb);gl.bufferData(gl.ARRAY_BUFFER,R,gl.STATIC_DRAW);
function at(n,b,sz){var l=gl.getAttribLocation(pr,n);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,sz,gl.FLOAT,false,0,0)}
function U(n,v,v2,v3){var l=gl.getUniformLocation(pr,n);if(v3!==undefined)gl.uniform3f(l,v,v2,v3);else if(v2!==undefined)gl.uniform2f(l,v,v2);else gl.uniform1f(l,v)}
function hsl(h){h=((h%360)+360)%360/60;var c=.55,x=c*(1-Math.abs(h%2-1)),r=[c,x,0,0,x,c][Math.floor(h)%6]||0,g=[x,c,c,x,0,0][Math.floor(h)%6]||0,b=[0,0,x,c,c,x][Math.floor(h)%6]||0;return[r+.35,g+.35,b+.35]}
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);var ang=0,last=0;
gsap.ticker.add(function(time){var dt=Math.min(.1,time-last);last=time;ang=S.lock?0:ang+dt*S.spin;
 var s=Math.max(0,Math.min(shapes.length-1,S.s)),ia=Math.min(Math.floor(s),shapes.length-2),m=s-ia;if(shapes.length<2)m=0;
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 at('a',bufs[ia],3);at('b',bufs[ia+1],3);at('r',rb,4);
 U('m',m);U('t',time);U('ang',ang);U('tilt',S.tilt);U('sc',S.scale);U('asp',16/9);U('size',S.size);U('noise',S.noise);U('wave',S.wave);U('burst',S.burst);U('swirl',S.swirl);U('sway',S.sway);U('bw',cv.width);U('off',S.x,S.y);U('op',S.op);
 var c1=hsl(S.h1),c2=hsl(S.h2);U('c1',c1[0],c1[1],c1[2]);U('c2',c2[0],c2[1],c2[2]);gl.drawArrays(gl.POINTS,0,N)});
/* background colour + grain follow the dials */
var g=document.getElementById('grain'),c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d'),d=x.createImageData(128,128);
for(var j=0;j<d.data.length;j+=4){var v=Math.random()*255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);g.style.backgroundImage='url('+c.toDataURL()+')';
var bg=document.getElementById('bg');gsap.ticker.add(function(){bg.style.setProperty('--h',Math.round(S.h1))});
})();


