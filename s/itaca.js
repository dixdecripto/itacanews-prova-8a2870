document.documentElement.classList.add('js');
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ok');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.ri').forEach(e=>io.observe(e));
// negli articoli la metà bassa della I si riempie leggendo
const pieno=document.querySelector('#pieno'),corpo=document.querySelector('.corpo');
if(pieno&&corpo){const f=()=>{const r=corpo.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.7-r.top)/r.height));pieno.setAttribute('y',86-46*p);pieno.setAttribute('height',46*p)};addEventListener('scroll',f,{passive:true});f()}
document.querySelector('nav.ed [aria-current]')?.scrollIntoView({block:'nearest',inline:'center'});
document.querySelector('.piu')?.addEventListener('click',e=>{const n=[...document.querySelectorAll('.arch .s[hidden]')];n.slice(0,12).forEach(x=>{x.hidden=false;io.observe(x)});if(n.length<=12)e.target.remove()});
