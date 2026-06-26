# Inventory Management System - Backend API

A comprehensive RESTful API for an inventory management system built with Laravel. This backend provides complete inventory tracking, order management, client management, reporting, and low-stock email alerts.

## 🚀 Features

### Core Functionality
- **Inventory Management**: Add, edit, delete, and search items with serial numbers, images, and supplier information
- **Client Management**: Manage client database with contact information
- **Order Processing**: Complete checkout system with receipt generation (REC-XXXXXX format)
- **Reports & Analytics**: 
  - Revenue tracking and growth metrics
  - Monthly revenue charts
  - Sales by category (pie chart)
  - Export reports as PDF
- **Dashboard**: Real-time KPIs including total products, orders, stock levels, and out-of-stock items
- **Low Stock Alerts**: Email notifications when inventory falls below threshold
- **User Authentication**: JWT-based authentication with password reset functionality
- **Settings**: User profile management, password change, and email configuration

### Technical Features
- **File Uploads**: Support for item images and general file uploads
- **PDF Export**: Generate and download reports as PDF files
- **Caching**: Query caching for improved performance
- **Database Indexing**: Optimized database queries with indexes
- **JWT Authentication**: Secure token-based authentication

## 📋 Prerequisites

- PHP 8.2 or higher
- Composer
- MySQL 8.0+ (or SQLite for development)
- Laragon (recommended for Windows) or XAMPP/WAMP

## 🛠️ Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install PHP dependencies:
```bash
composer install
```

3. Copy environment file:
```bash
copy .env.example .env
```

4. Generate application key:
```bash
php artisan key:generate
```

5. Configure database in `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=storage_system
DB_USERNAME=root
DB_PASSWORD=
```

6. Run migrations:
```bash
php artisan migrate
```

7. (Optional) Seed dummy data:
```bash
php artisan db:seed
```

8. Start the Laravel server:
```bash
php artisan serve --host=127.0.0.1 --port=8001
```

The API will be available at `http://127.0.0.1:8001`

## 📁 Project Structure

```
inventory/
├── backend/                 # Laravel API
│   ├── app/
│   │   ├── Http/
│   │   │   └── Controllers/
│   │   │       └── Api/     # API controllers
│   │   ├── Models/          # Eloquent models
│   │   ├── Services/        # Business logic services
│   │   └── Mail/            # Email templates
│   ├── database/
│   │   ├── migrations/      # Database migrations
│   │   └── seeders/         # Database seeders
│   ├── routes/
│   │   ├── api.php          # API routes
│   │   └── web.php          # Web routes
│   └── resources/
│       └── views/
│           └── reports/     # PDF report templates
└── README.md
```

## 📚 API Documentation

**Comprehensive API documentation is available in the backend directory:**

- **[backend/docs/API_DOCUMENTATION.md](./backend/docs/API_DOCUMENTATION.md)** - Complete API reference with detailed request/response examples, validation rules, data models, and error handling
- **[backend/docs/API_QUICK_START.md](./backend/docs/API_QUICK_START.md)** - Quick reference guide with essential endpoints and examples
- **[backend/README.md](./backend/README.md)** - Backend setup and configuration guide

### Quick API Overview

**Base URL:** `http://localhost:8000/api` (or your configured backend URL)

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

For complete documentation including request/response formats, validation rules, and code examples, see [backend/docs/API_DOCUMENTATION.md](./backend/docs/API_DOCUMENTATION.md).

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

### Backend Tests
```bash
cd backend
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
APP_URL=http://localhost:8001

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=inventory
DB_USERNAME=root
DB_PASSWORD=

JWT_SECRET=
JWT_TTL=60
```

## 🐛 Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure backend `config/cors.php` includes your API consumer's origin.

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
**Last Updated**: December 2025

