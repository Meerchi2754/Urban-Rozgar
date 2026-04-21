const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api/v1/subadmin';
const TOKEN = 'YOUR_JWT_TOKEN_HERE'; // Replace with valid SUB_ADMIN or ADMIN token

const headers = {
  'Authorization': `Bearer ${TOKEN}`,
  'Content-Type': 'application/json'
};

// Test data
const categoryId = 1; // Replace with actual category ID

const spaceQuestion = {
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
};

const requirementsQuestion = {
  step: "REQUIREMENTS",
  type: "MULTI_CHOICE",
  question: "What cleaning services do you need? (Select all that apply)",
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
};

const outcomeQuestion = {
  step: "OUTCOME",
  type: "TEXT",
  question: "Any specific requirements or areas of focus?"
};

const updatedSpaceQuestion = {
  type: "MULTI_CHOICE",
  question: "What types of spaces need cleaning? (Select all that apply)",
  options: [
    {
      optionId: "apartment",
      label: "Apartment",
      description: "1-3 bedroom apartment",
      icon: "🏢",
      order: 1
    },
    {
      optionId: "house",
      label: "House",
      description: "Independent house",
      icon: "🏠",
      order: 2
    },
    {
      optionId: "office",
      label: "Office",
      description: "Commercial office space",
      icon: "🏢",
      order: 3
    },
    {
      optionId: "villa",
      label: "Villa",
      description: "Large villa or mansion",
      icon: "🏰",
      order: 4
    }
  ]
};

// Test functions
async function testAddQuestion(questionData) {
  try {
    console.log(`\n📝 Adding ${questionData.step} question...`);
    const response = await axios.post(
      `${BASE_URL}/categories/${categoryId}/questions`,
      questionData,
      { headers }
    );
    console.log('✅ Success!');
    console.log('Response:', JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.log('❌ Error:');
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.log('Error:', error.message);
    }
    return null;
  }
}

async function testUpdateQuestion(step, updateData) {
  try {
    console.log(`\n✏️ Updating ${step} question...`);
    const response = await axios.put(
      `${BASE_URL}/categories/${categoryId}/questions/${step.toLowerCase()}`,
      updateData,
      { headers }
    );
    console.log('✅ Success!');
    console.log('Response:', JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.log('❌ Error:');
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.log('Error:', error.message);
    }
    return null;
  }
}

async function testDeleteQuestion(step) {
  try {
    console.log(`\n🗑️ Deleting ${step} question...`);
    const response = await axios.delete(
      `${BASE_URL}/categories/${categoryId}/questions/${step.toLowerCase()}`,
      { headers }
    );
    console.log('✅ Success!');
    console.log('Response:', JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.log('❌ Error:');
    if (error.response) {
      console.log('Status:', error.response.status);
      console.log('Data:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.log('Error:', error.message);
    }
    return null;
  }
}

async function runAllTests() {
  console.log('🚀 Starting Question Management Tests');
  console.log('=====================================');
  console.log(`Category ID: ${categoryId}`);
  console.log(`Base URL: ${BASE_URL}`);
  
  // Test 1: Add SPACE question
  await testAddQuestion(spaceQuestion);
  
  // Test 2: Add REQUIREMENTS question
  await testAddQuestion(requirementsQuestion);
  
  // Test 3: Add OUTCOME question (TEXT type)
  await testAddQuestion(outcomeQuestion);
  
  // Test 4: Update SPACE question
  await testUpdateQuestion('SPACE', updatedSpaceQuestion);
  
  // Test 5: Try to add duplicate question (should fail)
  console.log('\n⚠️ Testing duplicate question (should fail)...');
  await testAddQuestion(spaceQuestion);
  
  // Test 6: Delete OUTCOME question
  await testDeleteQuestion('OUTCOME');
  
  // Test 7: Try to delete non-existent question (should fail)
  console.log('\n⚠️ Testing delete non-existent question (should fail)...');
  await testDeleteQuestion('HISTORY');
  
  console.log('\n=====================================');
  console.log('✅ All tests completed!');
}

// Individual test functions for manual testing
async function testAddSpaceQuestion() {
  await testAddQuestion(spaceQuestion);
}

async function testAddRequirementsQuestion() {
  await testAddQuestion(requirementsQuestion);
}

async function testAddOutcomeQuestion() {
  await testAddQuestion(outcomeQuestion);
}

async function testUpdateSpaceQuestion() {
  await testUpdateQuestion('SPACE', updatedSpaceQuestion);
}

async function testDeleteOutcomeQuestion() {
  await testDeleteQuestion('OUTCOME');
}

// Uncomment the test you want to run:
// runAllTests();
// testAddSpaceQuestion();
// testAddRequirementsQuestion();
// testAddOutcomeQuestion();
// testUpdateSpaceQuestion();
// testDeleteOutcomeQuestion();

console.log('\n📋 Question Management Test Suite');
console.log('==================================');
console.log('Available test functions:');
console.log('1. runAllTests() - Run all tests in sequence');
console.log('2. testAddSpaceQuestion() - Add SPACE question');
console.log('3. testAddRequirementsQuestion() - Add REQUIREMENTS question');
console.log('4. testAddOutcomeQuestion() - Add OUTCOME question (TEXT type)');
console.log('5. testUpdateSpaceQuestion() - Update SPACE question');
console.log('6. testDeleteOutcomeQuestion() - Delete OUTCOME question');
console.log('\nTo run tests:');
console.log('1. Replace YOUR_JWT_TOKEN_HERE with a valid SUB_ADMIN or ADMIN token');
console.log('2. Replace categoryId with an actual category ID');
console.log('3. Uncomment one of the test function calls above');
console.log('4. Run: node test-question-management.js');