# API Quick Start Guide

This is a quick reference guide for API consumers. For complete documentation, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md).

**Note:** This documentation is located in `backend/docs/` directory.

## Base URL
```
http://localhost:8000/api
```

## Authentication Flow

1. **Register or Login** to get a JWT token
2. **Store the token** securely in your application
3. **Include token** in all subsequent requests:
   ```
   Authorization: Bearer {your_token}
   ```

## Essential Endpoints

### 1. Authentication
```
POST /api/auth/register
Body: { name, email, password, password_confirmation }

POST /api/auth/login
Body: { email, password }

GET /api/auth/me
Headers: { Authorization: "Bearer {token}" }

PATCH /api/auth/me
Body: { name?, email?, alert_email?, low_stock_alerts_enabled?, sender_email?, mail_password?, current_password?, password?, password_confirmation? }

POST /api/auth/logout

POST /api/auth/forgot-password
Body: { email }

POST /api/auth/reset-password
Body: { token, email, password, password_confirmation }
```

### 2. Items Management
```
GET /api/items?search=laptop&page=1&per_page=20
GET /api/items/{id}
POST /api/items
Body: { name, price, quantity, low_stock_threshold, serial_number?, supplier_name?, supplier_phone?, supplier_email?, image_path?, image_file?, location? }
PUT /api/items/{id}
DELETE /api/items/{id}
```

### 3. Clients Management
```
GET /api/clients?search=john&page=1
GET /api/clients/{id}
POST /api/clients
Body: { name, email?, phone?, address? }
PUT /api/clients/{id}
DELETE /api/clients/{id}
```

### 4. Checkout
```
POST /api/checkout
Body: {
  client_id: 1,
  items: [
    { item_id: 1, quantity: 2 },
    { item_id: 3, quantity: 1 }
  ]
}
```

### 5. Orders
```
GET /api/orders?page=1&per_page=20
GET /api/orders/{receiptRef}
Example: GET /api/orders/REC-000001
```

### 6. Dashboard
```
GET /api/dashboard/kpis
GET /api/dashboard/top-clients-by-sales
```

### 7. Reports
```
GET /api/reports/summary
GET /api/reports/revenue-by-month
GET /api/reports/sales-by-category
POST /api/reports/export-pdf
```

### 8. Files
```
GET /api/files?page=1&per_page=20
POST /api/files
Body: multipart/form-data with 'file' field
GET /public-files/{id} (public endpoint, not under /api)
```

## Example API Requests

### cURL Examples

**Login:**
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

**Get Items (with authentication):**
```bash
curl -X GET "http://localhost:8000/api/items?page=1&per_page=20" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Accept: application/json"
```

**Create Item:**
```bash
curl -X POST http://localhost:8000/api/items \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "Laptop",
    "price": 999.99,
    "quantity": 10,
    "low_stock_threshold": 5
  }'
```

**File Upload (multipart/form-data):**
```bash
curl -X POST http://localhost:8000/api/items \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -F "name=Laptop" \
  -F "price=999.99" \
  -F "quantity=10" \
  -F "low_stock_threshold=5" \
  -F "image_file=@/path/to/image.jpg"
```

## Common Response Patterns

### Success Response
```json
{
  "id": 1,
  "name": "Item Name",
  ...
}
```

### Paginated Response
```json
{
  "current_page": 1,
  "data": [...],
  "total": 100,
  "per_page": 20,
  "last_page": 5
}
```

### Error Response
```json
{
  "message": "Error message",
  "errors": {
    "field": ["Validation error"]
  }
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized (missing/invalid token)
- `404` - Not Found
- `422` - Validation Error

## File Uploads

For file uploads (item images, general files), use `multipart/form-data`:

**cURL Example:**
```bash
curl -X POST http://localhost:8000/api/items \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -F "name=Item Name" \
  -F "price=99.99" \
  -F "quantity=10" \
  -F "image_file=@/path/to/image.jpg"
```

**Content-Type:** `multipart/form-data`  
**Max file size:** 5MB for item images, 10MB for general uploads

## Important Notes

1. **All endpoints under `/api/*` require authentication** except:
   - `POST /api/auth/register`
   - `POST /api/auth/login`
   - `POST /api/auth/forgot-password`
   - `POST /api/auth/reset-password`

2. **File access** is public via `/public-files/{id}` (not under `/api`)

3. **Receipt references** are in format `REC-XXXXXX` (6-digit zero-padded)

4. **Pagination** is available on list endpoints with `page` and `per_page` query params

5. **Search** is available on items and clients with `search` query param

6. **Dates** are returned in ISO 8601 format: `2024-01-15T10:30:00.000000Z`

## Testing

You can test the API using:
- Postman (collection available in `../postman/`)
- cURL
- API testing tools (Insomnia, Thunder Client, Postman, etc.)
- Any HTTP client that supports REST APIs

## Need Help?

Refer to the complete [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for:
- Detailed request/response examples
- All validation rules
- Complete data models
- Error handling details
- Additional notes and edge cases
