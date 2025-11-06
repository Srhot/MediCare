# 🧪 BDD Testing - Scale Platform

## 🎯 Behaviour Driven Development (BDD) Nedir?

BDD, yazılım geliştirme sürecinde iş gereksinimleri ile teknik implementasyon arasında köprü kuran bir yaklaşımdır. Test senaryoları, teknik olmayan kişilerin de anlayabileceği doğal dil (Gherkin) ile yazılır.

## 🛠️ Test Stack

```
┌─────────────────────────────────────┐
│     Gherkin Scenarios (.feature)    │
│  Human-readable test scenarios      │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│     Cucumber (BDD Framework)        │
│  Parses and executes scenarios      │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│   Step Definitions (TypeScript)     │
│  Implementation of test steps       │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Playwright (Automation)        │
│  Browser control and assertions     │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      Scale Platform (Frontend)      │
│     The application under test      │
└─────────────────────────────────────┘
```

## 📁 Dosya Yapısı

```
frontend/
│
├── cucumber.js                    # Cucumber ana konfigürasyonu
│   ├── Test sonuç formatları
│   ├── Step definitions yolu
│   └── Report ayarları
│
├── features/                      # BDD Test dosyaları
│   │
│   ├── homepage.feature          # Gherkin test senaryoları
│   │   └── 5 farklı senaryo (Given/When/Then)
│   │
│   └── step_definitions/         # Test implementasyonları
│       └── homepage.steps.ts     # TypeScript step definitions
│           ├── Before/After hooks
│           ├── Browser setup
│           ├── Video recording
│           └── Test assertions
│
└── test-results/                 # Test çıktıları
    ├── videos/                   # Otomatik video kayıtları
    │   └── [scenario-hash].webm
    ├── cucumber-report.html      # HTML rapor
    └── cucumber-report.json      # JSON rapor (CI/CD için)
```

## 🎬 Video Kayıt Sistemi

### Nasıl Çalışır?

1. **Her test senaryosu başlamadan önce:**
   - Browser context oluşturulur
   - Video kaydı başlatılır (`recordVideo` ayarı ile)
   - Çözünürlük: 1280x720

2. **Test çalışırken:**
   - Tüm browser etkileşimleri kaydedilir
   - Sayfa geçişleri, tıklamalar, form doldurmalar

3. **Test tamamlandığında:**
   - Video otomatik olarak `test-results/videos/` klasörüne kaydedilir
   - Dosya adı: unique hash ile oluşturulur
   - Format: WebM (hafif ve kaliteli)

### Video Ayarları

```typescript
context = await browser.newContext({
  recordVideo: {
    dir: './test-results/videos',
    size: { width: 1280, height: 720 }
  },
  viewport: { width: 1280, height: 720 }
});
```

## 📝 Test Senaryoları (Gherkin)

### Örnek: Homepage Testi

```gherkin
Feature: Scale Platform Homepage Navigation
  As a user of the Scale Platform
  I want to navigate the homepage and access different sections
  So that I can use the platform effectively

  Background:
    Given I am on the homepage

  Scenario: Homepage loads successfully
    Then I should see the main navigation
    And the page title should contain "Scale Development Platform"
```

### Gherkin Anahtar Kelimeler:

