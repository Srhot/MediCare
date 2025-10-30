# Scale Development Platform - Frontend

Modern, ultra-stylish Next.js 15 frontend uygulaması.

## 🚀 Özellikler

- ✨ **Next.js 15** - App Router ile
- 🎨 **Tailwind CSS** - Glassmorphism & Neo-brutalism tasarım
- 💜 **Material Icons** - Google Material Symbols
- 📡 **Axios** - Rails API entegrasyonu
- 🎭 **Framer Motion** - Animasyonlar (hazır)
- 🌙 **Dark Mode** - Varsayılan olarak aktif

## 📦 Kurulum

```bash
npm install
```

## 🏃‍♂️ Çalıştırma

```bash
npm run dev
```

Tarayıcıda http://localhost:3001 adresini açın.

## 🎨 Sayfalar

1. **Dashboard** (/) - Mission Control
2. **Users** (/users) - Team Nexus
3. **Scales** (/scales) - Research Arsenal
4. **Scale Detail** (/scales/[id]) - Scale Lab
5. **Surveys** (/surveys) - Campaign Center
6. **Statistics** (/statistics) - Analytics Hub
7. **Response Form** (/response) - Participant Portal

## 🔗 Rails API Bağlantısı

Frontend, Rails API'ye `http://localhost:3000/api/v1` üzerinden bağlanır.

`.env.local` dosyasında değiştirebilirsiniz:
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1
```

## 📝 API Servisleri

Tüm API fonksiyonları `lib/api.ts` dosyasında tanımlı:

```typescript
import { getUsers, getScales, createSurvey } from '@/lib/api';

// Kullanıcıları getir
const users = await getUsers();

// Yeni scale oluştur
const scale = await createScale({
  title: "Beck Depression Inventory",
  description: "...",
  category: "psychological",
  user_id: 1
});
```

## 🎯 Teknolojiler

- Next.js 15.0.3
- React 18.3.1
- TypeScript 5
- Tailwind CSS 3.4.1
- Axios 1.6.2
- Framer Motion 10.16.16

## 📂 Klasör Yapısı

```
frontend/
├── app/
│   ├── page.tsx          # Dashboard
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── lib/
│   └── api.ts            # API service layer
├── components/           # Reusable components
├── public/               # Static files
└── .env.local            # Environment variables
```

## 🔧 Build

```bash
npm run build
npm start
```
