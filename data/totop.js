/* back-to-top plane button, same look as the home page */
(function(){
const s=document.createElement('style');
s.textContent=`
.totop{position:fixed;left:20px;bottom:20px;z-index:60;width:60px;height:60px;padding:0;border-radius:50%;border:0;cursor:pointer;display:grid;place-items:center;background:linear-gradient(145deg,#2a3f5a,#2fb0e6);box-shadow:0 10px 24px rgba(47,176,230,.5),inset 0 0 0 2px rgba(255,255,255,.35);opacity:0;visibility:hidden;transform:translateY(20px);transition:.35s}
.totop.show{opacity:1;visibility:visible;transform:none}
.totop:hover{transform:translateY(-4px);background:linear-gradient(145deg,#f26a21,#f7941d);box-shadow:0 12px 26px rgba(242,106,33,.55),inset 0 0 0 2px rgba(255,255,255,.4)}
.totop:before{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #2fb0e6;animation:ttring 2.4s ease-out infinite}
.totop svg{width:34px;height:34px;fill:#fff;transform:rotate(-90deg);filter:drop-shadow(0 3px 3px rgba(0,0,0,.3));animation:ttbob 2.4s ease-in-out infinite}
.totop i{position:absolute;left:50%;bottom:9px;width:2px;height:12px;margin-left:-1px;border-radius:2px;background:linear-gradient(180deg,rgba(255,255,255,.8),transparent);animation:tttrail 2.4s ease-in-out infinite}
.totop:hover svg{animation:tttakeoff .9s ease-in-out infinite}
@keyframes ttring{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.6);opacity:0}}
@keyframes ttbob{50%{transform:rotate(-90deg) translateX(4px)}}
@keyframes tttrail{50%{height:20px;opacity:.5}}
@keyframes tttakeoff{0%{transform:rotate(-90deg) translateX(0)}45%{transform:rotate(-90deg) translateX(34px);opacity:0}46%{transform:rotate(-90deg) translateX(-34px);opacity:0}100%{transform:rotate(-90deg) translateX(0);opacity:1}}
@media(max-width:700px){.totop{width:52px;height:52px;left:14px;bottom:14px}.totop svg{width:30px;height:30px}.mbar~.totop{bottom:78px}}
@media(prefers-reduced-motion:reduce){.totop,.totop *,.totop:before{animation:none!important;transition:none!important}}
@media print{.totop{display:none}}`;
document.head.append(s);
const b=document.createElement('button');
b.type='button';b.className='totop';b.setAttribute('aria-label','Back to top');
b.innerHTML='<svg viewBox="-48 -38 90 76"><path d="M36 0C36-5 30-6 22-6L8-4-12-36h-9L-11-3-30-2-37-14h-5L-35 0-42 14h5L-30 2-11 3-21 36h9L8 4 22 6C30 6 36 5 36 0Z"/></svg><i></i>';
document.body.append(b);
b.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const t=()=>b.classList.toggle('show',scrollY>600);
addEventListener('scroll',t,{passive:true});t();
})();
