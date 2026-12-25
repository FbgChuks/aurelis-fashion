const U=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=85`;
const products=[
{id:1,name:"Noir Column Dress",cat:"women",price:185000,img:U("1524504388940-b1c1722653e1"),badge:"Look 01",sizes:["XS","S","M","L"]},
{id:2,name:"Ivory Tailored Set",cat:"women",price:164000,img:U("1496747611176-843222e1e57c"),badge:"New",sizes:["S","M","L","XL"]},
{id:3,name:"Milan Long Coat",cat:"women",price:228000,img:U("1539109136881-3be0616acf4b"),badge:"Limited",sizes:["S","M","L"]},
{id:4,name:"Gallery Wrap Dress",cat:"women",price:142000,img:U("1572804013309-59a88b7e92f1"),badge:"Atelier pick",sizes:["XS","S","M","L","XL"]},
{id:5,name:"Ivory Crew Tee",cat:"men",price:78000,img:U("1552374196-c4e7ffc6e126"),badge:"New",sizes:["S","M","L","XL"]},
{id:6,name:"Ivory Atelier Sweatshirt",cat:"men",price:64000,img:U("1620799140408-edc6dcb6d633"),badge:"Natural fibre",sizes:["S","M","L","XL"]},
{id:7,name:"Aurelis Garden Tote",cat:"accessories",price:196000,img:U("1591561954557-26941169b49e"),badge:"Hand finished",sizes:["One size"]},
{id:8,name:"Gold Line Earrings",cat:"accessories",price:58000,img:U("1617038220319-276d3cfab638"),badge:"Gold finish",sizes:["One size"]}
];
const money=n=>"₦"+n.toLocaleString("en-NG");
const grid=document.querySelector("#productGrid"),note=document.querySelector("#shopNote");
let bag=[];
function renderProducts(filter="all"){
  const list=products.filter(p=>filter==="all"||p.cat===filter);
  note.textContent=`Showing ${list.length} ${filter==="all"?"pieces":filter+" pieces"}. Select a size, then add to bag.`;
  grid.innerHTML=list.map(p=>`<article class="product">
    <div class="product-img"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="badge">${p.badge}</span></div>
    <div class="product-info"><p>${p.cat}</p><h3>${p.name}</h3><span class="price">${money(p.price)}</span>
    <div class="sizes" role="group" aria-label="Size for ${p.name}">${p.sizes.map((s,i)=>`<button class="size ${i===Math.min(1,p.sizes.length-1)?"selected":""}" data-size="${s}">${s}</button>`).join("")}</div>
    <button class="add" data-add="${p.id}">Add to bag</button></div></article>`).join("");
  grid.querySelectorAll(".size").forEach(b=>b.onclick=()=>{b.parentElement.querySelectorAll(".size").forEach(x=>x.classList.remove("selected"));b.classList.add("selected")});
  grid.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{
    const p=products.find(x=>x.id==b.dataset.add);
    const size=b.closest(".product").querySelector(".size.selected").dataset.size;
    const found=bag.find(x=>x.id===p.id&&x.size===size);
    found?found.qty++:bag.push({...p,size,qty:1});
    renderBag();toast(`${p.name} (${size}) added to your bag.`);openBag();
  });
}
function setFilter(f){
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===f));
  renderProducts(f);
}
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>setFilter(b.dataset.filter));
document.querySelectorAll("[data-filter-link]").forEach(a=>a.addEventListener("click",()=>setFilter(a.dataset.filterLink)));

const drawer=document.querySelector("#bagDrawer"),scrim=document.querySelector("#scrim");
function openBag(){drawer.hidden=false;scrim.hidden=false;document.body.style.overflow="hidden";document.querySelector("#closeBag").focus()}
function closeBag(){drawer.hidden=true;scrim.hidden=true;document.body.style.overflow="";document.querySelector("#openBag").focus()}
document.querySelector("#openBag").onclick=openBag;
document.querySelector("#closeBag").onclick=closeBag;
scrim.onclick=closeBag;
document.querySelector("#emptyShop").onclick=closeBag;
addEventListener("keydown",e=>{if(e.key==="Escape"&&!drawer.hidden)closeBag()});

function renderBag(){
  const count=bag.reduce((s,x)=>s+x.qty,0),sub=bag.reduce((s,x)=>s+x.price*x.qty,0);
  const delivery=sub===0?0:(sub>=150000?0:7500);
  document.querySelector("#bagCount").textContent=count;
  document.querySelector("#bagEmpty").hidden=bag.length>0;
  document.querySelector("#bagSummary").hidden=bag.length===0;
  document.querySelector("#bagItems").innerHTML=bag.map((x,i)=>`<div class="bag-item">
    <img src="${x.img}" alt=""><div><h3>${x.name}</h3><p>Size ${x.size} · ${money(x.price)}</p>
    <div class="qty"><button data-dec="${i}" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button data-inc="${i}" aria-label="Increase quantity">+</button></div>
    <button class="remove" data-remove="${i}">Remove</button></div><strong>${money(x.price*x.qty)}</strong></div>`).join("");
  document.querySelector("#subTotal").textContent=money(sub);
  document.querySelector("#deliveryCost").textContent=delivery===0?"Complimentary":money(delivery);
  document.querySelector("#grandTotal").textContent=money(sub+delivery);
  document.querySelector("#deliveryNote").textContent=sub>=150000?"Your order qualifies for complimentary delivery in Nigeria.":`Add ${money(150000-sub)} more for complimentary delivery.`;
  drawer.querySelectorAll("[data-inc]").forEach(b=>b.onclick=()=>{bag[b.dataset.inc].qty++;renderBag()});
  drawer.querySelectorAll("[data-dec]").forEach(b=>b.onclick=()=>{const i=b.dataset.dec;bag[i].qty--;if(bag[i].qty<1)bag.splice(i,1);renderBag()});
  drawer.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{bag.splice(b.dataset.remove,1);renderBag()});
}
let toastTimer;
function toast(msg){const t=document.querySelector("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),3200)}

document.querySelector("#checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();const f=e.target,msg=document.querySelector("#checkoutMsg");
  if(!f.checkValidity()){msg.textContent="Please complete your name, a valid email and delivery city.";f.reportValidity();return}
  const ref="AUR-"+Math.random().toString(36).slice(2,8).toUpperCase();
  const total=document.querySelector("#grandTotal").textContent;
  msg.textContent=`Thank you, ${f.name.value.split(" ")[0]}. Order ${ref} is confirmed for ${total}. We will email your delivery window shortly.`;
  bag=[];setTimeout(()=>{renderBag();f.reset()},600);
});
document.querySelector("#fittingForm").addEventListener("submit",e=>{
  e.preventDefault();const f=e.target,msg=document.querySelector("#fittingMsg");
  if(!f.checkValidity()){msg.textContent="Please add your name, a valid email, a date and your size.";f.reportValidity();return}
  msg.textContent=`Thank you, ${f.name.value.split(" ")[0]}. Your private fitting request for ${f.date.value} is received. We will confirm your hour by email.`;
  f.reset();
});
document.querySelector("#newsletterForm").addEventListener("submit",e=>{
  e.preventDefault();const input=document.querySelector("#newsEmail"),msg=document.querySelector("#newsMsg");
  if(!input.checkValidity()){msg.textContent="Please enter a valid email address.";input.reportValidity();return}
  msg.textContent="Welcome to the gold list. Your first letter arrives with the next edit.";e.target.reset();
});
const menuBtn=document.querySelector("#menuBtn"),mobileNav=document.querySelector("#mobileNav");
menuBtn.onclick=()=>{const open=mobileNav.classList.toggle("open");menuBtn.setAttribute("aria-expanded",open)};
mobileNav.querySelectorAll("a").forEach(a=>a.onclick=()=>{mobileNav.classList.remove("open");menuBtn.setAttribute("aria-expanded","false")});
const dateInput=document.querySelector('input[type="date"]');dateInput.min=new Date().toISOString().split("T")[0];
renderProducts();renderBag();
