# Inventory Management System - Backend API

A comprehensive RESTful API for an inventory management system built with Laravel 12.

## 📚 Documentation

Complete API documentation is available in the `docs/` directory:

- **[docs/API_DOCUMENTATION.md](./docs/API_DOCUMENTATION.md)** - Complete API reference with detailed request/response examples, validation rules, data models, and error handling
- **[docs/API_QUICK_START.md](./docs/API_QUICK_START.md)** - Quick reference guide with essential endpoints and examples

## 🚀 Quick Start

### Prerequisites

- PHP 8.2 or higher
- Composer
- MySQL 8.0+ (or SQLite for development)

### Installation

1. Install PHP dependencies:
```bash
composer install
```

2. Copy environment file:
```bash
copy .env.example .env
```

3. Generate application key:
```bash
php artisan key:generate
```

4. Configure database in `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=inventory
DB_USERNAME=root
DB_PASSWORD=
```

5. Run migrations:
```bash
php artisan migrate
```

6. (Optional) Seed dummy data:
```bash
php artisan db:seed
```

7. Start the Laravel server:
```bash
php artisan serve --host=127.0.0.1 --port=8000
```

The API will be available at `http://127.0.0.1:8000/api`

## 📁 Project Structure

```
backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   └── Api/          # API controllers
│   │   ├── Middleware/       # Custom middleware
│   │   └── Requests/         # Form request validation
│   ├── Models/               # Eloquent models
│   ├── Services/              # Business logic services
│   └── Mail/                  # Email templates
├── database/
│   ├── migrations/            # Database migrations
│   └── seeders/               # Database seeders
├── routes/
│   ├── api.php                # API routes
│   └── web.php                # Web routes
├── docs/                      # API documentation
│   ├── API_DOCUMENTATION.md
│   └── API_QUICK_START.md
├── postman/                    # Postman collection
└── tests/                      # Test files
```

## 🔑 API Overview

**Base URL:** `http://localhost:8000/api`

**Authentication:** JWT Bearer Token
```
Authorization: Bearer {token}
```

**Main Endpoint Categories:**
- **Authentication** - `/api/auth/*` (register, login, logout, profile)
- **Items** - `/api/items` (CRUD operations)
- **Clients** - `/api/clients` (CRUD operations)
- **Checkout** - `/api/checkout` (process orders)
- **Orders** - `/api/orders` (list and view orders)
- **Dashboard** - `/api/dashboard/*` (KPIs and analytics)
- **Reports** - `/api/reports/*` (summary, charts, PDF export)
- **Files** - `/api/files` (file uploads and management)

## 🗄️ Database Schema

### Tables
- `users` - User accounts with email settings
- `items` - Inventory items with serial numbers
- `clients` - Client information
- `checkout_logs` - Order/checkout records
- `files` - Uploaded file metadata

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <token>
```

Tokens are returned on login/register and should be stored securely by the API consumer.

## 📧 Email Configuration

Users can configure email settings via the API to receive low-stock alerts:

1. Enable low stock alerts via `PATCH /api/auth/me` with `low_stock_alerts_enabled: true`
2. Set alert email address (recipient) via `alert_email` field
3. Set sender email address via `sender_email` field
4. Set Gmail App Password (for Gmail SMTP) via `mail_password` field

For Gmail, users need to:
1. Enable 2-Step Verification
2. Generate an App Password
3. Use the App Password in the email configuration via the API

## 🧪 Testing

### Run Tests
```bash
php artisan test
```

### Clear Dummy Data
```bash
php artisan clear-dummy-data
```

## 📦 Dependencies

- Laravel 12
- Firebase JWT 6.11
- DomPDF (for PDF generation)
- MySQL/SQLite

## 🚀 Deployment

1. Set `APP_ENV=production` in `.env`
2. Run `php artisan config:cache`
3. Run `php artisan route:cache`
4. Set up web server (Apache/Nginx) or use Laravel Forge
5. Ensure `storage/app/public` is writable and symlinked

## 📝 Environment Variables

### Backend (.env)
```env
APP_NAME="Inventory Management"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=inventory
DB_USERNAME=root
DB_PASSWORD=

JWT_SECRET=
JWT_TTL=60

FRONTEND_URL=http://localhost:5173
```

## 🐛 Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure `config/cors.php` includes your API consumer's origin.

### Database Connection
- Ensure MySQL is running
- Check database credentials in `.env`
- Verify database exists: `CREATE DATABASE inventory;`

### File Upload Issues
- Ensure `storage/app/public` is writable
- Run `php artisan storage:link` to create symlink
- Check file size limits in PHP configuration

## 📄 License

This project is proprietary software.

## 👥 Support

For issues or questions, please contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: January 2025
