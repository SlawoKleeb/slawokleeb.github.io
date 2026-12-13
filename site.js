const menu = document.querySelector('header button');
const nav = document.querySelector('nav');
document.documentElement.classList.add('js');
function toggle(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.onclick = () => toggle(!nav.classList.contains('open'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { toggle(false); menu.focus(); }
});
const slider = document.querySelector('#rows');
if (slider) {
  const update = () => {
    document.querySelector('#count').textContent = slider.value;
    document.querySelector('#wrong').textContent = '$'+(120*slider.value).toLocaleString('en-US');
  };
  slider.oninput = update;
  update();
}
const canvas = document.querySelector('canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width=1440; canvas.height=1200; ctx.scale(2,2);
  const {sin,cos,exp,abs,pow} = Math;
  function draw(offset) {
    ctx.clearRect(0,0,720,600);
    ctx.fillStyle='#adbcb8';
    for(let x=24;x<710;x+=22)for(let y=36;y<570;y+=22)ctx.fillRect(x,y,1.8,1.8);
    let peak=[0,600];
    for(let i=0;i<=82;i++){
      const v=i/82;
      ctx.beginPath();
      for(let j=0;j<=360;j++) {
        const u=j/360, x=22+560*u+115*v;
        const hill=(a,b,w,d)=>exp(-(((u-a)/w)**2+((v-b)/d)**2));
        const h=257*hill(.557+offset,.44,.137,.245)+164*hill(.27,.62,.134,.23)+135*hill(.82,.34,.106,.24)+72*hill(.68,.77,.143,.14);
        const y=325+211*v-67*u-h*(1+.045*sin(27*u+10*v)+.03*sin(53*u-12*v))-16*sin(u*11+v*5)*sin(v*3.14);
        if(y<peak[1])peak=[x,y];
        ctx.lineTo(x,y);
      }
      ctx.strokeStyle=i===39?'#c34521':'#163c4a';ctx.lineWidth=i===39?3:1.55;
      ctx.stroke();ctx.lineTo(720,600);ctx.lineTo(0,600);ctx.fillStyle='#faf9f4';ctx.fill();
    }
    const [x,y]=peak;
    ctx.strokeStyle=ctx.fillStyle='#bd3e1c';ctx.lineWidth=1.6;
    ctx.beginPath();ctx.arc(x,y,6,0,Math.PI*2);ctx.fill();
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+43,y-43);ctx.lineTo(x+106,y-43);ctx.stroke();
    ctx.font='bold 15px monospace';ctx.fillText('PEAK',x+53,y-51);
  }
  draw(0);
  if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
    canvas.onpointermove=e=>draw((e.offsetX/canvas.clientWidth-.5)*.115);
    canvas.onpointerleave=()=>draw(0);
  }
}
