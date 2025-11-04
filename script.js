// Tiny typewriter + confetti + theme toggle
const el = document.querySelector('.type');
const btn = document.getElementById('acceptBtn');
const confettiSvg = document.querySelector('.confetti');
const toggleTheme = document.getElementById('toggleTheme');

function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }

async function typeLines(lines){
  for (const line of lines){
    await type(line + "\n");
  }
}
async function type(text){
  for (const ch of text){
    el.textContent += ch;
    await sleep(25 + Math.random()*25);
  }
}

function burst(){
  const N = 60;
  const W = window.innerWidth, H = window.innerHeight;
  for (let i=0;i<N;i++){
    const r = 4 + Math.random()*6;
    const x = Math.random()*W;
    const y = -10;
    const dx = (Math.random()-0.5)*2;
    const color = `hsl(${Math.random()*360}, 90%, 65%)`;
    const rect = document.createElementNS('http://www.w3.org/2000/svg','rect');
    rect.setAttribute('x', x);
    rect.setAttribute('y', y);
    rect.setAttribute('width', r);
    rect.setAttribute('height', r*2);
    rect.setAttribute('fill', color);
    confettiSvg.appendChild(rect);
    // simple fall animation
    const duration = 1200 + Math.random()*1200;
    const angle = (Math.random()*0.6-0.3);
    rect.animate([
      { transform: `translate(0,0) rotate(0deg)` },
      { transform: `translate(${dx*100}px, ${H+40}px) rotate(${angle*360}deg)` }
    ], { duration, easing: 'cubic-bezier(.2,.7,.3,1)', fill:'forwards'});
    setTimeout(()=>rect.remove(), duration+50);
  }
}

btn.addEventListener('click', ()=>{
  burst();
  btn.textContent = 'thank you';
  btn.disabled = true;
});

toggleTheme.addEventListener('click', (e)=>{
  e.preventDefault();
  const r = document.documentElement;
  r.dataset.theme = r.dataset.theme === 'light' ? '' : 'light';
});

// boot
try{
  const lines = JSON.parse(document.querySelector('.type').dataset.lines);
  typeLines(lines);
}catch{ /* no-op */ }
