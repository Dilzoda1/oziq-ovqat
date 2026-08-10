# Fresh Cart AI

# 🛒 Oziq-ovqat do‘koni uchun zamonaviy Full-Stack Web Platforma

Sen tajribali **Senior Full-Stack Developer, UI/UX Designer va System Architect** sifatida ishlaysan.

Menga zamonaviy, tezkor, responsive va real foydalanishga tayyor **onlayn oziq-ovqat do‘koni (Online Grocery Store)** yaratib ber.

Sayt oddiy internet-do‘kon ko‘rinishida emas, balki:

* 🛍️ Mijozlar do‘koni

* 👨‍💼 Admin panel

* 🚴 Kuryer boshqaruvi

* 🤖 AI logistika yordamchisi

* 📦 Buyurtmalar boshqaruvi

* 📊 Statistika va analitika

* 🔔 Bildirishnomalar

* 💳 To‘lov tizimi

birlashtirilgan yagona platforma bo‘lsin.

---

# 1. 🏠 BOSH SAHIFA

Bosh sahifa zamonaviy supermarket dizaynida bo‘lsin.

### Header:

* Logo

* Bosh sahifa

* Mahsulotlar

* Kategoriyalar

* Aksiyalar

* Biz haqimizda

* Aloqa

* 🔍 Qidiruv

* ❤️ Sevimlilar

* 🛒 Savatcha

* 👤 Profil

Header responsive bo‘lsin.

Mobil qurilmada hamburger menu ishlasin.

---

# 2. 🛍️ MAHSULOTLAR BO‘LIMI

Mahsulotlar kartochka ko‘rinishida chiqsin.

Har bir mahsulotda:

* Mahsulot rasmi

* Mahsulot nomi

* Narxi

* Eski narx (agar chegirma bo‘lsa)

* Chegirma foizi

* Og‘irligi/hajmi

* ⭐ Reyting

* Mavjud / mavjud emas statusi

* "Savatchaga qo‘shish" tugmasi

* ❤️ Sevimliga qo‘shish

Misollar:

* Non

* Sut

* Tuxum

* Go‘sht

* Sabzavotlar

* Mevalar

* Ichimliklar

* Shirinliklar

* Muzlatilgan mahsulotlar

* Maishiy mahsulotlar

---

# 3. 🔎 KUCHLI QIDIRUV

Qidiruv tizimi qulay bo‘lsin.

Masalan:

"olma"

deb yozilsa:

* Olma

* Qizil olma

* Yashil olma

* Import olma

kabi mahsulotlarni ko‘rsatsin.

Qidiruv:

* nom bo‘yicha

* kategoriya bo‘yicha

* narx bo‘yicha

ishlashi kerak.

---

# 4. 🔥 AKSIYALAR

Alohida "Aksiyalar" bo‘limi bo‘lsin.

Masalan:

🔥 Bugungi chegirmalar

* Sut -20%

* Olma -15%

* Non -10%

Countdown timer qo‘shish mumkin:

"Chegirma tugashiga 04:32:15"

---

# 5. 🛒 SAVATCHA

Savatchada:

* Mahsulot rasmi

* Mahsulot nomi

* Narxi

* Miqdori

* * / - tugmalari

* O‘chirish

* Jami narx

ko‘rsatiladi.

Pastki qism:

**Mahsulotlar jami:** 120 000 so‘m

**Yetkazib berish:** 15 000 so‘m

**Umumiy:** 135 000 so‘m

"Buyurtma berish" tugmasi bo‘lsin.

---

# 6. 📦 CHECKOUT / BUYURTMA BERISH

Buyurtma berishda:

### Mijoz ma'lumotlari:

* Ism

* Telefon raqam

* Manzil

* Mo‘ljal

* Yetkazib berish vaqti

### To‘lov:

* Naqd

* Karta

* Online payment

### Yetkazib berish:

* Oddiy yetkazib berish

* Tezkor yetkazib berish

Buyurtma tasdiqlangandan keyin:

**"Buyurtmangiz qabul qilindi!"**

degan chiroyli confirmation page chiqsin.

---

# 7. 📍 BUYURTMA TRACKING

Mijoz o‘z buyurtmasini kuzata olsin.

Statuslar:

🟡 Buyurtma qabul qilindi

🔵 Tayyorlanmoqda

🟣 Kuryerga berildi

🟠 Yo‘lda

🟢 Yetkazildi

Progress timeline ko‘rinishida bo‘lsin.

---

# 8. 👨‍💼 ADMIN PANEL

Admin uchun alohida dashboard yarat.

Admin login orqali kiradi.

Dashboardda:

### Statistikalar:

