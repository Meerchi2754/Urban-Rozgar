const axios = require('axios');

// Test data for adding a category with questions
const testData = {
  category: {
    name: "Home Cleaning",
    slug: "home-cleaning",
    icon: "🧹"
  },
  questions: {
    space: {
      step: "SPACE",
      type: "SINGLE_CHOICE",
      question: "What type of space needs cleaning?",
      options: [
        {
          optionId: "apartment",
          label: "Apartment",
          description: "1-3 bedroom apartment",
          order: 1
        },
        {
          optionId: "house",
          label: "House",
          description: "Independent house",
          order: 2
        },
        {
          optionId: "office",
          label: "Office",
          description: "Commercial office space",
          order: 3
        }
      ]
    },
    requirements: {
      step: "REQUIREMENTS",
      type: "MULTI_CHOICE",
      question: "What cleaning services do you need?",
      options: [
        {
          optionId: "deep-clean",
          label: "Deep Cleaning",
          description: "Thorough cleaning of all areas",
          order: 1
        },
        {
          optionId: "regular-clean",
          label: "Regular Cleaning",
          description: "Standard cleaning service",
          order: 2
        },
        {
          optionId: "carpet-clean",
          label: "Carpet Cleaning",
          description: "Professional carpet cleaning",
          order: 3
        }
      ]
    },
    history: {
      step: "HISTORY",
      type: "SINGLE_CHOICE",
      question: "How often do you usually get cleaning services?",
      options: [
        {
          optionId: "first-time",
          label: "First Time",
          description: "This is my first time",
          order: 1
        },
        {
          optionId: "monthly",
          label: "Monthly",
          description: "Once a month",
          order: 2
        },
        {
          optionId: "weekly",
          label: "Weekly",
          description: "Every week",
          order: 3
        }
      ]
    },
    outcome: {
      step: "OUTCOME",
      type: "TEXT",
      question: "Any specific requirements or areas of focus?"
    }
  }
};

async function testAddCategory() {
  try {
    console.log('Testing /subadmin/addcategory endpoint...');
    
    // You'll need to replace this with a valid JWT token for a SUB_ADMIN or ADMIN user
    const token = 'YOUR_JWT_TOKEN_HERE';
    
    const response = await axios.post('http://localhost:3000/api/v1/subadmin/addcategory', testData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Success!');
    console.log('Response:', JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.log('❌ Error:');
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.log('Error:', error.message);
    }
  }
}

// Uncomment the line below to run the test
// testAddCategory();

console.log('Test script created. To run:');
console.log('1. Replace YOUR_JWT_TOKEN_HERE with a valid SUB_ADMIN or ADMIN JWT token');
console.log('2. Uncomment the testAddCategory() call at the bottom');
console.log('3. Run: node test-subadmin-addcategory.js');