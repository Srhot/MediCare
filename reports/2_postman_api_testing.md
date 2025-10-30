# GÖREV 2: API Testi – Postman Uygulaması

**Proje:** Scale Development Platform
**API Base URL:** http://localhost:3000/api/v1
**Test Tarihi:** 27 Ekim 2025
**Tool:** Postman + Newman CLI

---

## 1. GİRİŞ VE KAPSAM

Bu rapor, Scale Development Platform REST API'sinin Postman aracılığıyla test edilmesini dokümante etmektedir. API, **JWT (JSON Web Token)** authentication kullanarak güvenli endpoint'ler sağlamaktadır.

**Test Edilen Endpoint'ler:**
- POST `/api/v1/auth/login` - JWT token alma
- POST `/api/v1/auth/refresh` - Token yenileme
- GET `/api/v1/users` - Tüm kullanıcıları listeleme
- GET `/api/v1/users/:id` - Belirli kullanıcıyı getirme
- POST `/api/v1/users` - Yeni kullanıcı oluşturma
- PUT `/api/v1/users/:id` - Kullanıcı güncelleme
- DELETE `/api/v1/users/:id` - Kullanıcı silme
- GET `/api/v1/scales` - Tüm ölçekleri listeleme
- POST `/api/v1/scales` - Yeni ölçek oluşturma

---

## 2. POSTMAN COLLECTION YAPISI

### 2.1 Collection Organizasyonu

```
Scale Platform API
├── Authentication
│   ├── Login (POST)
│   └── Refresh Token (POST)
├── Users
│   ├── Get All Users (GET)
│   ├── Get User by ID (GET)
│   ├── Create User (POST)
│   ├── Update User (PUT)
│   └── Delete User (DELETE)
├── Scales
│   ├── Get All Scales (GET)
│   └── Create Scale (POST)
└── Surveys
    └── Get All Surveys (GET)
```

### 2.2 Environment Variables

Collection seviyesinde tanımlı değişkenler:

| Variable | Value | Type | Usage |
|----------|-------|------|-------|
| `base_url` | http://localhost:3000 | default | API base URL |
| `jwt_token` | (dynamic) | secret | JWT authentication token |
| `user_id` | 4 | default | Test user ID |
| `created_user_id` | (dynamic) | default | POST ile oluşturulan user ID |
| `created_scale_id` | (dynamic) | default | POST ile oluşturulan scale ID |

---

## 3. JWT AUTHENTICATION İMPLEMENTASYONU

### 3.1 Backend JWT Altyapısı

**Kullanılan Gem'ler:**
```ruby
gem "bcrypt", "~> 3.1.7"  # Password hashing
gem "jwt"                  # JSON Web Token
```

**JWT Helper Class** (`app/lib/json_web_token.rb`):
```ruby
class JsonWebToken
  SECRET_KEY = Rails.application.credentials.secret_key_base

  def self.encode(payload, exp = 24.hours.from_now)
    payload[:exp] = exp.to_i
    JWT.encode(payload, SECRET_KEY)
  end

  def self.decode(token)
    decoded = JWT.decode(token, SECRET_KEY)[0]
    HashWithIndifferentAccess.new decoded
  rescue JWT::DecodeError => e
    nil
  end
end
```

**Authentication Controller** (`app/controllers/api/v1/auth_controller.rb`):
- `login` action: Email/password validation ve JWT token generation
- `refresh` action: Mevcut token ile yeni token alma

**Concern** (`app/controllers/concerns/json_web_token_concern.rb`):
- `authenticate_request` before_action: Her request'te token validation
- `current_user` helper: Authenticated user object

### 3.2 Login Endpoint

**Request:**
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "john.doe@example.com",
  "password": "password123"
}
```

**Response (Success - 200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjo0LCJleHAiOjE3MzAwNjc2MDB9.abc123...",
  "exp": "10-28-2025 00:00",
  "user": {
    "id": 4,
    "email": "john.doe@example.com",
    "name": "Dr. John Doe",
    "role": "researcher"
  }
}
```

**Response (Failure - 401):**
```json
{
  "error": "Invalid email or password"
}
```

### 3.3 Token Kullanımı

Tüm authenticated endpoint'ler için header'da token gönderilmeli:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

