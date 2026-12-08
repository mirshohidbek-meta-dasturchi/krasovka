const PRODUCTS=require("../products.js");
const hits=new Map(); // oddiy spam himoyasi (har bir server nusxasida)
module.exports=async(req,res)=>{
 const fail=(c,m)=>res.status(c).json({ok:false,error:m});
 if(req.method!=="POST")return fail(405,"method");
 const {BOT_TOKEN,CHAT_ID}=process.env;if(!BOT_TOKEN||!CHAT_ID)return fail(500,"config");
 const ip=String(req.headers["x-forwarded-for"]||"").split(",")[0],now=Date.now(),recent=(hits.get(ip)||[]).filter(t=>now-t<600000);
 if(recent.length>=5)return fail(429,"limit");hits.set(ip,[...recent,now]);
 const b=req.body||{},s=(v,max)=>String(v??"").trim().slice(0,max);
 const name=s(b.name,80),phone=s(b.phone,20),address=s(b.address,200),note=s(b.note,300),payment=s(b.payment,40);
 if(b.website||name.length<3||!/^\+998\d{9}$/.test(phone)||address.length<8||!["Naqd","Karta orqali (yetkazilganda)"].includes(payment)||!Array.isArray(b.items)||!b.items.length||b.items.length>20)return fail(400,"invalid");
 let total=0;const lines=[];
 for(const i of b.items){const p=PRODUCTS.find(p=>p.id===i?.id);
  if(!p||!p.sizes.includes(i.size)||!p.img.includes(i.img)||!Number.isInteger(i.qty)||i.qty<1||i.qty>10)return fail(400,"item");
  total+=p.price*i.qty;lines.push(`👟 Mahsulot: ${p.name} (rasm №${i.img})\n📏 O‘lcham: ${i.size}\n🔢 Miqdor: ${i.qty} dona\n💰 Narx: ${p.price} so‘m`)}
 const text=`🛍 YANGI BUYURTMA — SNEAKERS ZONE\n\n👤 Mijoz: ${name}\n📞 Telefon: ${phone}\n📍 Manzil: ${address}\n\n${lines.join("\n\n")}\n\n💵 Umumiy summa: ${total} so‘m\n💳 To‘lov turi: ${payment}\n📝 Izoh: ${note||"—"}\n\nBuyurtma vaqti: ${new Date().toLocaleString("ru-RU",{timeZone:"Asia/Tashkent"})}`;
 try{const r=await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:CHAT_ID,text:text.slice(0,4096)})});
  return r.ok?res.status(200).json({ok:true}):fail(502,"telegram")}catch{return fail(502,"telegram")}
};
