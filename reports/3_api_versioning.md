# GÖREV 3: API Sürümleme (Versioning) ve Semantic Kullanımı

**Proje:** Scale Development Platform
**Mevcut API Version:** v1
**Tarih:** 27 Ekim 2025

---

## 1. API SÜRÜMLEME YAPISI

### 1.1 Mevcut Sürüm: v1

Scale Development Platform API'si şu anda **v1** (version 1) ile çalışmaktadır.

**Base URL Pattern:**
```
http://localhost:3000/api/v1/{resource}
```

**Endpoint Örnekleri:**
```
GET    /api/v1/users
POST   /api/v1/users
GET    /api/v1/users/:id
PUT    /api/v1/users/:id
DELETE /api/v1/users/:id

GET    /api/v1/scales
POST   /api/v1/scales
GET    /api/v1/scales/:id

GET    /api/v1/surveys
POST   /api/v1/surveys
```

### 1.2 Sürümleme Yöntemi: URL Path Versioning

**Neden URL Path Versioning?**

✅ **Avantajlar:**
- Açık ve net (URL'den version anlaşılır)
- Browser'da test edilebilir
- Cache-friendly
- Documentation kolay

❌ **Alternatifler:**
- Header Versioning: `Accept: application/vnd.scale.v1+json`
- Query Parameter: `/api/users?version=1`
- Custom Header: `X-API-Version: 1`

**Seçim Gerekçesi:** URL path versioning, RESTful API'ler için en yaygın ve anlaşılır yöntemdir.

---

## 2. SEMANTIC VERSIONING (SEMVER)

### 2.1 Semantic Versioning Nedir?

Semantic Versioning (semver), yazılım versiyonlaması için standart bir sistemdir.

**Format:**
```
MAJOR.MINOR.PATCH
  │     │     │
  │     │     └─ Bug fixes (geriye uyumlu)
  │     └─────── Yeni özellikler (geriye uyumlu)
  └───────────── Breaking changes (geriye UYUMSUZ)
```

**Örnekler:**
- `1.0.0` → İlk stabil release
- `1.0.1` → Bug fix (geriye uyumlu)
- `1.1.0` → Yeni özellik eklendi (geriye uyumlu)
- `2.0.0` → Breaking change (geriye uyumsuz değişiklik)

### 2.2 Semantic Versioning Kuralları

**MAJOR (İlk Rakam) - Breaking Changes**
- Mevcut API contract'ı bozar
- Eski client'lar çalışmaz
- Örnek: Field silme, type değiştirme, endpoint kaldırma

**MINOR (İkinci Rakam) - New Features**
- Yeni endpoint eklenebilir
- Yeni optional field eklenebilir
- Geriye uyumlu
- Eski client'lar çalışmaya devam eder

**PATCH (Üçüncü Rakam) - Bug Fixes**
- Sadece hata düzeltmeleri
- Davranış değişikliği yok
- Performance iyileştirmeleri

### 2.3 Scale Platform API Versioning Stratejisi

**Mevcut Durum:**
```
API Version: v1
Semantic Version: 1.0.0
```

**Versiyon Geçmiş Planı:**

| API Version | Semantic | Date | Changes |
|-------------|----------|------|---------|
| v1 | 1.0.0 | Oct 2025 | Initial release |
| v1 | 1.0.1 | Nov 2025 | Bug fixes (hypothetical) |
| v1 | 1.1.0 | Dec 2025 | Add `avatar_url` to users (backward compatible) |
| v2 | 2.0.0 | Jan 2026 | Change `role` enum values (breaking change) |

---

## 3. API SÜRÜM DEĞİŞİKLİĞİ SENARYOSU

### Senaryo: Users Endpoint'ine `avatar_url` Alanı Eklenmesi

**Mevcut Durum (v1.0.0):**

**Request:**
```http
GET /api/v1/users/4
```

**Response:**
```json
{
  "id": 4,
  "name": "Dr. John Doe",
  "email": "john.doe@example.com",
  "role": "researcher",
  "institution": "Harvard Medical School",
  "created_at": "2025-10-27T10:00:00Z",
  "updated_at": "2025-10-27T10:00:00Z"
}
```

---

**Yeni Durum (v1.1.0) - Optional Field Ekleme:**

**Request:**
```http
GET /api/v1/users/4
```

**Response:**
```json
{
  "id": 4,
  "name": "Dr. John Doe",
  "email": "john.doe@example.com",
  "role": "researcher",
  "institution": "Harvard Medical School",
  "avatar_url": "https://cdn.example.com/avatars/4.jpg",  // YENİ ALAN
  "created_at": "2025-10-27T10:00:00Z",
  "updated_at": "2025-10-27T10:00:00Z"
}
```

**Bu değişiklik neden MINOR (1.1.0)?**
✅ Geriye uyumlu (backward compatible)
✅ Eski client'lar yeni field'ı görmezden gelebilir
✅ Yeni client'lar yeni field'ı kullanabilir
✅ Breaking change yok

---

**Alternatif Senaryo (v2.0.0) - Breaking Change:**

Eğer `role` field'ının değerlerini değiştirseydik:

**v1 (eski):**
```json
{
  "role": "researcher"  // Values: researcher, doctor, admin
}
```

**v2 (yeni):**
```json
{
  "role": "RESEARCHER"  // Values: RESEARCHER, PHYSICIAN, ADMIN
}
```

Bu değişiklik **MAJOR (2.0.0)** olur çünkü:
❌ Eski client'lar "researcher" beklerken "RESEARCHER" alacak
❌ Enum validation kırılacak
❌ Breaking change

---

## 4. TEST SÜRECİNDE DEĞİŞİKLİKLER

### 4.1 v1.0.0 → v1.1.0 Geçişinde Test Stratejisi

**Backward Compatibility Testi:**

```javascript
// Test Suite: Users API v1.1.0
describe('GET /api/v1/users/:id', () => {

  // Test 1: Eski client davranışı
  test('Old client can still read user data', async () => {
    const response = await api.get('/api/v1/users/4');

    // Eski field'lar hala mevcut
    expect(response.data).toHaveProperty('id');
    expect(response.data).toHaveProperty('name');
    expect(response.data).toHaveProperty('email');
    expect(response.data).toHaveProperty('role');

    // Yeni field görmezden gelinebilir
    // Eski client bunu kullanmaz, sorun olmaz
  });

  // Test 2: Yeni client davranışı
  test('New client can use avatar_url field', async () => {
    const response = await api.get('/api/v1/users/4');

    // Yeni field'ı kullan
    expect(response.data).toHaveProperty('avatar_url');
    expect(response.data.avatar_url).toMatch(/^https:\/\//);
  });

  // Test 3: Optional field validation
  test('avatar_url is optional in POST request', async () => {
    const newUser = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      role: 'researcher'
      // avatar_url yok - sorun olmamalı
    };

    const response = await api.post('/api/v1/users', newUser);
    expect(response.status).toBe(201);
  });
});
```

---

### 4.2 Postman Test Updates

**Yeni Test Script Eklenmesi:**

```javascript
// users/Get User by ID endpoint'ine eklenecek test

pm.test("Response has backward compatible structure", function () {
    var jsonData = pm.response.json();

    // Required fields (v1.0.0'dan beri mevcut)
    pm.expect(jsonData).to.have.property('id');
    pm.expect(jsonData).to.have.property('name');
    pm.expect(jsonData).to.have.property('email');
    pm.expect(jsonData).to.have.property('role');

    // Optional fields (v1.1.0'da eklendi)
    if (jsonData.hasOwnProperty('avatar_url')) {
        pm.expect(jsonData.avatar_url).to.be.a('string');
        pm.expect(jsonData.avatar_url).to.match(/^https?:\/\//);
    }
});

pm.test("New field does not break old tests", function () {
    var jsonData = pm.response.json();

    // Eski testler hala geçmeli
    pm.expect(jsonData.email).to.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    pm.expect(['researcher', 'doctor', 'admin']).to.include(jsonData.role);
});
```

---

### 4.3 Regression Testing

**Test Matrisi:**

| Test Case | v1.0.0 | v1.1.0 | Expected |
|-----------|--------|--------|----------|
| Get user without avatar | ✅ Pass | ✅ Pass | Compatible |
| Get user with avatar | ❌ N/A | ✅ Pass | New feature |
| Create user without avatar | ✅ Pass | ✅ Pass | Compatible |
| Create user with avatar | ❌ N/A | ✅ Pass | New feature |
| Old client reading v1.1 response | ✅ Pass | ✅ Pass | Backward compatible |

---

## 5. API DOKÜMANTASYON STRATEJİSİ

### 5.1 Changelog Format

```markdown
# API Changelog

## v1.1.0 (2025-12-01)

### Added
- `avatar_url` field to User resource (optional)
  - Type: String (URL)
  - Example: "https://cdn.example.com/avatars/4.jpg"
  - Nullable: Yes

### Migration Guide
No breaking changes. Old clients continue to work.
New clients can optionally use `avatar_url` field.

## v1.0.1 (2025-11-15)

### Fixed
- Fixed password validation error message
- Improved JWT token expiry handling

## v1.0.0 (2025-10-27)

### Initial Release
- User management endpoints
- Scale management endpoints
- Survey management endpoints
- JWT authentication
```

---

### 5.2 Deprecation Policy

**Örnek Deprecation Workflow:**

1. **Announce** (v1.2.0):
   ```json
   {
     "role": "researcher",
     "role_v2": "RESEARCHER",  // Yeni field
     "deprecated_fields": ["role"]  // Deprecation warning
   }
   ```

2. **Grace Period** (6 months):
   - Hem eski hem yeni field döner
   - Documentation'da warning

3. **Remove** (v2.0.0):
   ```json
   {
     "role": "RESEARCHER"  // Sadece yeni format
   }
   ```

---

## 6. URL VERSIONING vs API SEMANTIC VERSIONING

**Önemli Not:** URL versioning (v1, v2) ile semantic versioning (1.0.0, 1.1.0) farklıdır!

| URL Version | Semantic Versions | Breaking Changes |
|-------------|-------------------|------------------|
| v1 | 1.0.0, 1.0.1, 1.1.0, 1.2.0 | NO |
| v2 | 2.0.0, 2.0.1, 2.1.0 | YES (v1 → v2) |
| v3 | 3.0.0, 3.1.0 | YES (v2 → v3) |

**URL'de sadece MAJOR değişiklikler görünür:**
- `1.0.0 → 1.1.0` → URL değişmez (`/api/v1`)
- `1.9.9 → 2.0.0` → URL değişir (`/api/v1` → `/api/v2`)

---

## 7. GERÇEK DÜNYA ÖRNEKLERİ

### GitHub API
```
https://api.github.com/
  - v3 (current stable)
  - Semantic: 3.x.x

https://api.github.com/graphql
  - GraphQL (no versioning)
```

### Stripe API
```
https://api.stripe.com/v1/charges
  - Date-based versioning
  - Example: 2025-10-27
```

### Twitter API
```
https://api.twitter.com/2/tweets
  - v2 (current)
  - v1.1 (legacy, deprecated)
```

---

## 8. SONUÇ VE ÖNERİLER

### Başarılı Sürümleme İçin Best Practices

1. ✅ **Backward compatibility öncelikli**
   - Minor version'larda breaking change yapmayın
   - Yeni field'lar optional olsun

2. ✅ **Açık dokümantasyon**
   - Changelog tutun
   - Migration guide yazın
   - Deprecation timeline belirleyin

3. ✅ **Test coverage**
   - Backward compatibility testleri
   - Regression testing
   - Contract testing

4. ✅ **Versioning policy**
   - Major version lifecycle (2 yıl support?)
   - Deprecation notice period (6 ay?)
   - End-of-life communication

5. ✅ **Client SDK support**
   - Her major version için SDK
   - Auto-generated client code
   - Version compatibility matrix

---

**Hazırlayan:** Serhat SEZGÜL
**Tarih:** 27 Ekim 2025
**Doküman Versiyonu:** 1.0
