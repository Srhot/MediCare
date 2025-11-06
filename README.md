# Scale Development Platform

A comprehensive Ruby on Rails API-only application for developing and managing psychological and medical scales, conducting surveys, and collecting responses.

## Project Overview

The Scale Development Platform is designed for researchers, doctors, and administrators to create, manage, and deploy assessment scales for psychological, medical, and behavioral research. The platform supports multiple scale types, survey management, and comprehensive response tracking with analytics.

## Technology Stack

- **Ruby Version**: 3.3.9
- **Rails Version**: 8.1.0
- **Database**: PostgreSQL 15
- **API Mode**: JSON API
- **Authentication**: Token-based (prepared structure)

## Key Features

- **Multi-user Support**: Researchers, doctors, and administrators
- **Scale Management**: Create and manage psychological, medical, and behavioral scales
- **Flexible Question Types**: Likert scales, yes/no, multiple choice, and open-ended questions
- **Survey Deployment**: Deploy scales as surveys for data collection
- **Response Tracking**: Comprehensive response collection and analytics
- **RESTful API**: Full CRUD operations on all resources
- **CORS Enabled**: Ready for frontend integration
- **Pagination**: Built-in pagination with Kaminari

## Database Schema

### Models and Associations

1. **User**
   - Attributes: email, name, role (researcher/doctor/admin)
   - Has many: scales, surveys

2. **Scale**
   - Attributes: title, description, category, published, version
   - Belongs to: user
   - Has many: scale_items, surveys

3. **ScaleItem**
   - Attributes: question_text, item_type, options (JSONB), order_position
   - Belongs to: scale

4. **Survey**
   - Attributes: title, status, start_date, end_date, participant_count
   - Belongs to: scale, user
   - Has many: responses

5. **Response**
   - Attributes: participant_name, participant_age, participant_gender, response_data (JSONB), completed, completed_at
   - Belongs to: survey

## Setup Instructions

### Prerequisites

- Ruby 3.3.9 installed
- PostgreSQL 15 running
- Bundler installed

### Installation Steps

1. **Install dependencies**:
   ```bash
   bundle install
   ```

2. **Configure database**:
   - Update `config/database.yml` with your PostgreSQL credentials if needed

3. **Create and setup database**:
   ```bash
   rails db:create
   rails db:migrate
   rails db:seed
   ```

4. **Start the server**:
   ```bash
   rails server
   ```

   The API will be available at `http://localhost:3000`

## API Endpoints

### Base URL
```
http://localhost:3000/api/v1
```

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/users` | List all users (paginated) |
| GET | `/api/v1/users/:id` | Get specific user |
| POST | `/api/v1/users` | Create new user |
| PATCH | `/api/v1/users/:id` | Update user |
| DELETE | `/api/v1/users/:id` | Delete user |

**User Parameters:**
```json
{
  "user": {
    "email": "user@example.com",
    "name": "John Doe",
    "role": "researcher"
  }
}
```

### Scales

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/scales` | List all scales (paginated, filterable) |
| GET | `/api/v1/scales/:id` | Get specific scale with items |
| POST | `/api/v1/scales` | Create new scale |
| PATCH | `/api/v1/scales/:id` | Update scale |
| DELETE | `/api/v1/scales/:id` | Delete scale |
| GET | `/api/v1/scales/:scale_id/scale_items` | Get all items for a scale |

**Query Parameters:**
- `published=true` - Filter by published status
- `category=psychological` - Filter by category

**Scale Parameters:**
```json
{
  "scale": {
    "title": "Depression Assessment Scale",
    "description": "A comprehensive scale for assessing depression",
    "category": "psychological",
    "user_id": 1,
    "published": true,
    "version": "1.0"
  }
}
```

