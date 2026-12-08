const $=s=>document.querySelector(s),d=$("#dlg");
const load=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch{return v}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let cart=load("cart",[]),fav=load("fav",[]),cat="";
const find=id=>PRODUCTS.find(p=>p.id===id),money=n=>n.toLocaleString("ru-RU")+" so‘m",src=n=>`assets/images/sneaker-${String(n).padStart(2,"0")}.jpg`;
const sum=()=>cart.reduce((s,i)=>s+find(i.id).price*i.qty,0);
const toast=t=>{const e=$("#toast");(d.open?d:document.body).append(e);e.textContent=t;e.style.display="block";clearTimeout(e.t);e.t=setTimeout(()=>e.style.display="none",3000)};
const sizes=p=>`<select class="size"><option value="">O‘lcham</option>${p.sizes.map(s=>`<option>${s}</option>`).join("")}</select>`;
const show=h=>{d.innerHTML=`<button data-a="close">✕</button>${h}`;if(!d.open)d.showModal()};
function render(){
 const q=$("#q").value.toLowerCase(),b=$("#brand").value,s=+$("#sort").value;
 let l=PRODUCTS.filter(p=>(!cat||(cat==="fav"?fav.includes(p.id):p.cat===cat))&&(!b||p.brand===b)&&(p.name+p.brand).toLowerCase().includes(q));
 if(s)l.sort((x,y)=>(x.price-y.price)*s);
 $("#total").textContent=`${l.length} ta mahsulot`;
 $("#grid").innerHTML=l.map(p=>`<article data-id="${p.id}"><img loading="lazy" src="${src(p.id)}" alt="${p.name}" data-a="view"><strong>${p.name}</strong><small>${p.brand} ${p.desc}</small><b>${money(p.price)}</b>${sizes(p)}<div class="row"><button class="btn" data-a="add">Savatga</button><button data-a="view">Batafsil</button><button data-a="fav">${fav.includes(p.id)?"♥":"♡"}</button></div></article>`).join("");
 $("#count").textContent=cart.reduce((n,i)=>n+i.qty,0);
}
function view(p){show(`<div data-id="${p.id}"><img class="big" src="${src(p.id)}" alt="${p.name}"><div class="row">${p.img.length>1?p.img.map(n=>`<img width="64" src="${src(n)}" data-a="pic" alt="variant">`).join(""):""}</div><h2>${p.name}</h2><p>${p.desc}</p><b>${money(p.price)}</b><div class="row">${sizes(p)}<button data-a="dec">−</button><span class="qty">1</span><button data-a="inc">+</button><button class="btn" data-a="add">Savatga</button></div></div>`)}
function showCart(){show(`<h2>Savatcha</h2>${cart.map((i,n)=>`<div class="row" data-n="${n}"><img width="56" src="${src(i.img)}" alt=""><span>${find(i.id).name}, ${i.size}-o‘lcham<br>${money(find(i.id).price)}</span><button data-a="less">−</button>${i.qty}<button data-a="more">+</button><button data-a="del">🗑</button></div>`).join("")||"<p>Savatcha bo‘sh</p>"}<h3>Jami: ${money(sum())}</h3>${cart.length?'<button class="btn" data-a="checkout">Buyurtma berish</button>':""}`)}
function checkout(){show(`<h2>Buyurtma</h2><p>${cart.map(i=>`${find(i.id).name} (${i.size}) × ${i.qty}`).join("<br>")}<br><b>${money(sum())}</b></p><form id="order"><input name="name" placeholder="Ism va familiya" required minlength="3"><input name="phone" type="tel" placeholder="+998901234567" required pattern="\\+998[0-9]{9}"><input name="address" placeholder="Manzil" required minlength="8"><select name="payment"><option>Naqd</option><option>Karta orqali (yetkazilganda)</option></select><textarea name="note" placeholder="Izoh" maxlength="300"></textarea><input name="website" hidden><button class="btn">Yuborish</button></form>`)}
document.addEventListener("click",e=>{
 const link=e.target.closest("[data-c]");if(link){cat=link.dataset.c;render()}
 if(e.target.closest("nav a"))$("#nav").classList.remove("open");
 const t=e.target.closest("[data-a]");if(!t)return;
 const a=t.dataset.a,box=t.closest("[data-id]"),p=box&&find(+box.dataset.id),n=t.closest("[data-n]")?.dataset.n;
 if(a==="close")d.close();
 if(a==="view")view(p);
 if(a==="pic")box.querySelector(".big").src=t.src;
 if(a==="inc"||a==="dec"){const q=box.querySelector(".qty");q.textContent=Math.min(10,Math.max(1,+q.textContent+(a==="inc"?1:-1)))}
 if(a==="fav"){fav=fav.includes(p.id)?fav.filter(x=>x!==p.id):[...fav,p.id];save("fav",fav);render()}
 if(a==="add"){const size=+box.querySelector(".size").value;if(!size)return toast("O‘lchamni tanlang");
  const big=box.querySelector(".big"),img=big?+big.src.match(/(\d+)\.jpg/)[1]:p.id,qty=+(box.querySelector(".qty")?.textContent||1);
  const old=cart.find(i=>i.id===p.id&&i.size===size&&i.img===img);old?old.qty=Math.min(10,old.qty+qty):cart.push({id:p.id,img,size,qty});save("cart",cart);render();toast("Savatga qo‘shildi")}
 if(["more","less","del"].includes(a)){const i=cart[n];if(a==="del")cart.splice(n,1);else i.qty=Math.min(10,Math.max(1,i.qty+(a==="more"?1:-1)));save("cart",cart);render();showCart()}
 if(a==="checkout")checkout();
});
document.addEventListener("submit",async e=>{e.preventDefault();const btn=e.target.querySelector(".btn");btn.disabled=true;
 try{const r=await fetch("/api/order",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...Object.fromEntries(new FormData(e.target)),items:cart})});
  if(!r.ok)throw 0;cart=[];save("cart",cart);render();show("<h2>✅ Buyurtmangiz qabul qilindi!</h2><p>Tez orada bog‘lanamiz.</p>")}
 catch{toast("Buyurtma yuborilmadi. Birozdan so‘ng urinib ko‘ring.");btn.disabled=false}});
[...new Set(PRODUCTS.map(p=>p.brand).filter(Boolean))].forEach(b=>$("#brand").add(new Option(b,b)));
["#q","#brand","#sort"].forEach(s=>$(s).addEventListener("input",render));
$("#burger").onclick=()=>$("#nav").classList.toggle("open");$("#cartBtn").onclick=showCart;
document.documentElement.classList.toggle("light",load("light",false));
$("#theme").onclick=()=>save("light",document.documentElement.classList.toggle("light"));
render();
