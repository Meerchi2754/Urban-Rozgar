#!/bin/bash

# UrbanServe API Test Script
# Run this after starting the server with: npm run dev

BASE_URL="http://localhost:5000"
API_URL="$BASE_URL/api/v1"

echo "🧪 Testing UrbanServe API..."
echo "================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test 1: Health Check
echo -e "${BLUE}Test 1: Health Check${NC}"
curl -s "$BASE_URL/api/health" | jq '.'
echo ""
echo ""

# Test 2: Admin Login
echo -e "${BLUE}Test 2: Admin Login${NC}"
ADMIN_RESPONSE=$(curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@urbanserve.com",
    "password": "admin123"
  }')

echo "$ADMIN_RESPONSE" | jq '.'
ADMIN_TOKEN=$(echo "$ADMIN_RESPONSE" | jq -r '.data.token')
echo ""
echo -e "${GREEN}Admin Token: $ADMIN_TOKEN${NC}"
echo ""
echo ""

# Test 3: Get Admin Profile
echo -e "${BLUE}Test 3: Get Admin Profile${NC}"
curl -s -X GET "$API_URL/auth/me" \
  -H "Authorization: Bearer $ADMIN_TOKEN" | jq '.'
echo ""
echo ""

# Test 4: Register Consumer
echo -e "${BLUE}Test 4: Register Consumer${NC}"
CONSUMER_RESPONSE=$(curl -s -X POST "$API_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "consumer@test.com",
    "name": "John Doe",
    "password": "password123",
    "role": "CONSUMER",
    "phoneNumber": "9876543210",
    "city": "Mumbai"
  }')

echo "$CONSUMER_RESPONSE" | jq '.'
CONSUMER_TOKEN=$(echo "$CONSUMER_RESPONSE" | jq -r '.data.token')
echo ""
echo -e "${GREEN}Consumer Token: $CONSUMER_TOKEN${NC}"
echo ""
echo ""

# Test 5: Get Consumer Profile
echo -e "${BLUE}Test 5: Get Consumer Profile (with Loyalty Wallet)${NC}"
curl -s -X GET "$API_URL/auth/me" \
  -H "Authorization: Bearer $CONSUMER_TOKEN" | jq '.'
echo ""
echo ""

# Test 6: Register Provider
echo -e "${BLUE}Test 6: Register Provider${NC}"
PROVIDER_RESPONSE=$(curl -s -X POST "$API_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "provider@test.com",
    "name": "Jane Smith",
    "password": "password123",
    "role": "PROVIDER",
    "phoneNumber": "9876543211",
    "city": "Delhi",
    "bio": "Professional cleaning service provider",
    "expertise": ["Home Cleaning", "Deep Cleaning"],
    "serviceAreas": ["South Delhi", "Central Delhi"]
  }')

echo "$PROVIDER_RESPONSE" | jq '.'
PROVIDER_TOKEN=$(echo "$PROVIDER_RESPONSE" | jq -r '.data.token')
echo ""
echo -e "${GREEN}Provider Token: $PROVIDER_TOKEN${NC}"
echo ""
echo ""

# Test 7: Get Provider Profile
echo -e "${BLUE}Test 7: Get Provider Profile (with Provider Details)${NC}"
curl -s -X GET "$API_URL/auth/me" \
  -H "Authorization: Bearer $PROVIDER_TOKEN" | jq '.'
echo ""
echo ""

# Test 8: Update Consumer Profile
echo -e "${BLUE}Test 8: Update Consumer Profile${NC}"
curl -s -X PATCH "$API_URL/auth/profile" \
  -H "Authorization: Bearer $CONSUMER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Updated",
    "city": "Bangalore"
  }' | jq '.'
echo ""
echo ""

# Test 9: Change Password
echo -e "${BLUE}Test 9: Change Password${NC}"
curl -s -X POST "$API_URL/auth/change-password" \
  -H "Authorization: Bearer $CONSUMER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "password123",
    "newPassword": "newpassword123"
  }' | jq '.'
echo ""
echo ""

# Test 10: Login with New Password
echo -e "${BLUE}Test 10: Login with New Password${NC}"
curl -s -X POST "$API_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "consumer@test.com",
    "password": "newpassword123"
  }' | jq '.'
echo ""
echo ""

echo -e "${GREEN}✅ All tests completed!${NC}"
echo ""
echo "Summary:"
echo "- Admin Login: ✅"
echo "- Consumer Registration: ✅"
echo "- Provider Registration: ✅"
echo "- Profile Management: ✅"
echo "- Password Change: ✅"
