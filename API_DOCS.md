# Expense Tracker API Documentation

Base URL: `http://localhost:3000/api`

## Categories API

### Get All Categories
```
GET /api/categories
```
**Response:**
```json
[
  {
    "id": 1,
    "name": "Food",
    "trasactions": []
  }
]
```

### Get Category by ID
```
GET /api/categories/:id
```
**Response:**
```json
{
  "id": 1,
  "name": "Food",
  "trasactions": []
}
```

### Create Category
```
POST /api/categories
Content-Type: application/json
```
**Request Body:**
```json
{
  "name": "Food"
}
```
**Response:** `201 Created`
```json
{
  "id": 1,
  "name": "Food"
}
```

### Update Category
```
PUT /api/categories/:id
Content-Type: application/json
```
**Request Body:**
```json
{
  "name": "Groceries"
}
```
**Response:**
```json
{
  "id": 1,
  "name": "Groceries"
}
```

### Delete Category
```
DELETE /api/categories/:id
```
**Response:** `204 No Content`

---

## Transactions API

### Get All Transactions
```
GET /api/transactions
```
**Query Parameters (optional):**
- `type`: Filter by type ("income" or "expense")
- `categoryId`: Filter by category ID

**Examples:**
```
GET /api/transactions?type=expense
GET /api/transactions?categoryId=1
```

**Response:**
```json
[
  {
    "id": 1,
    "title": "Grocery Shopping",
    "amount": "150.50",
    "currency": "INR",
    "type": "expense",
    "categoryId": 1,
    "createdAt": "2025-12-01T10:30:00.000Z",
    "category": {
      "id": 1,
      "name": "Food"
    }
  }
]
```

### Get Transaction Summary
```
GET /api/transactions/summary
```
**Response:**
```json
{
  "totalIncome": 5000,
  "totalExpense": 2500,
  "balance": 2500,
  "transactionCount": 25
}
```

### Get Transaction by ID
```
GET /api/transactions/:id
```
**Response:**
```json
{
  "id": 1,
  "title": "Grocery Shopping",
  "amount": "150.50",
  "currency": "INR",
  "type": "expense",
  "categoryId": 1,
  "createdAt": "2025-12-01T10:30:00.000Z",
  "category": {
    "id": 1,
    "name": "Food"
  }
}
```

### Create Transaction
```
POST /api/transactions
Content-Type: application/json
```
**Request Body:**
```json
{
  "title": "Salary",
  "amount": 5000,
  "currency": "INR",
  "type": "income",
  "categoryId": 2
}
```
**Note:** `currency` is optional and defaults to "INR". You can use any currency code (INR, USD, EUR, GBP, JPY, etc.)

**Response:** `201 Created`
```json
{
  "id": 1,
  "title": "Salary",
  "amount": "5000.00",
  "currency": "INR",
  "type": "income",
  "categoryId": 2,
  "createdAt": "2025-12-01T10:30:00.000Z",
  "category": {
    "id": 2,
    "name": "Salary"
  }
}
```

### Update Transaction
```
PUT /api/transactions/:id
Content-Type: application/json
```
**Request Body:** (all fields optional)
```json
{
  "title": "Monthly Salary",
  "amount": 5500,
  "currency": "EUR",
  "type": "income",
  "categoryId": 2
}
```
**Response:**
```json
{
  "id": 1,
  "title": "Monthly Salary",
  "amount": "5500.00",
  "currency": "EUR",
  "type": "income",
  "categoryId": 2,
  "createdAt": "2025-12-01T10:30:00.000Z",
  "category": {
    "id": 2,
    "name": "Salary"
  }
}
```

### Delete Transaction
```
DELETE /api/transactions/:id
```
**Response:** `204 No Content`

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Missing required fields",
  "required": ["title", "amount", "type", "categoryId"]
}
```

### 404 Not Found
```json
{
  "error": "Transaction not found"
}
```

### 409 Conflict
```json
{
  "error": "Category name already exists"
}
```

### 500 Internal Server Error
```json
{
  "error": "Failed to create transaction",
  "details": {}
}
```

---

## Health Check

```
GET /api/health
```
**Response:**
```json
{
  "status": "ok",
  "message": "API is running"
}
```
