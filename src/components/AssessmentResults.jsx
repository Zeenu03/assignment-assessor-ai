import React from 'react';
import './AssessmentResults.css';

function AssessmentResults({ assessment, onReset }) {
  const getScoreColor = (score, maxScore) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return '#28a745';
    if (percentage >= 60) return '#ffc107';
    return '#dc3545';
  };

  const getScorePercentage = (score, maxScore) => {
    return ((score / maxScore) * 100).toFixed(1);
  };

  return (
    <div className="assessment-results">
      <h2>Assessment Results</h2>
      <p className="subtitle">AI-Generated Evaluation and Feedback</p>

      <div className="student-info">
        <h3>{assessment.studentName}</h3>
        <p>Rubric: {assessment.rubricName}</p>
      </div>

      <div className="overall-score">
        <div className="score-circle" style={{ borderColor: getScoreColor(assessment.totalScore, assessment.totalMarks) }}>
          <div className="score-value">{assessment.totalScore}</div>
          <div className="score-max">/ {assessment.totalMarks}</div>
        </div>
        <div className="score-details">
          <h3>Overall Score</h3>
          <div className="percentage">{getScorePercentage(assessment.totalScore, assessment.totalMarks)}%</div>
          <div className="grade">{assessment.suggestedGrade}</div>
        </div>
      </div>

      <div className="criteria-results">
        <h3>Detailed Breakdown by Criteria</h3>
        {assessment.criteriaScores.map((criterion, index) => (
          <div key={index} className="criterion-result">
            <div className="criterion-header">
              <h4>{criterion.name}</h4>
              <div className="criterion-score" style={{ color: getScoreColor(criterion.score, criterion.maxPoints) }}>
                {criterion.score} / {criterion.maxPoints}
                <span className="percentage-badge">
                  {getScorePercentage(criterion.score, criterion.maxPoints)}%
                </span>
              </div>
            </div>
            
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ 
                  width: `${(criterion.score / criterion.maxPoints) * 100}%`,
                  backgroundColor: getScoreColor(criterion.score, criterion.maxPoints)
                }}
              ></div>
            </div>

            <div className="criterion-feedback">
              <h5>Feedback:</h5>
              <p>{criterion.feedback}</p>
            </div>

            {criterion.missingElements && criterion.missingElements.length > 0 && (
              <div className="missing-elements">
                <h5>⚠️ Missing/Incomplete Elements:</h5>
                <ul>
                  {criterion.missingElements.map((element, idx) => (
                    <li key={idx}>{element}</li>
                  ))}
                </ul>
              </div>
            )}

            {criterion.strengths && criterion.strengths.length > 0 && (
              <div className="strengths">
                <h5>✓ Strengths:</h5>
                <ul>
                  {criterion.strengths.map((strength, idx) => (
                    <li key={idx}>{strength}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="overall-feedback">
        <h3>Overall Feedback</h3>
        <p>{assessment.overallFeedback}</p>
      </div>

      {assessment.recommendations && assessment.recommendations.length > 0 && (
        <div className="recommendations">
          <h3>💡 Recommendations for Improvement</h3>
          <ul>
            {assessment.recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="actions">
        <button className="btn btn-primary" onClick={onReset}>
          Assess Another Assignment
        </button>
        <button className="btn btn-secondary" onClick={() => window.print()}>
          Print Results
        </button>
      </div>
    </div>
  );
}

export default AssessmentResults;