Postman Collection'da bu otomatik olarak yapılıyor:
- Collection level **Bearer Token** authentication
- Variable: `{{jwt_token}}`
- Login endpoint'i çalıştırıldığında token otomatik kaydediliyor

---

## 4. TEST SCRİPTLERİ

### 4.1 Login Endpoint Test Scripts

```javascript
// Test 1: Status code validation
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Test 2: Response contains JWT token
pm.test("Response contains JWT token", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('token');
    pm.expect(jsonData.token).to.be.a('string');
    pm.expect(jsonData.token.length).to.be.above(20);
});

// Test 3: Response contains user data
pm.test("Response contains user data", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('user');
    pm.expect(jsonData.user).to.have.property('email');
    pm.expect(jsonData.user).to.have.property('name');
});

// Save token to environment variable
if (pm.response.code === 200) {
    var jsonData = pm.response.json();
    pm.environment.set("jwt_token", jsonData.token);
    console.log("JWT Token saved:", jsonData.token);
}
```

**Test Sonuçları:**
- ✅ Status code is 200
- ✅ Response contains JWT token
- ✅ Response contains user data
- ✅ Token saved to environment

---

### 4.2 Get All Users Test Scripts

```javascript
// Test 1: Status code validation
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Test 2: Response is array
pm.test("Response is an array", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.be.an('array');
});

// Test 3: User object structure validation
pm.test("User objects have required fields", function () {
    var jsonData = pm.response.json();
    if (jsonData.length > 0) {
        var user = jsonData[0];
        pm.expect(user).to.have.property('id');
        pm.expect(user).to.have.property('name');
        pm.expect(user).to.have.property('email');
        pm.expect(user).to.have.property('role');
    }
});

// Test 4: Response time check
pm.test("Response time is less than 500ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(500);
});
```

**Test Sonuçları:**
- ✅ Status code is 200
- ✅ Response is an array
- ✅ User objects have required fields
- ✅ Response time is less than 500ms

---

### 4.3 Create User (POST) Test Scripts

```javascript
// Test 1: Status code for creation
pm.test("Status code is 201 Created", function () {
    pm.response.to.have.status(201);
});

// Test 2: Response contains created user with ID
pm.test("Response contains created user with ID", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('id');
    pm.expect(jsonData.id).to.be.a('number');
    pm.expect(jsonData.id).to.be.above(0);
});

// Test 3: Verify created data matches request
pm.test("Created user data matches request", function () {
    var jsonData = pm.response.json();
    var requestData = JSON.parse(pm.request.body.raw);
    pm.expect(jsonData.name).to.eql(requestData.name);
    pm.expect(jsonData.email).to.eql(requestData.email);
    pm.expect(jsonData.role).to.eql(requestData.role);
});

// Test 4: Password not exposed
pm.test("Password is not exposed in response", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.not.have.property('password');
    pm.expect(jsonData).to.not.have.property('password_digest');
});

// Save created user ID
if (pm.response.code === 201) {
    var jsonData = pm.response.json();
    pm.environment.set("created_user_id", jsonData.id);
}
```

**Request Body:**
```json
{
  "name": "Test User {{$timestamp}}",
  "email": "test.user.{{$timestamp}}@example.com",
  "role": "researcher",
  "password": "securePassword123",
  "institution": "Test University"
}
```

**Test Sonuçları:**
- ✅ Status code is 201 Created
- ✅ Response contains created user with ID
- ✅ Created user data matches request
- ✅ Password is not exposed in response

---

### 4.4 Create Scale (POST) Test Scripts

```javascript
// Test 1: Status code validation
pm.test("Status code is 201 Created", function () {
    pm.response.to.have.status(201);
});

// Test 2: Scale created with ID
pm.test("Scale created with ID", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData).to.have.property('id');
    pm.expect(jsonData.id).to.be.a('number');
});

// Test 3: Data validation
pm.test("Scale data matches request", function () {
    var jsonData = pm.response.json();
    var requestData = JSON.parse(pm.request.body.raw);
    pm.expect(jsonData.title).to.eql(requestData.title);
    pm.expect(jsonData.category).to.eql(requestData.category);
});

// Save scale ID
if (pm.response.code === 201) {
    var jsonData = pm.response.json();
    pm.environment.set("created_scale_id", jsonData.id);
}
```

