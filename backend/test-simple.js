import axios from 'axios';
import process from 'process';

// Comprehensive Academic Essay Assessment Rubric
const sophisticatedRubric = {
  name: "Academic Research Essay Assessment",
  totalMarks: 100,
  criteria: [
    {
      name: "Thesis and Argument Development",
      description: "Clear, focused thesis statement with logical argument progression and strong supporting evidence. Must demonstrate critical thinking and original analysis.",
      maxPoints: 25
    },
    {
      name: "Research and Evidence Integration",
      description: "Effective use of credible sources, proper citation, synthesis of research, and evidence that directly supports arguments. Minimum 5 scholarly sources required.",
      maxPoints: 25
    },
    {
      name: "Organization and Structure",
      description: "Clear introduction with thesis, well-organized body paragraphs with topic sentences, smooth transitions, and effective conclusion that synthesizes key points.",
      maxPoints: 20
    },
    {
      name: "Critical Analysis and Depth",
      description: "Demonstrates deep understanding of topic, considers multiple perspectives, addresses counterarguments, and provides sophisticated analysis beyond surface-level discussion.",
      maxPoints: 20
    },
    {
      name: "Writing Quality and Academic Style",
      description: "Clear, precise language; proper grammar and mechanics; appropriate academic tone; varied sentence structure; professional presentation.",
      maxPoints: 10
    }
  ]
};

// Comprehensive assignment that meets most criteria
const comprehensiveAssignment = `
The Impact of Artificial Intelligence on Educational Equity: Bridging or Widening the Digital Divide

Introduction

The rapid integration of artificial intelligence (AI) in education has sparked intense debate about its potential to either democratize learning opportunities or exacerbate existing educational inequalities. While proponents argue that AI-powered educational tools can provide personalized learning experiences and reduce costs, critics contend that these technologies may widen the digital divide by favoring students with greater technological access and literacy. This essay argues that while AI has significant potential to enhance educational equity through personalized learning and cost reduction, its current implementation risks widening educational disparities unless deliberate measures are taken to ensure equitable access and culturally responsive design.

Theoretical Foundation and Current Context

Educational equity, as defined by Darling-Hammond (2010), encompasses both equality of access to resources and equality of opportunity to learn according to individual needs and circumstances. The integration of AI in education must be evaluated through this lens, considering not just technological capabilities but also systemic barriers that prevent equitable implementation. According to Reich and Mehta (2020), educational technologies often follow a pattern of "innovation rhetoric" that promises transformation but delivers benefits primarily to already-advantaged students.

The current landscape of AI in education includes adaptive learning platforms like Khan Academy's AI tutor, intelligent tutoring systems such as Carnegie Learning's MATHia, and automated assessment tools. However, research by Watters (2021) indicates that access to these technologies remains highly stratified by socioeconomic status, geographic location, and institutional resources.

Argument 1: AI's Potential for Democratizing Education

AI technologies offer unprecedented opportunities to personalize learning experiences in ways that traditional classroom instruction cannot match. Intelligent tutoring systems can adapt to individual learning paces, identify knowledge gaps, and provide targeted interventions (VanLehn, 2011). For instance, DreamBox's adaptive math platform adjusts problem difficulty in real-time based on student responses, potentially allowing students who traditionally struggle in one-size-fits-all environments to achieve mastery.

Furthermore, AI can reduce educational costs by automating certain instructional functions and providing scalable access to high-quality content. As noted by Luckin et al. (2016), AI-powered educational tools can potentially deliver expert-level instruction to underresourced schools that lack qualified teachers in specialized subjects. This democratization of expertise could theoretically level the playing field between well-funded and under-resourced educational institutions.

The potential for multilingual AI systems also presents opportunities for supporting English language learners and students from diverse linguistic backgrounds. Natural language processing capabilities can provide real-time translation and culturally relevant content adaptation, potentially addressing some barriers faced by non-native English speakers in traditional educational settings.

Argument 2: Risks of Exacerbating Educational Inequities

Despite these promising possibilities, the implementation of AI in education faces significant obstacles that may worsen existing inequalities. The digital divide remains a fundamental barrier, with the Federal Communications Commission (2021) reporting that approximately 15-17 million school-age children lack reliable internet access at home. This disparity became particularly evident during the COVID-19 pandemic when students without technological resources fell further behind their peers (Dorn et al., 2020).

Moreover, AI systems often embed biases present in their training data, potentially perpetuating discriminatory practices. Research by Benjamin (2019) demonstrates how algorithmic systems can reproduce and amplify racial, gender, and socioeconomic biases. In educational contexts, this could manifest as AI tutoring systems that provide different quality feedback based on student demographics or adaptive assessments that unfairly penalize students from non-dominant cultural backgrounds.

The commercialization of educational AI also raises concerns about equity. Companies developing these technologies primarily target affluent markets where return on investment is highest, potentially creating a two-tiered system where premium AI-enhanced education becomes available only to those who can afford it (Watters, 2021).

Counterargument Consideration and Synthesis

Critics of this analysis might argue that market forces will eventually drive down costs and increase access to AI educational tools, similar to how smartphones became widely accessible across socioeconomic groups. They might also contend that the benefits of AI in education are so significant that any temporary inequities are justified by long-term gains.

However, this market-driven approach fails to account for the cumulative nature of educational disadvantage. Students who lack early access to AI-enhanced learning may fall progressively further behind, making later interventions less effective. Additionally, the complexity of educational AI systems requires substantial technical infrastructure and support that many under-resourced schools cannot provide, suggesting that market mechanisms alone are insufficient to ensure equitable access.

A more nuanced approach recognizes that AI's impact on educational equity is not predetermined but depends critically on policy decisions, implementation strategies, and ongoing monitoring of outcomes. The key lies not in rejecting AI technologies but in deliberately designing and deploying them with equity as a central consideration.

Recommendations for Equitable AI Implementation

To realize AI's potential for enhancing rather than undermining educational equity, several strategic approaches are necessary. First, public investment in digital infrastructure must ensure universal access to reliable internet and devices. Second, AI systems must be designed with diverse stakeholders and undergo rigorous bias testing before deployment. Third, teacher professional development must include AI literacy to ensure educators can effectively integrate these tools while maintaining pedagogical judgment.

Additionally, policy frameworks must mandate equity impact assessments for educational AI tools and provide ongoing monitoring of their effects on different student populations. Open-source AI educational tools should be prioritized to prevent the creation of proprietary systems that exclude under-resourced institutions.

Conclusion

The integration of artificial intelligence in education stands at a critical juncture where its trajectory toward either enhancing or undermining educational equity remains undetermined. While AI technologies offer remarkable potential for personalizing learning and democratizing access to high-quality educational resources, their current implementation patterns suggest a significant risk of exacerbating existing inequalities. The path forward requires deliberate policy interventions, equitable design principles, and sustained commitment to monitoring outcomes across diverse student populations. Only through such intentional efforts can AI fulfill its promise of creating more equitable educational opportunities for all students, regardless of their socioeconomic background, geographic location, or cultural identity. The stakes of these decisions extend far beyond individual student outcomes to encompass the fundamental question of whether emerging technologies will serve to build more just and equitable societies or further entrench existing disparities.

References:
Benjamin, R. (2019). Race after technology: Abolitionist tools for the new Jim Code. Polity Press.
Darling-Hammond, L. (2010). The flat world and education: How America's commitment to equity will determine our future. Teachers College Press.
Dorn, E., Hancock, B., Sarakatsannis, J., & Viruleg, E. (2020). COVID-19 and learning loss—disparities grow and students need help. McKinsey & Company.
Federal Communications Commission. (2021). Broadband availability and access report. FCC.
Luckin, R., Holmes, W., Griffiths, M., & Forcier, L. B. (2016). Intelligence unleashed: An argument for AI in education. Pearson.
Reich, J., & Mehta, J. (2020). Failure to disrupt: Why technology alone can't transform education. Harvard University Press.
VanLehn, K. (2011). The relative effectiveness of human tutoring, intelligent tutoring systems, and other tutoring systems. Educational Psychologist, 46(4), 197-221.
Watters, A. (2021). Teaching machines: The history of personalized learning. MIT Press.
`;

