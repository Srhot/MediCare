# Hastane Randevu Yönetim Sistemi - Proje Raporu

## 1. Mimari ve Teknoloji Seçimi

### a) Rails 8+ API-only Backend Başlangıcı ve Vibe Coding
Bu projeyi başlatırken **Rails 8 API-only** modunu tercih ederim çünkü gereksiz view katmanı yükünden kurtulup hafif ve hızlı bir servis mimarisi sunar.

**Vibe Coding ile Endpoint Oluşturma:**
"Vibe Coding", akışta kalarak, hızlı ve sezgisel kod yazma yaklaşımıdır. Rails'in scaffold ve generator yeteneklerini AI asistanlarıyla birleştirerek şu adımları izlerim:

1.  **Model Üretimi:**
    ```bash
    rails g model Appointment doctor:references patient:references start_time:datetime end_time:datetime status:string reason:text
    ```
2.  **Controller ve Route:**
    ```bash
    rails g controller api/v1/Appointments index create
    ```
3.  **Hızlı Kodlama (Flow):**
    Controller içinde `create` metodunu yazarken, önce "happy path"i (başarılı senaryo) yazarım, ardından edge case'leri (doktor müsait değilse) eklerim.

### b) Microservice vs Monolithic API (MCP Bağlamında)
Bu proje için **Modular Monolith** mimarisini tercih ederim.

**Gerekçe (MCP Bağlamı):**
Model Context Protocol (MCP), AI modellerinin bağlamı anlamasını ve yönetmesini sağlar.
-   **Monolith:** Tüm kod tabanı tek bir yerdedir. AI (ve geliştirici) için "context window" yönetimi çok daha kolaydır. Bir randevu oluşturulurken doktorun ve hastanın durumunu kontrol etmek için ağ çağrılarına gerek kalmaz, tek bir veritabanı transaction'ı yeterlidir.
-   **Microservice:** Başlangıç aşamasındaki bir proje için aşırı karmaşıklık (over-engineering) yaratır. Distributed tracing, network latency ve veri tutarlılığı sorunlarıyla uğraşmak yerine iş mantığına odaklanmak gerekir.

### c) Frontend Seçimi: Traditional React (Next.js)
**Traditional React Development (Next.js)** seçerim.

**Neden? (Lovable Dersleri):**
Lovable gibi no-code/low-code araçlar hızlı prototipleme için harikadır ancak proje büyüdükçe ve özelleştirme gereksinimleri arttıkça "duvara toslama" (hitting the wall) riski taşırlar.
-   **Esneklik:** Hastane randevu mantığı karmaşık validasyonlar gerektirebilir. Kod üzerinde tam kontrol sahibi olmak kritiktir.
-   **Performans:** Next.js'in Server Side Rendering (SSR) yetenekleri, SEO ve ilk yükleme hızı için no-code çözümlerden üstündür.
-   **Sürdürülebilirlik:** Kod tabanı standart React olduğu için geliştirici bulmak ve ekibi büyütmek daha kolaydır.

## 2. Test Stratejisi ve Otomasyon

### a) TDD ve BDD Birlikteliği
**BDD (Behaviour Driven Development):** İş birimleriyle (doktorlar, yöneticiler) ortak bir dil (Gherkin) oluşturmak için kullanılır. "Ne" yapılacağını tanımlar.
**TDD (Test Driven Development):** Bu tanımları koda dökerken "Nasıl" yapılacağını güvenli bir şekilde inşa etmek için kullanılır.

**Örnek Cucumber Senaryosu:**

```gherkin
Feature: Hasta Randevu Alma
  As a hasta
  I want to uygun bir saat için randevu oluşturmak
  So that doktora muayene olabilirim

  Scenario: Müsait bir doktordan başarılı randevu alma
    Given "Dr. House" isimli doktor "10:00" saatinde müsait
    And sisteme "John Doe" olarak giriş yaptım
    When "Dr. House" için "10:00" saatine randevu talep edersem
    Then randevum başarıyla oluşturulmalı
    And "Dr. House"un takviminde "10:00" saati dolu olarak işaretlenmeli
```

### b) Postman Collections Organizasyonu
API testlerini kaynak bazlı klasörlere ayırırım: `Auth`, `Doctors`, `Appointments`.

**Codex ile Script Üretimi:**
Codex (veya GitHub Copilot/Gemini), rutin test kodlarını yazmakta çok iyidir.
-   **Pre-request:** "Generate a random future date for appointment" promptu ile dinamik veri üreten scriptler yazdırırım.
-   **Post-response:** "Check if response body has id and status is created" promptu ile assertion'ları otomatik ürettiririm.

### c) Cypress ve Otomatik Demo Video
Cypress, testleri çalıştırırken varsayılan olarak video kaydı yapabilir.
**LinkedIn Optimizasyonu:**
1.  **Senaryo:** Testi sadece "teknik kontrol" değil, bir "kullanıcı hikayesi" gibi akıcı yazarım.
2.  **Hız:** `cy.wait()` yerine akıllı beklemeler kullanarak videonun akıcı olmasını sağlarım.
3.  **Görsel:** Test verilerini (isimler, tarihler) gerçekçi seçerim ("Test User 1" yerine "Ahmet Yılmaz").

