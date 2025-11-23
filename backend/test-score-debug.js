import axios from 'axios';

const testRubric = {
  name: "Test Rubric",
  totalMarks: 100,
  criteria: [
    { name: "Criterion 1", description: "Test 1", maxPoints: 25 },
    { name: "Criterion 2", description: "Test 2", maxPoints: 25 },
    { name: "Criterion 3", description: "Test 3", maxPoints: 20 },
    { name: "Criterion 4", description: "Test 4", maxPoints: 20 },
    { name: "Criterion 5", description: "Test 5", maxPoints: 10 }
  ]
};

const testAssignment = "This is a test assignment.";

async function testScoreCalculation() {
  try {
    const response = await axios.post('http://localhost:5000/api/assess', {
      rubric: testRubric,
      studentName: "Test Student",
      assignmentText: testAssignment
    });

    const assessment = response.data;
    
    console.log('\n=== SCORE DEBUG ANALYSIS ===');
    console.log(`Rubric Total Marks: ${assessment.totalMarks}`);
    console.log(`Calculated Total Score: ${assessment.totalScore}`);
    
    let calculatedSum = 0;
    console.log('\n=== INDIVIDUAL SCORES ===');
    assessment.criteriaScores.forEach((criterion, index) => {
      console.log(`${index + 1}. ${criterion.name}: ${criterion.score}/${criterion.maxPoints} (${((criterion.score/criterion.maxPoints)*100).toFixed(1)}%)`);
      calculatedSum += criterion.score;
    });
    
    console.log(`\n=== VERIFICATION ===`);
    console.log(`Sum of individual scores: ${calculatedSum}`);
    console.log(`Assessment.totalScore: ${assessment.totalScore}`);
    console.log(`Assessment.totalMarks: ${assessment.totalMarks}`);
    console.log(`Overall percentage: ${((assessment.totalScore/assessment.totalMarks)*100).toFixed(1)}%`);
    
    if (Math.abs(calculatedSum - assessment.totalScore) > 0.1) {
      console.log(`⚠️  MISMATCH: Sum (${calculatedSum}) != TotalScore (${assessment.totalScore})`);
    } else {
      console.log(`✅ Scores match correctly`);
    }

  } catch (error) {
    console.error('Test failed:', error.response?.data || error.message);
  }
}

testScoreCalculation();