const $=s=>document.querySelector(s),nav=$('nav'),menu=$('#menu'),motion=$('#motion'),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
function toggleNav(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggleNav(!nav.classList.contains('open'));nav.onclick=()=>toggleNav(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)});
if(!reduced){
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.remove('waiting')}))
 document.querySelectorAll('.block').forEach(el=>{el.classList.add('waiting');reveal.observe(el)})
 document.querySelectorAll('.intro>*').forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'none'}],{duration:700,delay:i*95,fill:'backwards'}))
}
for(let i=0;i<7;i++)$('em').innerHTML+='<i style="animation-delay:-'+(i*0.33)+'s"></i>';
let paused=reduced,t=0,last=0;
const {sin,cos,PI}=Math,T=2*PI;
const cards=[...document.querySelectorAll('.project')]
const scenes=cards.map((el,id)=>{
 const c=el.querySelector('canvas'),d=el.nextElementSibling,g=c.getContext('2d')
 el.onclick=()=>{d.showModal();document.body.style.overflow='hidden'}
 d.querySelector('button').onclick=()=>d.close()
 d.onclose=()=>document.body.style.overflow=''
 d.onclick=e=>{if(e.target===d){let b=d.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()}}
 const item={el,id,c,g,shown:false}
 new IntersectionObserver(([e])=>item.shown=e.isIntersecting).observe(c)
 return item
})
function scene({c,g,id,el}){
 const unit=c.height/300,time=t*.7
 g.setTransform(unit,0,0,unit,c.width/2,c.height/2)
 g.clearRect(-400,-160,800,320)
 g.save()
 const ink=['#90d4ff','#c7ebff','#80c5ff'][id]
 g.strokeStyle=ink;g.fillStyle=ink
 function line(pts,op,width=1){g.globalAlpha=op;g.lineWidth=width;g.beginPath();for(const [a,b]of pts)g.lineTo(a,b);g.stroke()}
 function circle(a,b,r,op,fill=false){g.globalAlpha=op;g.beginPath();g.arc(a,b,r,0,T);if(fill)g.fill();else g.stroke()}
 if(id===0){
  g.rotate(-.38)
  for(let i=0;i<75;i++){
   const a=i*T/75,pts=[]
   for(let j=0;j<=144;j++){
    let v=j*T/144,r=83+30*cos(a+3*v+time)+9*sin(v*3+time)
    pts.push([1.18*r*cos(v),.67*r*sin(v)+33*sin(a+3*v+time)])
   }
   line(pts,.2+.2*cos(a+time),1.1)
  }
 }else if(id===1){
  for(let k=0;k<5;k++){
   const r=85,h=(k-2)*(32+6*sin(time*2)),a=time*.44+.65
   let pts=Array.from({length:5},(_,i)=>[r*1.55*cos(a+i*PI/2),h+r*.5*sin(a+i*PI/2)])
   for(let z=9;z>=0;z--)line(pts.map(([x,y])=>[x,y+z]),z?.21:.94,1.4)
   g.globalAlpha=.22;g.fill()
   for(let i=0;i<4;i++)circle(...pts[i],2.5,.95,true)
  }
 }else{
  g.rotate(time*.12)
  for(let i=1;i<=5;i++)circle(0,0,i*24,.35)
  for(let i=0;i<120;i++){let a=i*T/120,r=i%5?115:107;line([[r*cos(a),r*sin(a)],[120*cos(a),120*sin(a)]],.65)}
  for(let i=0;i<8;i++){g.rotate(PI/4);line([[0,0],[108,0]],.2)}
  for(let i=0;i<25;i++){
   const a=i*21.26,r=20+85*(.5+.5*cos(i*32)),p=r*cos(a),q=r*sin(a),f=Math.pow(.5+.5*cos(time*1.5-a),13)
   circle(p,q,2+f*2,.45+.55*f,true);circle(p,q,6+f*8,f*.8)
  }
  g.rotate(time*1.5);line([[0,0],[108,0]],1,1.5)
  for(let i=0;i<120;i++){g.rotate(-.009);line([[0,0],[108,0]],.1*(1-i/120),1.3)}
 }
 g.restore()
}
function resize(){
 const d=Math.min(devicePixelRatio,1.75)
 scenes.forEach(s=>{s.c.width=s.c.clientWidth*d;s.c.height=s.c.clientHeight*d;scene(s)})
}
function frame(now){
 if(!paused&&now-last>32){
  t+=Math.min(.06,(now-last)/1000);last=now
  scenes.forEach(s=>{if(s.shown)scene(s)})
 }
 requestAnimationFrame(frame)
}
function state(){document.body.classList.toggle('paused',paused);$('label').textContent=paused?'Motion off':'Motion on';motion.setAttribute('aria-pressed',String(!paused))}
motion.onclick=()=>{paused=!paused;state()};
window.addEventListener('resize',resize);resize();state();requestAnimationFrame(frame)

const tone=$('#tone')
function setTone(){document.documentElement.dataset.tone=tone.value}
try{const saved=localStorage.getItem('rahul-tone');tone.value=['gold','silver','blue'].includes(saved)?saved:'sky'}catch{}
setTone()
tone.onchange=()=>{setTone();try{localStorage.setItem('rahul-tone',tone.value)}catch{}}
