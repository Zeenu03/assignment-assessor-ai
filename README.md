# GenAI-Powered Assignment Assessment System

**Intelligent Assignment Evaluation for Large Classes at IIT Gandhinagar**

An AI-powered web application that automates assignment grading with detailed, consistent feedback while maintaining assessment fairness. Designed to solve the assessment equity problem in large university courses (100-200+ students) where single instructors rely on multiple TAs, leading to inconsistent grading standards.

---

## Table of Contents

- [Problem Statement](#problem-statement)
- [Key Features](#key-features)
- [System Architecture](#system-architecture)
- [Technology Stack](#technology-stack)
- [Installation & Setup](#installation--setup)
- [Usage Guide](#usage-guide)
- [How It Works](#how-it-works)
- [Sociotechnical Considerations](#sociotechnical-considerations)
- [Future Enhancements](#future-enhancements)
- [License](#license)

---

## Problem Statement

### The Challenge at IIT Gandhinagar

Popular courses at IIT GN often enroll 100-200+ students but are allocated only one faculty instructor. This creates assessment bottlenecks where:

1. **Inconsistent Grading**: Multiple TAs interpret rubric criteria differently, leading to arbitrary score variations (Student A gets 18/25 from TA-1, Student B gets 22/25 from TA-2 for equivalent work)
2. **Delayed Feedback**: Students wait 2-3 weeks for generic comments that offer little guidance for improvement
3. **Instructor Overload**: Faculty face impossible workloads—either sacrifice personal time, reduce assignment frequency, or accept inconsistent TA grading
4. **Assessment Inequity**: International students and non-native English speakers face implicit linguistic biases from undertrained TAs

### Specific Pain Points for Programming Assignments

For coding assignments, instructors must manually:
- Verify code logic and identify algorithmic flaws
- Test edge cases and boundary conditions
- Evaluate time/space complexity without running programs
- Assess code quality, design patterns, and best practices

This process consumes **15-20 minutes per assignment**, totaling **37.5 hours** for 150 students.

---

## Key Features

### For Instructors

- **Flexible Rubric Creation**
  - Simple Mode: Single holistic criterion for integrated evaluation
  - Advanced Mode: Multi-criterion rubrics with independent scoring dimensions
  - Dynamic criterion management (add/remove as needed)

- **Multi-Format Submission Support**
  - Text paste for quick submissions
  - PDF upload (up to 10MB) with automated text extraction

- **Time Efficiency**
  - **85-90% reduction** in grading time
  - Same-day assessment turnaround
  - Batch processing capability

### For Students

- **Consistent Evaluation**
  - Same rubric interpretation for all submissions
  - Elimination of inter-rater reliability issues
  - Fair comparison across cohorts

- **Detailed, Actionable Feedback**
  - Evidence-based scoring with direct quotes from work
  - Criterion-by-criterion breakdown with visual indicators
  - Specific identification of strengths and missing elements
  - Actionable recommendations for improvement

- **Transparent Assessment**
  - Clear explanation of why points were awarded/deducted
  - Precision reasoning (why 7.5 and not 8.0?)
  - Paragraph-level references to student work

### AI-Powered Analysis

- **Sophisticated Prompt Engineering**
  - Instructs AI to quote specific passages
  - Requires justification for every point deduction
  - Enforces structured feedback format (7+ sentences per criterion)
  - Identifies missing rubric elements by section reference

- **Quality Assurance**
  - Scoring guidelines mapping point ranges to performance levels
  - Deduction framework for transparent score calculation
  - Mandatory evidence from student work (no generic feedback)

---

## System Architecture

### Three-Stage Workflow

```
┌─────────────────────┐      ┌──────────────────────┐      ┌─────────────────────┐
│  1. Create Rubric   │ ---> │ 2. Submit Assignment │ ---> │  3. View Results    │
│                     │      │                      │      │                     │
│ • Name & Total Pts  │      │ • Student Name       │      │ • Overall Score     │
│ • Simple/Advanced   │      │ • Text/PDF Input     │      │ • Criterion Scores  │
│ • Define Criteria   │      │ • Validation         │      │ • Detailed Feedback │
└─────────────────────┘      └──────────────────────┘      └─────────────────────┘
```

### Backend Architecture

```
Client (React)
    ↓
Express.js API Server
    ↓
┌────────────────────────────────┐
│  Assessment Service            │
│  • buildAssessmentPrompt()     │
│  • parseAIResponse()           │
└────────────────────────────────┘
    ↓
┌────────────────────────────────┐
│  AI Service                    │
│  • Hugging Face API Integration│
│  • Mistral-7B-Instruct         │
│  • Mock Service (Fallback)     │
└────────────────────────────────┘
```

---

## Technology Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **Vite** - Fast build tool and dev server
- **Axios** - HTTP client for API requests
- **CSS3** - Custom styling with responsive design

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Multer** - Multipart form data handling for file uploads
- **unpdf** - PDF text extraction library
- **dotenv** - Environment variable management

### AI/ML
- **Hugging Face Inference API** - Free AI model hosting
- **Mistral-7B-Instruct-v0.3** - Open-source language model
- **Prompt Engineering** - Custom instruction templates for assessment

### Utilities
- **CORS** - Cross-origin resource sharing
- **File System (fs)** - File operations and cleanup

---

## Installation & Setup

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Hugging Face API Key** (free tier available)

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd myapp
```

### Step 2: Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd backend
npm install
```

### Step 3: Environment Configuration

Create a `.env` file in the `backend/` directory:

```env
# Hugging Face API Configuration
HUGGINGFACE_API_KEY=your_huggingface_api_key_here

# Server Configuration
PORT=5000
NODE_ENV=development

# Mock Mode (set to 'true' to use mock AI, 'false' for real API)
USE_MOCK=false
```

**Get your Hugging Face API key:**
1. Sign up at [huggingface.co](https://huggingface.co/)
2. Go to Settings → Access Tokens
3. Create a new token with "read" permissions
4. Copy and paste into `.env` file

### Step 4: Start the Application

**Terminal 1 - Backend Server:**
```bash
cd backend
node server.js
```
Server runs on `http://localhost:5000`

**Terminal 2 - Frontend Dev Server:**
```bash
npm run dev
```
Frontend runs on `http://localhost:5173`

### Step 5: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

---

## Usage Guide

### Step 1: Create a Rubric

1. Navigate to the **"Create Rubric"** tab
2. Enter a descriptive rubric name (e.g., "Essay Writing Assessment")
3. Set total marks (e.g., 100)
4. Choose mode:
   - **Simple Mode**: Single criterion with comprehensive description
   - **Advanced Mode**: Multiple criteria with individual point allocations

**Example Advanced Rubric:**
```
Rubric Name: Research Paper Evaluation
Total Marks: 100

Criteria:
1. Thesis Clarity (25 points)
   - Clear, arguable thesis statement in introduction
   - Consistent focus throughout paper

2. Evidence & Support (30 points)
   - Multiple credible sources cited
   - Effective integration of evidence

3. Critical Analysis (25 points)
   - Original insights and interpretation
   - Addresses counterarguments

4. Writing Quality (20 points)
   - Clear organization and transitions
   - Proper grammar and academic tone
```

5. Click **"Create Rubric"** to proceed

### Step 2: Submit an Assignment

1. Navigate to the **"Submit Assignment"** tab (automatically opens after rubric creation)
2. Enter the student's name
3. Choose submission method:
   - **📝 Paste Text**: Copy-paste assignment content directly
   - **📄 Upload PDF**: Select a PDF file (max 10MB)
4. Click **"Submit for Assessment"**
5. Wait for AI processing (typically 10-30 seconds)

### Step 3: Review Results

The results page displays:

- **Overall Score Circle**: Total score with percentage and color coding
  - Green (80%+): Excellent
  - Yellow (60-79%): Good
  - Red (<60%): Needs Improvement

- **Detailed Criterion Breakdown**: Each criterion shows:
  - Score and maximum points
  - Percentage badge
  - Progress bar visualization
  - Detailed feedback paragraph
  - Missing/Incomplete elements
  - Identified strengths

- **Overall Feedback**: Comprehensive summary with improvement suggestions

- **Action Buttons**:
  - "Assess Another Assignment" - Returns to rubric creation
  - "Print Results" - Generates printable report

---

## How It Works

### 1. Rubric Processing

When you create a rubric, the frontend validates:
- All criteria have names, descriptions, and point values
- Total criterion points match (or warns if mismatched)
- At least one criterion exists

### 2. AI Prompt Construction

The `assessmentService.js` builds a detailed prompt including:

```javascript
- Rubric name and total marks
- Each criterion with description and max points
- Full student assignment text
- Explicit instructions:
  • "Read WORD BY WORD"
  • "Quote specific sentences"
  • "Justify every half-point"
  • "Explain why 7.3 and not 7.0 or 8.0"
- Scoring guidelines (24-25 = exceptional, 22-23 = proficient, etc.)
- Required JSON output format
```

### 3. AI Analysis

The prompt is sent to Hugging Face's Mistral-7B model with parameters:
```javascript
{
  max_new_tokens: 2000,
  temperature: 0.4,      // Lower = more consistent
  top_p: 0.95,
  do_sample: true
}
```

The AI returns structured JSON with:
- Criterion-by-criterion scores
- Evidence-based feedback with quotes
- Missing elements and strengths
- Overall assessment and recommendations

### 4. Response Parsing & Display

The backend:
- Extracts JSON from AI response
- Validates structure
- Calculates total score
- Returns formatted assessment to frontend

The frontend renders results with:
- Color-coded visual indicators
- Collapsible sections
- Print-friendly formatting

---

## Sociotechnical Considerations

### Ethical Boundaries

This system is designed with explicit limitations:

**Appropriate Uses:**
- Formative feedback on practice assignments
- Initial screening for summative assessment (with human review)
- Feedback generation for low-stakes learning activities
- Rubric calibration training for TAs

**Inappropriate Uses:**
- High-stakes summative assessment without human review
- Evaluation of creative, unconventional, or culturally-specific work
- Automated grade submission without instructor oversight
- Justification for increasing class sizes beyond pedagogical limits

### Who Benefits vs. Who Is Harmed

**Benefits:**
- Instructors: 85-90% time reduction, consistent standards
- Students: Fast feedback, detailed guidance, transparency

**Potential Harms:**
- TAs: Job displacement, loss of income opportunities
- Non-standard writers: AI may undervalue unconventional styles
- All students: Risk of homogenized expression to please AI
- Education system: Could justify unsustainable class size increases

### Accountability & Transparency

- AI must quote specific passages (no generic feedback)
- Scoring rationale must be explicit and evidence-based
- Instructors should review borderline cases
- Students should have mechanisms to contest assessments
- System should flag uncertain evaluations for human attention

### Recommendation: Responsible Deployment

1. Use primarily for **formative assessment** (low-stakes)
2. Require **instructor review** before finalizing summative grades
3. Conduct **bias audits** examining score patterns across demographics
4. Preserve **TA positions** with redefined roles (quality assurance, personalized support)
5. Never use to justify class size increases

---

## Future Enhancements

### Planned Features

- **Batch Processing**: Upload multiple assignments simultaneously
- **Code Execution**: Run programming assignments against test cases
- **Plagiarism Detection**: Integration with similarity checking services
- **Export Formats**: CSV, Excel, PDF reports for grade books
- **Multi-Language Support**: Assessment in languages beyond English
- **Historical Analytics**: Track student progress over multiple assignments
- **Confidence Scoring**: AI reports uncertainty for human review
- **Customizable Feedback Depth**: Adjust detail level for different assignment types

### Technical Improvements

- **Database Integration**: PostgreSQL for rubric and assessment storage
- **User Authentication**: Instructor accounts with course management
- **Real-time Collaboration**: Multiple instructors accessing same course
- **API Rate Limiting**: Prevent abuse and manage costs
- **Caching Layer**: Store common rubric patterns
- **Mobile Responsive Design**: Full functionality on tablets/phones

---

## License

This project is part of an educational assignment at IIT Gandhinagar. Contact the author for usage permissions.

---

**Note**: This is a prototype demonstrating technical feasibility. Deployment in real educational contexts requires careful consideration of ethical implications, institutional policies, and stakeholder input.
