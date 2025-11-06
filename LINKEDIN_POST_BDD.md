# LinkedIn Post - BDD Testing Ödevi

---

🎯 **QA Testing - BDD (Behaviour Driven Development) ile Test Otomasyonu**

Bu hafta QA Testing dersinde BDD yaklaşımıyla test otomasyonu geliştirdim. Playwright ve Cucumber kullanarak Scale Platform için end-to-end test senaryoları oluşturdum.

## 🧪 Proje Detayları:

**Test Framework:**
- Playwright 1.56.1 (Browser Automation)
- Cucumber 12.2.0 (BDD Framework)
- TypeScript (Type-safe Implementation)
- Gherkin Syntax (Human-readable Scenarios)

**Test Sonuçları:**
✅ 5 Senaryo - %100 Başarı
✅ 19 Test Adımı
✅ 25 saniye execution time
✅ Otomatik video kayıt (tüm testler)

## 📝 BDD Yaklaşımı:

Gherkin syntax ile teknik olmayan kişilerin bile anlayabileceği test senaryoları yazdım:

```gherkin
Scenario: Navigate to Users page
  Given I am on the homepage
  When I click on the "Users" navigation link
  Then I should be on the "/users" page
  And I should see the users list
```

## 💡 Öğrendiklerim:

**1. BDD'nin Gücü:**
- Business requirements → Test senaryolarına direkt dönüşüm
- Stakeholder'ların anlaması kolay
- Living documentation oluşturur

**2. Playwright vs Cypress:**
- Playwright: Modern, cross-browser, Microsoft-backed
- Windows 11 uyumluluğu mükemmel
- Built-in video recording
- Faster execution

**3. Test Automation Best Practices:**
- Page Object Model pattern
- Reusable step definitions
- Context management (browser lifecycle)
- Assertion strategies

## 📊 Deliverables:

📄 TECHNICAL_TEST_REPORT.md (65+ sayfa detaylı analiz)
📄 TEST_REPORT.md (Test sonuçları özeti)
📄 BDD_TESTING.md (Metodoloji rehberi)
🎬 Complete Test Video (Tüm senaryolar tek videoda)
🔗 GitHub: https://github.com/Srhot/scale-platform

## 🎬 Test Videosu:

Tüm test senaryolarının çalıştığını gösteren video: https://youtu.be/LDVcVE8T42U

## 🔧 Tech Stack:

- **Frontend:** Next.js 15, React, TailwindCSS
- **Backend:** Ruby on Rails 8.1, PostgreSQL
- **Testing:** Playwright, Cucumber, TypeScript
- **CI/CD Ready:** Automated test scripts

## 🙏 Teşekkürler:

Hocalarıma BDD metodolojisi ve modern test yaklaşımları konusunda verdikleri bilgiler için teşekkür ederim. Bu proje, test automation ve quality assurance konusunda önemli bir deneyim kazandırdı.

---

**Test Engineer:** Serhat SEZGÜL
**Tarih:** 6 Kasım 2025
**Framework:** Playwright + Cucumber (BDD)

#BDD #BehaviourDrivenDevelopment #QATesting #Playwright #Cucumber #TestAutomation #Gherkin #TypeScript #SoftwareQuality #EndToEndTesting #Rails #NextJS

---

**Not:** Test development sürecinde AI araçları (Claude) co-pilot olarak kullanıldı. Tüm test senaryoları ve implementasyonlar human-reviewed ve validated.
