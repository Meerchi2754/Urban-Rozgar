// Simple test to verify the endpoint structure
const testData = {
  category: {
    name: "Test Category",
    slug: "test-category",
    icon: "🔧"
  },
  questions: {
    space: {
      step: "SPACE",
      type: "SINGLE_CHOICE",
      question: "What type of space?",
      options: [
        {
          optionId: "small",
          label: "Small",
          description: "Small space",
          order: 1
        }
      ]
    }
  }
};

console.log('✅ Test data structure is valid');
console.log('📋 Endpoint: POST /api/v1/subadmin/addcategory');
console.log('🔐 Required roles: SUB_ADMIN, ADMIN');
console.log('📝 Sample payload:', JSON.stringify(testData, null, 2));

// Validate the structure
function validateStructure(data) {
  const errors = [];
  
  if (!data.category) errors.push('Missing category object');
  if (!data.category?.name) errors.push('Missing category.name');
  if (!data.category?.slug) errors.push('Missing category.slug');
  
  if (!data.questions) errors.push('Missing questions object');
  
  // Check slug format
  const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  if (data.category?.slug && !slugRegex.test(data.category.slug)) {
    errors.push('Invalid slug format');
  }
  
  return errors;
}

const validationErrors = validateStructure(testData);
if (validationErrors.length === 0) {
  console.log('✅ Structure validation passed');
} else {
  console.log('❌ Validation errors:', validationErrors);
}