### Scale Items

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/scale_items` | List all scale items (paginated) |
| GET | `/api/v1/scale_items/:id` | Get specific scale item |
| POST | `/api/v1/scale_items` | Create new scale item |
| PATCH | `/api/v1/scale_items/:id` | Update scale item |
| DELETE | `/api/v1/scale_items/:id` | Delete scale item |

**Scale Item Parameters:**
```json
{
  "scale_item": {
    "scale_id": 1,
    "question_text": "How often do you feel sad?",
    "item_type": "likert",
    "options": {
      "scale": "1-5",
      "labels": ["Never", "Rarely", "Sometimes", "Often", "Always"]
    },
    "order_position": 1
  }
}
```

**Item Types:**
- `likert` - Likert scale questions
- `yes_no` - Yes/No questions
- `multiple_choice` - Multiple choice questions
- `open_ended` - Open-ended text responses

### Surveys

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/surveys` | List all surveys (paginated, filterable) |
| GET | `/api/v1/surveys/:id` | Get specific survey |
| POST | `/api/v1/surveys` | Create new survey |
| PATCH | `/api/v1/surveys/:id` | Update survey |
| DELETE | `/api/v1/surveys/:id` | Delete survey |
| POST | `/api/v1/surveys/:id/activate` | Activate a survey |

**Query Parameters:**
- `status=active` - Filter by status (draft/active/closed)

**Survey Parameters:**
```json
{
  "survey": {
    "title": "Depression Research Study 2025",
    "scale_id": 1,
    "user_id": 1,
    "status": "draft",
    "start_date": "2025-01-01",
    "end_date": "2025-12-31"
  }
}
```

### Responses

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/responses` | List all responses (paginated, filterable) |
| GET | `/api/v1/responses/:id` | Get specific response |
| POST | `/api/v1/responses` | Create new response |
| GET | `/api/v1/surveys/:survey_id/responses/statistics` | Get survey statistics |

**Query Parameters:**
- `completed=true` - Filter by completion status

**Response Parameters:**
```json
{
  "response": {
    "survey_id": 1,
    "participant_name": "Jane Smith",
    "participant_age": 35,
    "participant_gender": "female",
    "response_data": {
      "item_1": 3,
      "item_2": 4,
      "item_3": "I feel better when exercising"
    },
    "completed": true
  }
}
```

**Statistics Response:**
```json
{
  "survey_id": 1,
  "survey_title": "Depression Research Study 2025",
  "total_responses": 45,
  "completion_rate": 88.5,
  "average_age": 42.3,
  "gender_distribution": {
    "male": 18,
    "female": 22,
    "other": 3,
    "prefer_not_to_say": 2
  },
  "responses_by_date": {
    "2025-01-01": 5,
    "2025-01-02": 8,
    "2025-01-03": 12
  }
}
```

## Pagination

All list endpoints support pagination using Kaminari:

**Query Parameters:**
- `page` - Page number (default: 1)
- `per_page` - Items per page (default: 25)

**Example:**
```
GET /api/v1/scales?page=2&per_page=10
```

## Error Responses

The API returns appropriate HTTP status codes:

- `200 OK` - Successful GET/UPDATE request
- `201 Created` - Successful POST request
- `204 No Content` - Successful DELETE request
- `404 Not Found` - Resource not found
- `422 Unprocessable Entity` - Validation errors
- `500 Internal Server Error` - Server error

**Error Format:**
```json
{
  "errors": [
    "Email can't be blank",
    "Name is too short (minimum is 5 characters)"
  ]
}
```

## Seed Data

The application comes with comprehensive seed data:

- **3 Users**: Researcher, Doctor, Admin
- **3 Scales**:
  - Beck Depression Inventory (psychological)
  - Pain Assessment Scale (medical)
  - Perceived Stress Scale (behavioral)
- **28 Scale Items**: Questions for all scales
- **2 Surveys**: Active surveys for Beck and Pain scales
- **10 Responses**: Sample responses for Beck survey

Run seeds with:
```bash
rails db:seed
```

## Testing the API

### Using cURL

**Get all scales:**
```bash
curl http://localhost:3000/api/v1/scales
```

**Create a new user:**
```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{"user":{"email":"test@example.com","name":"Test User","role":"researcher"}}'
```

**Get survey statistics:**
```bash
curl http://localhost:3000/api/v1/surveys/1/responses/statistics
```

### Using Postman

#### Import Collection

1. Open Postman
2. Click "Import" button
3. Select the file: `postman_collection.json` from the project root
4. The collection "Scale Development Platform API" will be imported with all endpoints

#### Features

The Postman collection includes:
- **15+ pre-configured requests** covering all endpoints
- **Pre-request Scripts**: Set expected responses before each request
- **Post-response Scripts**: Automatically validate actual vs expected responses
- **Environment Variables**: Auto-save IDs for chained requests
- **Automated Tests**: 50+ test assertions across all endpoints

#### Running Tests

1. **Single Request**: Click "Send" on any request to see test results in the "Test Results" tab
2. **Full Collection**: Click "Run" on the collection to execute all requests sequentially
3. **View Results**: Test results show pass/fail for each assertion

#### Key Test Features

**Pre-request Script Example:**
```javascript
// Saves expected response structure
pm.environment.set("savedResponseBody", `{
  "id": 1,
  "email": "researcher@example.com"
}`);
```

**Post-response Script Example:**
```javascript
// Compares actual vs expected
const expected = JSON.parse(pm.environment.get("savedResponseBody"));
const actual = pm.response.json();

pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Email matches expected", function () {
    pm.expect(actual.email).to.equal(expected.email);
});
```

#### Test Coverage

- ✅ Status code validation (200, 201, 404, etc.)
- ✅ Response structure validation
- ✅ Field type checking
- ✅ Data format validation (email, dates, etc.)
- ✅ Array and object validation
- ✅ Relationship validation (foreign keys)
- ✅ Business logic validation (age ranges, completion rates)

#### Example Test Results

```
✓ Status code is 200
✓ Response is an array
✓ Response contains users
✓ First user has required fields
✓ User email format matches expected
✓ User role is valid
```

## 🧪 BDD Testing (Behaviour Driven Development)

This project implements comprehensive **End-to-End (E2E) testing** using **Playwright** and **Cucumber** with BDD methodology.

### Test Framework Stack

```
Gherkin Scenarios → Cucumber → TypeScript → Playwright → Chromium
```

### Test Results

**✅ All Tests Passing: 5/5 scenarios (100% success rate)**

| Scenario | Status | Steps | Duration |
|----------|--------|-------|----------|
| Homepage loads successfully | ✅ PASS | 3 | ~4s |
| Navigate to Users page | ✅ PASS | 4 | ~5s |
| Navigate to Scales page | ✅ PASS | 4 | ~5s |
| Navigate to Surveys page | ✅ PASS | 4 | ~5s |
| Navigate to Statistics page | ✅ PASS | 4 | ~6s |

**Total Execution Time:** 25.116 seconds

### Running E2E Tests

#### Prerequisites
```bash
cd frontend
npm install
npx playwright install chromium
```

#### Start Frontend (Terminal 1)
```bash
cd frontend
npm run dev
```

#### Run Tests (Terminal 2)
```bash
cd frontend
npm test
```

### Test Features

- ✅ **Automated Browser Testing** - Real browser interactions
- ✅ **Video Recording** - Every test scenario recorded as video
- ✅ **Gherkin Syntax** - Human-readable test scenarios
- ✅ **TypeScript** - Type-safe test implementation
- ✅ **HTML Reports** - Detailed test reports

### Video Recordings

All test executions are automatically recorded as videos:

**Location:** `frontend/test-results/videos/`

Videos show:
- Page navigation
- Button clicks
- Form interactions
- Assertions passing/failing

### Test Documentation

Comprehensive testing documentation available:

- **[TEST_REPORT.md](TEST_REPORT.md)** - Test execution results and metrics
- **[BDD_TESTING.md](BDD_TESTING.md)** - BDD methodology and usage guide
- **[TECHNICAL_TEST_REPORT.md](TECHNICAL_TEST_REPORT.md)** - Detailed technical report

### Test Architecture

```
frontend/
├── cucumber.js                    # Cucumber configuration
├── features/
│   ├── homepage.feature          # Gherkin test scenarios
│   └── step_definitions/
│       └── homepage.steps.ts     # TypeScript implementations
└── test-results/
    ├── videos/                   # Test recordings
    ├── cucumber-report.html      # HTML report
    └── cucumber-report.json      # JSON report
```

### Example Test Scenario (Gherkin)

```gherkin
Feature: Scale Platform Homepage Navigation
  As a user of the Scale Platform
  I want to navigate the homepage and access different sections
  So that I can use the platform effectively

  Scenario: Navigate to Users page
    Given I am on the homepage
    When I click on the "Users" navigation link
    Then I should be on the "/users" page
    And I should see the users list
```

---

## Development

### Running Tests

#### Backend (Rails)
```bash
rails test
```

#### Frontend (E2E with Playwright)
```bash
cd frontend
npm test
```

### Database Console

```bash
rails console
```

### View Routes

```bash
rails routes
```

## License

This project is available for educational and research purposes.

---

**Version**: 1.0.0
**Last Updated**: October 2025