// Deliberately incomplete assignment missing key elements
const incompleteAssignment = `
The Impact of AI on Education

Introduction

Artificial intelligence is becoming more common in schools. Some people think it's good and others think it's bad. This essay will discuss AI in education.

Benefits of AI

AI can help students learn better. It can make learning more personal for each student. AI tutoring systems can help students who need extra help. They can practice problems until they understand.

AI is also cheaper than hiring more teachers. Schools don't have enough money so AI can help save costs. Many schools are already using AI tools like Khan Academy.

Problems with AI

Not all students have computers or internet at home. This means some students can't use AI tools. During COVID, many students fell behind because they couldn't do online school.

AI might also be biased against certain groups of students. If the AI was trained on data that has bias, it could treat students unfairly.

Some people are worried that AI will replace teachers completely, but teachers do more than just teach facts.

Conclusion

AI in education has both good and bad aspects. It can help personalize learning but might make inequality worse. Schools need to be careful about how they use AI.
`;

async function testAPI() {
  const API_BASE = 'http://localhost:5000';
  
  console.log('🧪 Starting Sophisticated AI Assessment Test');
  console.log('=' .repeat(70));
  
  try {
    // Test 1: Health Check
    console.log('1️⃣ Testing Health Check...');
    const healthResponse = await axios.get(`${API_BASE}/api/health`);
    console.log('✅ Health Check:', healthResponse.data.message);
    
    // Test 2: Comprehensive Assignment Assessment
    console.log('\n2️⃣ Testing COMPREHENSIVE Assignment (Should Score High)...');
    console.log('📝 Rubric:', sophisticatedRubric.name);
    console.log('📄 Assignment length:', comprehensiveAssignment.length, 'characters');
    console.log('🎯 Expected: High scores with detailed positive feedback');
    
    const comprehensiveResponse = await axios.post(`${API_BASE}/api/assess`, {
      rubric: sophisticatedRubric,
      studentName: "Excellent Student",
      assignmentText: comprehensiveAssignment
    });
    
    console.log('\n✅ COMPREHENSIVE Assignment Results:');
    console.log('Student:', comprehensiveResponse.data.studentName);
    console.log('Total Score:', `${comprehensiveResponse.data.totalScore}/${comprehensiveResponse.data.totalMarks}`, 
                `(${Math.round((comprehensiveResponse.data.totalScore/comprehensiveResponse.data.totalMarks)*100)}%)`);
    
    // Show COMPLETE response for analysis
    console.log('\n📄 COMPLETE COMPREHENSIVE RESPONSE:');
    console.log('=' .repeat(80));
    console.log(JSON.stringify(comprehensiveResponse.data, null, 2));
    console.log('=' .repeat(80));
    
    // Show detailed criteria breakdown
    console.log('\n📊 Detailed Criteria Breakdown:');
    comprehensiveResponse.data.criteriaScores.forEach(criteria => {
      const percentage = Math.round((criteria.score/criteria.maxPoints)*100);
      console.log(`\n  📌 ${criteria.name}: ${criteria.score}/${criteria.maxPoints} (${percentage}%)`);
      console.log(`     FULL Feedback:`);
      console.log(`     ${criteria.feedback}`);
      if (criteria.strengths && criteria.strengths.length > 0) {
        console.log(`     💪 Strengths:`);
        criteria.strengths.forEach((strength, index) => {
          console.log(`       ${index + 1}. ${strength}`);
        });
      }
      if (criteria.missingElements && criteria.missingElements.length > 0) {
        console.log(`     ❌ Missing Elements:`);
        criteria.missingElements.forEach((missing, index) => {
          console.log(`       ${index + 1}. ${missing}`);
        });
      }
    });
    
    // Test 3: Incomplete Assignment Assessment  
    console.log('\n\n3️⃣ Testing INCOMPLETE Assignment (Should Score Low)...');
    console.log('📄 Assignment length:', incompleteAssignment.length, 'characters');
    console.log('🎯 Expected: Lower scores with specific missing elements identified');
    
    const incompleteResponse = await axios.post(`${API_BASE}/api/assess`, {
      rubric: sophisticatedRubric,
      studentName: "Struggling Student", 
      assignmentText: incompleteAssignment
    });
    
    console.log('\n✅ INCOMPLETE Assignment Results:');
    console.log('Student:', incompleteResponse.data.studentName);
    console.log('Total Score:', `${incompleteResponse.data.totalScore}/${incompleteResponse.data.totalMarks}`,
                `(${Math.round((incompleteResponse.data.totalScore/incompleteResponse.data.totalMarks)*100)}%)`);
    
    // Show COMPLETE response for analysis
    console.log('\n📄 COMPLETE INCOMPLETE RESPONSE:');
    console.log('=' .repeat(80));
    console.log(JSON.stringify(incompleteResponse.data, null, 2));
    console.log('=' .repeat(80));
    
    console.log('\n📊 Detailed Criteria Breakdown:');
    incompleteResponse.data.criteriaScores.forEach(criteria => {
      const percentage = Math.round((criteria.score/criteria.maxPoints)*100);
      console.log(`\n  📌 ${criteria.name}: ${criteria.score}/${criteria.maxPoints} (${percentage}%)`);
      console.log(`     FULL Feedback:`);
      console.log(`     ${criteria.feedback}`);
      if (criteria.strengths && criteria.strengths.length > 0) {
        console.log(`     💪 Strengths:`);
        criteria.strengths.forEach((strength, index) => {
          console.log(`       ${index + 1}. ${strength}`);
        });
      }
      if (criteria.missingElements && criteria.missingElements.length > 0) {
        console.log(`     ❌ Missing Elements:`);
        criteria.missingElements.forEach((missing, index) => {
          console.log(`       ${index + 1}. ${missing}`);
        });
      }
    });
    
    // Comparison Analysis
    console.log('\n\n📈 COMPARATIVE ANALYSIS:');
    console.log('=' .repeat(50));
    const scoreDiff = comprehensiveResponse.data.totalScore - incompleteResponse.data.totalScore;
    console.log(`Score Difference: ${scoreDiff.toFixed(1)} points`);
    console.log(`Comprehensive Assignment: ${Math.round((comprehensiveResponse.data.totalScore/comprehensiveResponse.data.totalMarks)*100)}%`);
    console.log(`Incomplete Assignment: ${Math.round((incompleteResponse.data.totalScore/incompleteResponse.data.totalMarks)*100)}%`);
    
    // Test AI's ability to distinguish quality
    if (scoreDiff > 20) {
      console.log('✅ AI Successfully Distinguished Quality Levels! 🎯');
    } else {
      console.log('⚠️  AI May Need Adjustment - Score Difference Too Small');
    }
    
  } catch (error) {
    console.error('❌ TEST FAILED:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
    process.exit(1);
  }
}

// Run the test
testAPI();