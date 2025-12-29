const axios = require('axios');

async function testAPI() {
  try {
    console.log('🧪 Testing DSA Buddy Backend API...\n');

    // Test health endpoint
    console.log('1️⃣ Testing health endpoint...');
    const healthResponse = await axios.get('http://localhost:3001/health');
    console.log('✅ Health check passed:', healthResponse.data);
    console.log('');

    // Test solve endpoint
    console.log('2️⃣ Testing solve endpoint...');
    const solveResponse = await axios.post('http://localhost:3001/solve', {
      problem: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
      title: "Two Sum",
      platform: "leetcode",
      action: "analyze"
    });
    
    console.log('✅ Solve endpoint response:');
    console.log('📝 Summary:', solveResponse.data.summary);
    console.log('💡 Hints:', solveResponse.data.hints);
    console.log('🎥 Videos count:', solveResponse.data.videos?.length || 0);
    console.log('');

    console.log('🎉 All tests passed! Backend is working correctly.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

testAPI();