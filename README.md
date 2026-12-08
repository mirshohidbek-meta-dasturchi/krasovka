# SNEAKERS ZONE
**Avval:** `products.js` dagi narx, nom, toifalarni va `index.html` dagi aloqa ma'lumotini tekshiring (narxlar namuna).

## Kompyuterda
`npx vercel dev` (Node.js 18+). Buyurtma sinovi uchun `.env.local` ga BOT_TOKEN va CHAT_ID yozing. index.html ni shunchaki ochsangiz, katalog ishlaydi, buyurtma yuborilmaydi.

## Telegram bot
1. @BotFather → /newbot → tokenni nusxalang.
2. Botga /start yozing (guruh bo‘lsa, botni qo‘shib, /start@bot_nomi yuboring).
3. `https://api.telegram.org/bot<TOKEN>/getUpdates` ni oching, `chat.id` ni oling (guruhda manfiy son). Tokenli havolani hech kimga bermang.

## GitHub va Vercel
1. GitHub'da yangi repository oching, shu papka ichidagi fayllarni yuklang (.env* maxfiy fayllarsiz).
2. vercel.com → Add New → Project → repositoryni import qiling.
3. Project → Settings → Environment Variables: Name `BOT_TOKEN`, Value — token; Name `CHAT_ID`, Value — chat ID.
4. Deployments → Redeploy.
5. Saytda sinov buyurtmasi bering: xabar botga kelishi kerak.
