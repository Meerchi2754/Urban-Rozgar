@echo off
REM UrbanServe API Test Script for Windows
REM Run this after starting the server with: npm run dev

set BASE_URL=http://localhost:5000
set API_URL=%BASE_URL%/api/v1

echo Testing UrbanServe API...
echo ================================
echo.

REM Test 1: Health Check
echo Test 1: Health Check
curl -s "%BASE_URL%/api/health"
echo.
echo.

REM Test 2: Admin Login
echo Test 2: Admin Login
curl -s -X POST "%API_URL%/auth/login" -H "Content-Type: application/json" -d "{\"email\": \"admin@urbanserve.com\", \"password\": \"admin123\"}"
echo.
echo.

REM Test 3: Register Consumer
echo Test 3: Register Consumer
curl -s -X POST "%API_URL%/auth/register" -H "Content-Type: application/json" -d "{\"email\": \"consumer@test.com\", \"name\": \"John Doe\", \"password\": \"password123\", \"role\": \"CONSUMER\", \"phoneNumber\": \"9876543210\", \"city\": \"Mumbai\"}"
echo.
echo.

REM Test 4: Register Provider
echo Test 4: Register Provider
curl -s -X POST "%API_URL%/auth/register" -H "Content-Type: application/json" -d "{\"email\": \"provider@test.com\", \"name\": \"Jane Smith\", \"password\": \"password123\", \"role\": \"PROVIDER\", \"phoneNumber\": \"9876543211\", \"city\": \"Delhi\", \"bio\": \"Professional cleaning service\", \"expertise\": [\"Home Cleaning\"], \"serviceAreas\": [\"South Delhi\"]}"
echo.
echo.

echo All tests completed!
echo.
echo Note: Copy the token from responses to test authenticated endpoints
echo Example: curl -H "Authorization: Bearer YOUR_TOKEN" %API_URL%/auth/me
pause
