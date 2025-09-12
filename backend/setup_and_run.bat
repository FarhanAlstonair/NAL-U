@echo off
echo Setting up Django backend with MySQL...

REM Check if XAMPP MySQL is running
echo Make sure XAMPP MySQL is running!
echo.

REM Create database
echo Creating database...
mysql -u root -p < create_database.sql

REM Install dependencies
echo Installing Python dependencies...
pip install -r requirements.txt

REM Create database and run migrations
echo Running migrations...
python manage.py makemigrations
python manage.py migrate

REM Start development server
echo.
echo Starting Django server on http://127.0.0.1:8000
python manage.py runserver