@echo off
echo Updating database with all ListingForm fields...
cd /d "%~dp0"
python manage.py makemigrations
python manage.py migrate
echo Database updated successfully!
echo All ListingForm fields are now stored in the database.
pause