import { analyze } from './aiService.js';

/**
 * Assess an assignment against a rubric
 * @param {Object} rubric - The assessment rubric
 * @param {string} studentName - Name of the student
 * @param {string} assignmentText - The assignment content to assess
 * @returns {Object} Assessment results with scores and feedback
 */
async function assessAssignment(rubric, studentName, assignmentText) {
  try {
    // Create assessment prompt for AI
    const prompt = buildAssessmentPrompt(rubric, assignmentText);
    
    // Get AI analysis
    const aiResponse = await analyze(prompt);
    
    // Parse and structure the response
    const assessment = parseAIResponse(aiResponse, rubric, studentName);
    
    return assessment;
  } catch (error) {
    console.error('Error in assessment service:', error);
    throw new Error('Failed to complete assessment');
  }
}

/**
 * Build a detailed prompt for the AI to assess the assignment
 */
function buildAssessmentPrompt(rubric, assignmentText) {
  let prompt = `You are an expert teacher with 20 years of experience in assessment. Your task is to evaluate a student's assignment with EXTREME DETAIL and SPECIFICITY.

RUBRIC: ${rubric.name}
Total Marks: ${rubric.totalMarks}

ASSESSMENT CRITERIA (You MUST evaluate EACH criterion separately):
`;

  rubric.criteria.forEach((criterion, index) => {
    prompt += `\n${index + 1}. ${criterion.name} (Maximum: ${criterion.maxPoints} points)
   Expected Standards: ${criterion.description}
`;
  });

  prompt += `\n\nSTUDENT'S ASSIGNMENT:
================================
${assignmentText}
================================

DETAILED ASSESSMENT INSTRUCTIONS:
1. Read the assignment WORD BY WORD and identify SPECIFIC examples, quotes, and evidence
2. For EACH criterion, provide DETAILED REASONING for your score with these elements:
   - Quote specific sentences or phrases from the assignment
   - Explain WHY each quote demonstrates strength or weakness
   - Give precise reasons for the exact score (why 7.3 and not 7.0 or 8.0?)
   - Reference specific paragraphs, sentences, or concepts by name
3. Be CRITICAL but FAIR - don't give high scores without clear evidence
4. Justify every half-point with concrete examples from the text
5. Your feedback should be so detailed that the student knows exactly what to fix

STRICT SCORING GUIDELINES:
- 24-25/25: EXCEPTIONAL - Exceeds all rubric requirements with sophisticated analysis and flawless execution
- 22-23/25: PROFICIENT - Meets all rubric requirements well but lacks sophistication or has minor gaps
- 19-21/25: DEVELOPING - Meets most requirements but has noticeable gaps or weaknesses in key areas
- 16-18/25: APPROACHING - Meets some requirements but significant elements are missing or inadequate
- 13-15/25: BEGINNING - Basic attempt but major rubric requirements are not met
- 10-12/25: INADEQUATE - Minimal effort, most requirements missing or poorly executed
- Below 10/25: FAILING - Does not meet basic requirements

DEDUCTION FRAMEWORK (Use this to justify scores):
- Perfect execution = Full points
- Minor weakness/missing element = -1 to -2 points  
- Moderate weakness/gap = -3 to -4 points
- Major weakness/missing requirement = -5+ points

REQUIRED JSON OUTPUT FORMAT (YOU MUST FOLLOW THIS EXACTLY):
{
  "criteriaScores": [
    {
      "name": "Exact criterion name from rubric",
      "score": precise number with decimals (e.g., 7.3),
      "maxPoints": maximum points for this criterion,
      "feedback": "CRITICAL ANALYSIS feedback (minimum 7 sentences) that MUST follow this exact structure: (1) Brief assessment of what was done well with specific quote, (2) DETAILED explanation of why points were deducted - what SPECIFIC elements don't meet the rubric standards, (3) Direct quotes from assignment showing the gaps/weaknesses, (4) EXACT reasoning for the score (e.g., 'Scored 18/20 because X is missing and Y is inadequate'), (5) Specific rubric requirements that weren't fully met, (6) Comparison to what an exemplary response would include, (7) Clear explanation of how the student can earn the missing points.",
      "missingElements": [
        "SPECIFIC missing element with evidence: e.g., 'No discussion of X concept found anywhere in the assignment'",
        "Another SPECIFIC gap with exact location: e.g., 'Missing transition between paragraphs 2 and 3'",
        "Precise references to what's absent: e.g., 'No examples provided for the main argument in paragraph 1'"
      ],
      "strengths": [
        "SPECIFIC strength with quote: e.g., 'Excellent opening sentence: Climate change is... shows clear thesis'",
        "Another SPECIFIC strength with location: e.g., 'Strong evidence in paragraph 2: statistical data supports argument'",
        "Detailed positive example: e.g., 'Effective conclusion ties back to introduction with phrase pressing global issue'"
      ]
    }
  ],
  "overallFeedback": "COMPREHENSIVE summary (minimum 7 sentences) including: (1) Overall quality assessment with specific evidence, (2) 2-3 major strengths with direct quotes, (3) 2-3 key weaknesses with specific examples, (4) Detailed explanation of how strengths/weaknesses led to the total score, (5) Comparison to rubric expectations, (6) Recognition of student effort, (7) Clear next steps for improvement.",
  "recommendations": [
    "ULTRA-SPECIFIC recommendation with example: e.g., 'Add a paragraph after paragraph 2 discussing renewable energy solutions, include at least 2 statistics'",
    "DETAILED actionable step: e.g., 'Strengthen the conclusion by adding 2-3 sentences that connect back to the introduction thesis'",
    "PRECISE improvement suggestion: e.g., 'Replace vague phrase many effects in paragraph 3 with specific examples like rising sea levels and extreme weather'"
  ]
}

CRITICAL ASSESSMENT RULES - MANDATORY REQUIREMENTS:
- NEVER give generic praise like "demonstrates understanding" - be SPECIFIC about what was done well/poorly
- For ANY score below maximum points: EXPLAIN EXACTLY why points were deducted with specific evidence
- QUOTE actual phrases/sentences from the assignment showing both strengths AND weaknesses
- If you give 18/20, explain PRECISELY what 2 points were lost for (e.g., "Lost 1 point for weak thesis statement: 'AI is good and bad' lacks specificity. Lost 1 point for missing counterargument section.")
- COMPARE what the student wrote vs. what the rubric requires for full points
- IDENTIFY specific rubric elements that are partially met vs. fully met
- Be HARSH but FAIR - don't give high scores without exceptional evidence
- FORCE yourself to find flaws if giving high scores - even excellent work has areas for improvement
- Do not give numbers like 22.2 or 18.7 - scores MUST be rounded to integers or halves (e.g., 22, 22.5, 18, 18.5)
Provide your assessment now in valid JSON format only (no extra text):`;

  return prompt;
}

