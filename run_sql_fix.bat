@echo off
echo Running SQL fix for cascade deletion...
"C:\Program Files\MySQL\MySQL Server 5.5\bin\mysql.exe" -u root -p nal < database_cascade_fix.sql
pause