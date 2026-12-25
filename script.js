document.getElementById('navBtn').onclick=()=>document.querySelector('nav').classList.toggle('open');
const P=[["Aurelis Blazer","women",85000],["Silk Slip Dress","women",62000],["Tailored Shirt","men",38000],["Wool Trousers","men",45000],["Leather Tote","accessories",54000],["Gold Hoop Set","accessories",18000]];
let bag=[];const grid=document.getElementById('grid');
function render(f){grid.innerHTML=P.filter(p=>f==='all'||p[1]===f).map(p=>`<article class="card"><div class="swatch" aria-hidden="true"></div><h3>${p[0]}</h3><p>₦${p[2].toLocaleString()}</p><button class="btn add" data-n="${p[0]}" data-p="${p[2]}">Add to bag</button></article>`).join('');
document.querySelectorAll('.add').forEach(b=>b.onclick=()=>{bag.push([b.dataset.n,+b.dataset.p]);renderBag()});}
function renderBag(){document.getElementById('bag').innerHTML=bag.map(b=>`<li>${b[0]} — ₦${b[1].toLocaleString()}</li>`).join('')||'<li>Your bag is empty.</li>';
document.getElementById('bagTotal').textContent='₦'+bag.reduce((s,b)=>s+b[1],0).toLocaleString();}
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));t.classList.add('active');render(t.dataset.f)});
render('all');renderBag();
document.getElementById('checkout').onclick=()=>{document.getElementById('bagMsg').textContent=bag.length?'Thank you. Our team will email payment and delivery details.':'Add an item first.';if(bag.length){bag=[];renderBag()}};

const bf=document.getElementById('bookForm');
if(bf){bf.onsubmit=e=>{e.preventDefault();const msg=bf.querySelector('.msg');
if(!bf.checkValidity()){msg.textContent='Please complete the highlighted fields correctly.';bf.reportValidity();return;}
msg.textContent='Thank you. Your request has been received and we will confirm shortly.';bf.reset();};}