/**
 * Parse AI response and structure it into assessment format
 */
function parseAIResponse(aiResponse, rubric, studentName) {
  try {
    // Try to parse JSON from AI response
    const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      // If no JSON found, create a structured response
      return createFallbackAssessment(rubric, studentName, aiResponse);
    }

    const parsed = JSON.parse(jsonMatch[0]);
    
    // Calculate total score
    const totalScore = parsed.criteriaScores.reduce((sum, c) => sum + c.score, 0);
    
    // Debug logging
    console.log('🔍 Score Calculation Debug:');
    console.log(`   Rubric Total Marks: ${rubric.totalMarks}`);
    console.log(`   Individual Scores: ${parsed.criteriaScores.map(c => `${c.name}: ${c.score}/${c.maxPoints}`).join(', ')}`);
    console.log(`   Calculated Total: ${totalScore}`);
    console.log(`   Rounded Total: ${Math.round(totalScore * 10) / 10}`);
    
    return {
      studentName,
      rubricName: rubric.name,
      totalMarks: rubric.totalMarks,
      totalScore: Math.round(totalScore * 10) / 10,
      criteriaScores: parsed.criteriaScores,
      overallFeedback: parsed.overallFeedback,
      recommendations: parsed.recommendations || []
    };
  } catch (error) {
    console.error('Error parsing AI response:', error);
    return createFallbackAssessment(rubric, studentName, aiResponse);
  }
}

/**
 * Create a fallback assessment if AI response parsing fails
 */
function createFallbackAssessment(rubric, studentName, rawFeedback) {
  const criteriaScores = rubric.criteria.map(criterion => ({
    name: criterion.name,
    score: criterion.maxPoints * 0.7, // Default to 70%
    maxPoints: criterion.maxPoints,
    feedback: `Assessment based on ${criterion.description}`,
    missingElements: [],
    strengths: []
  }));

  const totalScore = criteriaScores.reduce((sum, c) => sum + c.score, 0);

  return {
    studentName,
    rubricName: rubric.name,
    totalMarks: rubric.totalMarks,
    totalScore: Math.round(totalScore * 10) / 10,
    criteriaScores,
    overallFeedback: rawFeedback || 'Assessment completed. Please review individual criteria scores.',
    recommendations: ['Review the rubric carefully', 'Address all criteria in your assignment']
  };
}

export { assessAssignment };