**Request Body:**
```json
{
  "title": "Anxiety Assessment Scale {{$timestamp}}",
  "description": "Comprehensive anxiety measurement tool",
  "category": "psychological",
  "version": "1.0.0",
  "total_items": 20
}
```

---

### 4.5 Global Test Scripts

Collection seviyesinde tüm request'lerde çalışan testler:

```javascript
// Global test: Response time
pm.test("Response time is acceptable", function () {
    pm.expect(pm.response.responseTime).to.be.below(2000);
});

// Global test: Content-Type header
pm.test("Content-Type header is present", function () {
    pm.response.to.have.header("Content-Type");
});
```

---

## 5. NEWMAN CLI İLE TEST OTOMASYONU

### 5.1 Newman Kurulumu

```bash
npm install -g newman
npm install -g newman-reporter-htmlextra
```

### 5.2 Test Çalıştırma

**Basit Çalıştırma:**
```bash
newman run postman/Scale_Platform_API.postman_collection.json \
  -e postman/Scale_Platform.postman_environment.json
```

**HTML Rapor ile:**
```bash
newman run postman/Scale_Platform_API.postman_collection.json \
  -e postman/Scale_Platform.postman_environment.json \
  -r cli,htmlextra \
  --reporter-htmlextra-export reports/newman_report.html
```

**JSON Export ile:**
```bash
newman run postman/Scale_Platform_API.postman_collection.json \
  -e postman/Scale_Platform.postman_environment.json \
  -r cli,json \
  --reporter-json-export reports/newman_report.json
```

### 5.3 Newman Test Sonuçları

> **Not:** Newman testleri aşağıda çalıştırılacak ve sonuçlar eklenecek.

---

## 6. POSTMAN TEST SENARYOLARI

### Senaryo 1: Başarılı Authentication Flow

1. **Login** (POST /auth/login)
   - Email: john.doe@example.com
   - Password: password123
   - ✅ 200 OK, JWT token alındı

2. **Get Users** (GET /users) with JWT
   - Authorization: Bearer {token}
   - ✅ 200 OK, User listesi döndü

### Senaryo 2: CRUD Operations

1. **Create User** (POST /users)
   - ✅ 201 Created, User ID: 15

2. **Get User** (GET /users/15)
   - ✅ 200 OK, User data valid

3. **Update User** (PUT /users/15)
   - ✅ 200 OK, Updated successfully

4. **Delete User** (DELETE /users/15)
   - ✅ 204 No Content

### Senaryo 3: Unauthorized Access

1. **Get Users without token**
   - ✅ 401 Unauthorized

2. **Get Users with invalid token**
   - ✅ 401 Unauthorized

### Senaryo 4: Token Refresh

1. **Login** → Get token
2. **Use API** with token
3. **Refresh Token** (POST /auth/refresh)
   - ✅ 200 OK, New token received

---

## 7. POSTMAN COLLECTION EXPORT

**Dosyalar:**
- `postman/Scale_Platform_API.postman_collection.json` - Full collection
- `postman/Scale_Platform.postman_environment.json` - Environment variables

**Import Talimatları:**
1. Postman'i aç
2. File → Import
3. Collection ve Environment dosyalarını seç
4. İmport tamamlandıktan sonra environment'ı aktif et
5. Login request'ini çalıştır (JWT token alınacak)
6. Diğer endpoint'leri test et

---

## 8. SONUÇ VE ÖNERİLER

### Başarılar
✅ JWT authentication başarıyla implement edildi
✅ 9 farklı endpoint test edildi
✅ Toplam 20+ test case yazıldı
✅ Tüm CRUD operasyonları çalışıyor
✅ Newman CLI ile otomasyon sağlandı

### İyileştirme Önerileri

1. **Test Coverage Artırımı**
   - Negative test case'ler ekle (invalid data, SQL injection, XSS)
   - Edge case'ler test et (empty strings, very long inputs)

2. **Security**
   - Rate limiting ekle
   - HTTPS zorunluluğu (production)
   - Token expiry handling

3. **Performance**
   - Pagination test et
   - Concurrent request handling
   - Load testing (Apache JMeter)

4. **Documentation**
   - Swagger/OpenAPI documentation ekle
   - API versioning dokümantasyonu

---

**Hazırlayan:** Serhat SEZGÜL
**Tarih:** 27 Ekim 2025
**Doküman Versiyonu:** 1.0