* Bugungi sotuvlar

* Bugungi buyurtmalar

* Jami mahsulotlar

* Mavjud mahsulotlar

* Mavjud bo‘lmagan mahsulotlar

* Faol kuryerlar

* Yetkazilgan buyurtmalar

Grafiklar:

📈 Kunlik sotuvlar

📊 Haftalik buyurtmalar

📊 Eng ko‘p sotilgan mahsulotlar

---

# 9. 📦 MAHSULOTLARNI BOSHQARISH

Admin mahsulot qo‘sha olsin.

Forma:

* Mahsulot nomi

* Rasm

* Kategoriya

* Narx

* Eski narx

* Chegirma

* Og‘irlik

* Tavsif

* Mahsulot soni

* Mavjud / mavjud emas

Admin quyidagi tugmalarga ega bo‘lsin:

➕ Add Product

✏️ Edit

🗑 Delete

👁 View

---

# 10. 🟢 MAHSULOT MAVJUDLIGI

Bu loyiha uchun juda muhim funksiya.

Admin mahsulotning:

**Mavjud**

yoki

**Mavjud emas**

holatini belgilay olsin.

Agar mahsulot mavjud bo‘lmasa:

* mijoz "Savatchaga qo‘shish" tugmasini bosa olmasin

* "Hozir mavjud emas" yozuvi chiqsin

* admin panelda qizil status ko‘rinsin

Mahsulot soni kamayib borganda:

🟡 "Kam qoldi"

statusi chiqsin.

Masalan:

**Qoldiq: 3 dona**

---

# 11. 🚨 LOW STOCK ALERT

Agar mahsulot miqdori belgilangan limitdan pastga tushsa:

**⚠️ Mahsulot tugash arafasida**

degan notification chiqsin.

Admin panelda alohida:

### Low Stock Products

bo‘limi bo‘lsin.

---

# 12. 📋 BUYURTMALAR BOSHQARUVI

Admin barcha buyurtmalarni ko‘rsin.

Har bir buyurtmada:

* Order ID

* Mijoz

* Telefon

* Manzil

* Mahsulotlar

* Umumiy summa

* To‘lov turi

* Buyurtma vaqti

* Status

* Kuryer

bo‘lsin.

Admin statusni o‘zgartira olsin:

Pending

Confirmed

Preparing

Ready

Assigned

On the way

Delivered

Cancelled

---

# 13. 🚴 KURYER PANELI

Kuryer uchun alohida panel yarat.

Kuryer:

* yangi buyurtmalarni ko‘radi

* buyurtmani qabul qiladi

* mijoz manzilini ko‘radi

* telefon orqali bog‘lanadi

* buyurtma statusini o‘zgartiradi

Masalan:

📦 Buyurtma #1024

📍 Manzil: Chilonzor

💰 185 000 so‘m

[Qabul qilish]

[Yo‘lga chiqish]

[Yetkazildi]

---

# 14. 🤖 AI DELIVERY ASSISTANT

Loyihaning eng muhim innovatsion funksiyalaridan biri.

Admin panelda **AI Delivery Assistant** bo‘lsin.

AI yangi buyurtmalarni tahlil qiladi.

U quyidagilarni hisobga oladi:

* Buyurtma manzili

* Kuryerlarning joylashuvi

* Kuryer bandligi

* Buyurtma tayyor bo‘lish vaqti

* Yetkazib berish masofasi

* Buyurtmaning ustuvorligi

AI eng mos kuryerni tavsiya qiladi.

Masalan:

> 🤖 AI Recommendation

> Order #1024 uchun eng mos kuryer:

> Azizbek

> Masofa: 2.4 km

> Hozirgi yuklama: 1 ta buyurtma

> Taxminiy yetkazish: 18 daqiqa

Admin:

**"Assign to courier"**

tugmasini bosishi mumkin.

---

# 15. 🧠 AI BUYURTMA TAQSIMLASH

AI bir nechta buyurtmani ham optimallashtira olsin.

Masalan:

5 ta buyurtma mavjud.

3 ta kuryer mavjud.

AI:

* buyurtmalarni hududlarga ajratadi

* eng yaqin kuryerni tanlaydi

* marshrutni optimallashtiradi

* kuryer yuklamasini tenglashtiradi

Admin AI tavsiyasini ko‘rib, tasdiqlaydi.

**Muhim:** AI real hayotdagi buyurtmani avtomatik yuborishdan oldin admin tasdig‘ini talab qiladigan qilib loyihalansin.

---

# 16. 🗺️ DELIVERY MAP

Admin panelda xarita bo‘lsin.

Xaritada:

🔵 Kuryerlar

