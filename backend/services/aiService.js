import axios from 'axios';
import dotenv from 'dotenv';
import process from 'process';

dotenv.config();

const HUGGINGFACE_API_KEY = process.env.HUGGINGFACE_API_KEY;
const USE_MOCK = process.env.USE_MOCK === 'false';

// Mistral model
const MISTRAL_MODEL = 'mistralai/Mistral-7B-Instruct-v0.3';

/**
 * Main AI service interface
 */
async function analyze(prompt) {
  if (USE_MOCK) {
    console.log('⚠️ Using Mock AI service');
    return analyzeWithMock(prompt);
  }
  
  if (!HUGGINGFACE_API_KEY) {
    console.log('❌ No Hugging Face API key found. Using Mock service.');
    return analyzeWithMock(prompt);
  }
  
  console.log('🤖 Using Hugging Face AI (Free Inference API)');
  return analyzeWithHuggingFace(prompt);
}

/**
 * Hugging Face Analysis (FREE)
 */
async function analyzeWithHuggingFace(prompt) {
  try {
    const modelToUse = MISTRAL_MODEL;
    console.log(`📡 Model: ${modelToUse}`);
    
    const response = await axios({
      method: 'POST',
      url: `https://api-inference.huggingface.co/models/${modelToUse}`,
      headers: {
        'Authorization': `Bearer ${HUGGINGFACE_API_KEY}`,
        'Content-Type': 'application/json'
      },
      data: {
        inputs: prompt,
        parameters: {
          max_new_tokens: 2000,
          temperature: 0.4,
          top_p: 0.95,
          do_sample: true
        },
        options: {
          wait_for_model: true
        }
      },
      timeout: 120000
    });

    console.log('✅ Response received');

    let result;
    if (Array.isArray(response.data)) {
      result = response.data[0]?.generated_text || JSON.stringify(response.data[0]);
    } else if (response.data?.generated_text) {
      result = response.data.generated_text;
    } else if (typeof response.data === 'string') {
      result = response.data;
    } else {
      result = JSON.stringify(response.data);
    }

    return result;
  } catch (error) {
    console.error('❌ Hugging Face API error:', error.response?.data || error.message);
    
    if (error.response?.status === 503) {
      throw new Error('Model is loading. Please wait 20-30 seconds and try again.');
    }
    
    throw new Error(`Hugging Face API failed: ${error.response?.data?.error || error.message}`);
  }
}

/**
 * Mock AI Service
 */
async function analyzeWithMock(prompt) {
  await new Promise(resolve => setTimeout(resolve, 1500));

  const criteriaMatches = prompt.match(/\d+\.\s+([^(]+)\s+\((?:Maximum:\s+)?(\d+)\s+points\)/g) || [];
  
  const criteriaScores = criteriaMatches.map(match => {
    const nameMatch = match.match(/\d+\.\s+([^(]+)/);
    const pointsMatch = match.match(/\((?:Maximum:\s+)?(\d+)\s+points\)/);
    
    const name = nameMatch ? nameMatch[1].trim() : 'Criterion';
    const maxPoints = pointsMatch ? parseInt(pointsMatch[1]) : 10;
    const score = Math.round((0.7 + Math.random() * 0.25) * maxPoints * 10) / 10;
    
    return {
      name,
      score,
      maxPoints,
      feedback: `The student demonstrates ${score >= maxPoints * 0.85 ? 'strong' : 'adequate'} understanding of ${name.toLowerCase()}. ${
        score >= maxPoints * 0.85 
          ? 'Well-developed ideas with clear examples.' 
          : 'Some areas could benefit from further development and more specific examples.'
      }`,
      missingElements: score < maxPoints * 0.85 ? [
        'Could provide more specific examples',
        'Some concepts need clearer explanation'
      ] : [],
      strengths: [
        'Clear understanding of key concepts',
        score >= maxPoints * 0.85 ? 'Excellent use of supporting evidence' : 'Good effort in addressing the topic'
      ]
    };
  });

  const mockResponse = {
    criteriaScores,
    overallFeedback: 'This assignment demonstrates a good understanding of the subject matter. The student has addressed most of the key requirements outlined in the rubric. There are areas that could be strengthened with more detailed analysis and additional supporting evidence. The work shows promise and with the recommended improvements, could achieve a higher grade.',
    recommendations: [
      'Expand on key arguments with more detailed analysis',
      'Include more specific examples to support main points',
      'Review the rubric criteria to ensure all elements are thoroughly addressed',
      'Consider adding a stronger conclusion that ties all points together'
    ],
    suggestedGrade: 'B+'
  };

  return JSON.stringify(mockResponse, null, 2);
}

export { analyze };
