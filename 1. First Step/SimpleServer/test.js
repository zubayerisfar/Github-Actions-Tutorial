// Simple test file for CI/CD testing
const http = require('http');

console.log('Running tests...\n');

// Test 1: Check if module loads without errors
try {
  const server = require('./index.js');
  console.log('✓ Test 1 passed: Module loads successfully');
} catch (error) {
  console.error('✗ Test 1 failed: Module failed to load');
  console.error(error);
  process.exit(1);
}

// Test 2: Basic math check
const result = 2 + 2;
if (result === 4) {
  console.log('✓ Test 2 passed: Basic math works correctly');
} else {
  console.error('✗ Test 2 failed: Basic math is broken');
  process.exit(1);
}

// Test 3: String validation
const testString = 'GitHub Actions';
if (testString.includes('GitHub')) {
  console.log('✓ Test 3 passed: String validation works correctly');
} else {
  console.error('✗ Test 3 failed: String validation failed');
  process.exit(1);
}

console.log('\nAll tests passed! ✓');
process.exit(0);