🔴 Yetkazilishi kerak bo‘lgan buyurtmalar

🟢 Yetkazilgan buyurtmalar

ko‘rsatilishi mumkin.

Kuryerning holati:

🟢 Online

🟡 Busy

⚫ Offline

bo‘lsin.

---

# 17. 👥 FOYDALANUVCHI TIZIMI

Role-based authentication yarat:

### Customer

* mahsulot ko‘rish

* savatcha

* buyurtma

* tracking

* profil

### Admin

* mahsulotlar

* buyurtmalar

* kuryerlar

* statistika

* AI assistant

### Courier

* buyurtmalar

* delivery

* status

* xarita

---

# 18. ❤️ SEVIMLILAR

Mijoz mahsulotlarni sevimlilarga qo‘sha olsin.

Profil ichida:

❤️ My Favorites

bo‘limi bo‘lsin.

---

# 19. 🔔 NOTIFICATION SYSTEM

Notification tizimi bo‘lsin.

Mijozga:

🔔 Buyurtma qabul qilindi

🔔 Buyurtma tayyorlanmoqda

🔔 Kuryer yo‘lga chiqdi

🔔 Buyurtma yetkazildi

kabi notificationlar yuborilsin.

Admin uchun:

⚠️ Mahsulot tugayapti

📦 Yangi buyurtma

🚴 Kuryer kerak

💰 Bugungi savdo natijasi

notificationlari bo‘lsin.

---

# 20. 📊 ANALYTICS

Admin uchun professional analytics dashboard yarat.

Ko‘rsatkichlar:

* Revenue

* Orders

* Average Order Value

* Best Selling Products

* Most Popular Categories

* Cancelled Orders

* Delivered Orders

Grafiklar interactive bo‘lsin.

---

# 21. 🎁 BONUS / PROMO SYSTEM

Promo code tizimi qo‘shilsin.

Masalan:

WELCOME10

10% chegirma.

Admin promo code yaratishi mumkin:

* Kod

* Chegirma %

* Minimal buyurtma

* Amal qilish muddati

* Maksimal foydalanish soni

---

# 22. 📱 RESPONSIVE DESIGN

Sayt:

* Desktop

* Laptop

* Tablet

* Mobile

uchun mukammal ishlashi kerak.

Mobile-first yondashuvdan foydalan.

Mobil versiyada:

Bottom navigation:

🏠 Home

🔎 Search

❤️ Favorites

🛒 Cart

👤 Profile

bo‘lishi mumkin.

---

# 23. 🎨 UI/UX DIZAYN

Dizayn zamonaviy supermarket va fintech ilovalari aralashmasiga o‘xshasin.

Asosiy ranglar:

* 🟢 Green — freshness

* ⚪ White — cleanliness

* 🟡 Yellow — offers

* ⚫ Dark — text

Minimal, toza va professional interfeys.

Kartochkalar:

* rounded corners

* subtle shadow

* clean typography

Animatsiyalar juda ko‘p bo‘lmasin.

Faqat kerakli joylarda:

* hover

* page transition

* cart animation

* loading skeleton

* notification animation

* modal animation

ishlatilsin.

---

# 24. ⚡ PERFORMANCE

Sayt juda tez ishlashi kerak.

Quyidagilarga e'tibor ber:

* Lazy loading

* Image optimization

* Skeleton loading

* Pagination

* Debounced search

* Efficient API calls

* Caching

---

# 25. 🔐 SECURITY

Authentication xavfsiz bo‘lsin.

Role-based access control ishlat.

Oddiy user admin panelga kira olmasin.

Kuryer admin funksiyalaridan foydalana olmasin.

Admin barcha tizimni boshqara olsin.

API endpointlar himoyalangan bo‘lsin.

---

# 26. 🗄️ DATABASE

Quyidagi asosiy jadvallar/model strukturasini yarat:

Users

Products

Categories

Orders

OrderItems

Couriers

Deliveries

Payments

Favorites

PromoCodes

Notifications

Reviews

AIRecommendations

Database strukturasi kengaytirishga qulay bo‘lsin.

---

# 27. ⭐ REVIEW SYSTEM

Mijoz buyurtmani olgandan keyin:

⭐ 1–5 rating

berishi mumkin.

Mahsulotga:

* rating

* comment

qoldira olsin.

Admin reviewlarni boshqara olsin.

---

# 28. 📱 ADMIN DASHBOARD SIDEBAR

Admin panel:

Dashboard

Products

Categories

Orders

Couriers

Deliveries

AI Assistant

Customers

Promo Codes

Reviews

Notifications

Analytics

Settings

ko‘rinishida bo‘lsin.

---

