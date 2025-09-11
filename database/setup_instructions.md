# Database Setup Instructions

## Step 1: Create Database via XAMPP Control Panel
1. Start XAMPP and ensure MySQL is running
2. Open phpMyAdmin (http://localhost/phpmyadmin)
3. Click "SQL" tab
4. Copy and paste the contents of `create_database.sql`
5. Click "Go" to execute

## Step 2: Alternative - Command Line Setup
If you have MySQL in PATH, run:
```cmd
mysql -u root -p < database/create_database.sql
```

## Database Schema Created:
- Database: `NAL-DATABASE`
- Table: `properties` with all form fields
- JSON columns for arrays (specifications, features, documents, etc.)
- Proper indexing and constraints

## Backend Updated:
- Database connection updated to `NAL-DATABASE`
- API endpoints updated for new schema
- Form validation aligned with database fields