- **Feature:** Test edilecek özelliğin genel açıklaması
- **Scenario:** Spesifik bir test durumu
- **Background:** Her senaryodan önce çalışan ortak adımlar
- **Given:** Başlangıç durumu (Precondition)
- **When:** Kullanıcı aksiyonu
- **Then:** Beklenen sonuç
- **And:** Ek adım (Given/When/Then'e eklenebilir)

## 🔧 Step Definitions

Her Gherkin adımı, TypeScript fonksiyonu ile implement edilir:

```typescript
Given('I am on the homepage', async function () {
  await page.goto('http://localhost:3000');
  await page.waitForLoadState('networkidle');
});

When('I click on the {string} navigation link', async function (linkText: string) {
  await page.getByRole('link', { name: linkText }).click();
  await page.waitForLoadState('networkidle');
});

Then('I should be on the {string} page', async function (expectedPath: string) {
  await page.waitForURL(\`**\${expectedPath}\`);
  const currentUrl = page.url();
  expect(currentUrl).toContain(expectedPath);
});
```

## 🚀 Testleri Çalıştırma

### 1. Kurulum
```bash
cd frontend
npm install
```

### 2. Frontend'i Başlat (Ayrı terminal)
```bash
cd frontend
npm run dev
```
> Frontend http://localhost:3000 üzerinde çalışacak

### 3. Testleri Çalıştır
```bash
cd frontend
npm test
```

### 4. Debug Mode
```bash
npm run test:debug
```
> İlk hatada duracak, daha hızlı debug için

## 📊 Test Sonuçları

### Console Output
```
.............................

5 scenarios (5 passed)
19 steps (19 passed)
0m25.116s (executing steps: 0m25.073s)
```

### HTML Rapor
`test-results/cucumber-report.html` dosyası otomatik oluşturulur.
Tarayıcıda açarak detaylı sonuçları görebilirsiniz.

### JSON Rapor
`test-results/cucumber-report.json` dosyası CI/CD pipeline'lar için kullanılabilir.

## 🎥 Video Kayıtlarını Görüntüleme

Video dosyaları `test-results/videos/` klasöründe bulunur:

```bash
# Video klasörünü aç
explorer frontend\test-results\videos

# veya
cd frontend/test-results/videos
ls
```

Her `.webm` dosyası bir test senaryosunu gösterir. VLC veya Chrome ile açabilirsiniz.

## 🔍 Browser Modes

### Headed Mode (Varsayılan - Görünür)
```typescript
browser = await chromium.launch({
  headless: false,  // Browser'ı göster
  slowMo: 500       // Yavaş oynat (ms)
});
```

Testleri izlemek için ideal! Debugging sırasında kullanın.

### Headless Mode (CI/CD için)
```typescript
browser = await chromium.launch({
  headless: true   // Browser görünmez
});
```

Sunucularda ve CI/CD pipeline'larda kullanılır.

## 📈 Test Coverage

### Kapsanan Senaryolar:
- ✅ Homepage yükleme
- ✅ Users sayfası navigasyon
- ✅ Scales sayfası navigasyon
- ✅ Surveys sayfası navigasyon
- ✅ Statistics sayfası navigasyon

### Gelecek Testler:
- 🔜 Form validasyonları
- 🔜 CRUD operasyonları
- 🔜 API entegrasyonları
- 🔜 Responsive design testleri
- 🔜 Performance testleri

## 🎓 Öğrenmeler

### BDD Avantajları:
1. **Anlaşılabilirlik:** Teknik olmayan kişiler de senaryoları okuyabilir
2. **Dökümantasyon:** Test senaryoları aynı zamanda canlı dökümantasyon
3. **İşbirliği:** Developer, Tester, Product Owner birlikte senaryo yazabilir
4. **Otomatik Test:** Her commit'te otomatik çalışabilir

### Playwright vs Cypress:
- **Playwright:** Daha modern, hızlı, multi-browser desteği
- **Cross-browser:** Chromium, Firefox, WebKit
- **Video Recording:** Built-in, kolay kullanım
- **Windows Uyumluluğu:** Mükemmel

## 🐛 Troubleshooting

### Frontend çalışmıyor?
```bash
# Port 3000 kullanımda mı kontrol et
netstat -ano | findstr :3000

# Process'i kill et
taskkill /F /PID [PID]
```

### Testler fail oluyor?
1. Frontend'in çalıştığından emin ol (http://localhost:3000)
2. `npm install` yeniden çalıştır
3. `test-results` klasörünü sil ve tekrar dene

### Video kaydedilmiyor?
- Video klasörü otomatik oluşturulur
- Browser context'e recordVideo ayarı eklendiğinden emin ol
- Disk alanını kontrol et

## 📚 Referanslar

- [Playwright Documentation](https://playwright.dev/)
- [Cucumber Documentation](https://cucumber.io/docs/cucumber/)
- [Gherkin Syntax](https://cucumber.io/docs/gherkin/)
- [BDD Best Practices](https://cucumber.io/docs/bdd/)

---

**Hazırlayan:** Serhat SEZGÜL
**Tarih:** 6 Kasım 2025
**Test Framework:** Playwright + Cucumber