### d) Stagehand/Browserbase ile İleri Seviye Otomasyon
Bu araçlar, "AI Agent" tabanlı test otomasyonu sağlar. Klasik selektörler (`#submit-btn`) yerine doğal dil komutları (`click the blue button`) kullanabilirler. Bu sayede UI değişse bile testler kırılmaz (Self-healing tests).

## 3. AI Entegrasyonu ve Modern Pratikler

### a) Context7 ve llms.txt
**`llms.txt`:** Projenin kök dizinine yerleştirilen, AI botlarının (Cursor, Copilot vb.) projeyi "nasıl okuması gerektiğini" anlatan bir dosyadır. Proje mimarisini, kod standartlarını ve kütüphaneleri özetler.
**Knowledge Base:** Bu dosyalar sayesinde AI asistanı, "Bu projede auth nasıl çalışıyor?" diye sormadan bağlamı bilir ve ona göre kod üretir.

### b) GitHub Spec-Kit veya POML
Proje gereksinimlerini (specifications) kodun yanında, versiyonlanabilir bir formatta tutmak için kullanılır.
-   **Yönetim:** Jira'da kaybolan ticketlar yerine, repo içinde yaşayan canlı dokümanlar (`specs/`) oluştururum. Kod değiştikçe spec de güncellenir.

### c) Prompt Engineering vs Context Engineering
-   **Prompt Engineering:** Tek bir soru için en iyi cevabı almaya çalışmaktır.
    *   *Örnek:* "Bana Rails'de bir User modeli yaz, devise kullansın."
-   **Context Engineering:** AI'ın cevap vermeden önce sahip olduğu "hafızayı" ve "bilgi havuzunu" düzenlemektir.
    *   *Örnek:* Projenin tüm veritabanı şemasını ve iş kurallarını içeren bir `context.md` dosyasını AI'a beslemek.
    *   *Tercih:* Bu projede **Context Engineering** tercih ederim. Çünkü karmaşık iş kuralları (doktor çakışması vb.) tek bir prompta sığmaz, geniş bağlam gerekir.

## 4. Dokümantasyon, Sunum ve Profesyonel İletişim

### a) YUML.me ile UML
YUML.me, text-to-diagram aracıdır. Markdown içinde hızlıca diyagram çizmemizi sağlar.

**Kullanılacak Diyagramlar:**
1.  **Class Diagram:** Veri modelleri arasındaki ilişkiyi göstermek için.
    `[Doctor]1-*[Appointment], [Patient]1-*[Appointment]`
2.  **Sequence Diagram:** Randevu alma akışını göstermek için.
    `[Patient]->[API]->[Database]`

### b) Elevator Pitch ve LinkedIn Postu
**Elevator Pitch:**
"Hastanelerdeki randevu karmaşasını biliyorsunuz, değil mi? Biz geliştirdiğimiz AI destekli randevu sistemiyle, hastaların saniyeler içinde randevu almasını sağlarken, doktorların takvim optimizasyonunu otomatikleştiriyoruz. Bekleme sürelerini %40 azaltan, modern ve ölçeklenebilir bir çözüm."

**LinkedIn Postu:**
🚀 **Sağlık Sektöründe Dijital Dönüşüm!**

Hastanemiz için geliştirdiğimiz yeni nesil Randevu Yönetim Sistemi yayında!
✅ Rails 8 & Next.js gücü
✅ Yapay zeka destekli takvim optimizasyonu
✅ %100 Test coverage

Teknolojinin sağlıkla buluştuğu noktadayız. Detaylar GitHub repomuzda! 👇
#HealthTech #Rails8 #NextJS #DigitalTransformation

### c) ElevenLabs ile Viral İçerik
Cypress ile kaydettiğim demo videosunu alırım. ElevenLabs'te profesyonel ve güven veren bir ses tonu (örn: "Adam" veya "Rachel") seçerim. Videodaki adımları anlatan kısa bir metin yazarım ("Şimdi hasta uygun saati seçiyor...") ve dublajı videoya eklerim. Bu, sessiz bir ekran kaydından çok daha etkileyici ve viral potansiyeli yüksek bir içerik oluşturur.

### d) README.md ve Semantic Versioning
**README Yapısı:**
1.  **Başlık ve Pitch:** Proje ne yapar?
2.  **Tech Stack:** Rozetlerle (Badges).
3.  **Quick Start:** `docker-compose up`
4.  **Architecture:** YUML diyagramları.
5.  **Contributing:** Kurallar.

**Semantic Versioning:**
`MAJOR.MINOR.PATCH` (örn: 1.0.0)
-   **MAJOR:** API yapısını değiştiren, geriye dönük uyumsuz değişiklikler.
-   **MINOR:** Yeni özellikler (örn: Raporlama modülü eklenmesi).
-   **PATCH:** Hata düzeltmeleri (örn: Saat dilimi fix).
