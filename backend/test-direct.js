import { assessAssignment } from './services/assessmentService.js';

const testRubric = {
  name: "Simple Test Rubric",
  totalMarks: 100,
  criteria: [
    { name: "Content Quality", description: "Quality of content", maxPoints: 50 },
    { name: "Writing Style", description: "Writing quality", maxPoints: 50 }
  ]
};

const testAssignment = "This is a simple test assignment for debugging purposes.";
const testStudent = "Debug Student";

console.log('🧪 Testing Assessment Service Directly');
console.log('=====================================');

assessAssignment(testRubric, testStudent, testAssignment)
  .then(result => {
    console.log('✅ SUCCESS - Assessment Result:');
    console.log(JSON.stringify(result, null, 2));
  })
  .catch(error => {
    console.log('❌ ERROR in Assessment Service:');
    console.log('Error message:', error.message);
    console.log('Error stack:', error.stack);
  });