# 29. ⚙️ SETTINGS

Admin:

* Do‘kon nomi

* Logo

* Telefon

* Ish vaqti

* Yetkazib berish narxi

* Minimal buyurtma

* Free delivery threshold

* Low stock threshold

ni o‘zgartira olsin.

---

# 30. 🌐 TILLAR

Saytni kamida 3 tilda ishlashga tayyorla:

🇺🇿 Uzbek

🇷🇺 Russian

🇬🇧 English

Til almashtirish tugmasi bo‘lsin.

---

# 31. 🤖 AI CHAT ASSISTANT

Mijozlar uchun ham AI assistant qo‘sh.

AI quyidagilarga yordam bersin:

* "Menga nonushta uchun mahsulotlar kerak"

* "100 ming so‘mlik mahsulot tanlab ber"

* "Sut mahsulotlarini ko‘rsat"

* "Bugungi chegirmalarni ko‘rsat"

* "Mening buyurtmam qayerda?"

AI mavjud mahsulotlar bazasidan foydalanib tavsiya bersin.

---

# 32. 🧾 INVOICE

Buyurtma yakunlangandan keyin mijoz:

**Download Invoice**

tugmasi orqali buyurtma chekini olishi mumkin.

Invoice ichida:

* Order ID

* Sana

* Mahsulotlar

* Miqdor

* Narx

* Delivery

* Total

bo‘lsin.

---

# 33. 🛡️ ERROR HANDLING

Har qanday xatolik uchun foydalanuvchiga tushunarli notification ko‘rsat.

Masalan:

❌ "Internet connection error"

emas, balki:

> "Ma'lumotlarni yuklashda muammo yuz berdi. Internetingizni tekshirib, qayta urinib ko‘ring."

Loading, empty state va error state lar ham professional bo‘lsin.

---

# 34. 📦 EMPTY STATES

Masalan savatcha bo‘sh bo‘lsa:

🛒

**Savatchangiz hozircha bo‘sh**

"Mahsulotlarni ko‘rish"

tugmasi chiqsin.

Xuddi shunday:

* Favorites empty

* Orders empty

* Notifications empty

* Search no results

holatlarini ham dizayn qil.

---

# 35. 🧪 TEST DATA

Development uchun demo ma'lumotlar qo‘sh:

Kamida:

* 30 ta mahsulot

* 8 ta kategoriya

* 10 ta buyurtma

* 5 ta kuryer

* 10 ta customer

bo‘lsin.

---

# 36. 📁 LOYIHA ARXITEKTURASI

Kod professional va modulli bo‘lsin.

Componentlarni qayta ishlatish imkoniyati bo‘lsin.

Frontend, backend va database qatlamlari bir-biridan aniq ajratilsin.

Environment variables orqali:

* Database URL

* API keys

* AI API key

* Payment API keys

saqlansin.

Hech qanday secret yoki API key kod ichiga hardcode qilinmasin.

---

# 37. 🚀 DEPLOYMENT

Loyiha productionga chiqarishga tayyor bo‘lsin.

Deployment uchun kerakli:

* environment variables

* database configuration

* build configuration

* API configuration

tayyorlab ber.

README.md ichida:

1. Installation

2. Development

3. Environment variables

4. Database setup

5. AI setup

6. Production deployment

bo‘yicha aniq ko‘rsatmalar yoz.

---

# 38. 🧠 MUHIM UX QOIDASI

Sayt foydalanuvchini chalg‘itmasin.

Har bir asosiy action maksimal 1–2 click ichida bajarilsin.

Masalan:

Mahsulot → Savatchaga qo‘shish → Buyurtma

Admin:

Buyurtma → AI tavsiyasi → Kuryer tanlash → Tasdiqlash

Kuryer:

Buyurtma → Qabul qilish → Yo‘lga chiqish → Yetkazildi

---

# 39. 🎯 FINAL MAQSAD

Natijada quyidagi tizimga ega bo‘lishimiz kerak:

CUSTOMER

↓

PRODUCTS

↓

CART

↓

CHECKOUT

↓

ORDER

↓

ADMIN

↓

AI DELIVERY ASSISTANT

↓

COURIER

↓

DELIVERY

↓

CUSTOMER

Platforma real oziq-ovqat do‘koni uchun foydalanishga qulay, professional, kengaytirishga tayyor va zamonaviy ko‘rinishda bo‘lsin.

Kod sifati production-level bo‘lsin.

UI chiroyli bo‘lishi bilan birga **tezkor, tushunarli va foydalanishga qulay** bo‘lishiga alohida e'tibor ber.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a71e4563-fb2a-4955-85ee-9e8249b65fb3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
