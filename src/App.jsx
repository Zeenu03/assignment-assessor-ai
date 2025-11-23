import { useState } from 'react';
import './App.css';
import RubricCreator from './components/RubricCreator';
import AssignmentSubmission from './components/AssignmentSubmission';
import AssessmentResults from './components/AssessmentResults';

function App() {
  const [rubric, setRubric] = useState(null);
  const [assessment, setAssessment] = useState(null);
  const [activeTab, setActiveTab] = useState('rubric');

  const handleRubricCreated = (newRubric) => {
    setRubric(newRubric);
    setActiveTab('assignment');
  };

  const handleAssessmentComplete = (result) => {
    setAssessment(result);
    setActiveTab('results');
  };

  const handleReset = () => {
    setRubric(null);
    setAssessment(null);
    setActiveTab('rubric');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Assignment Assessor AI</h1>
        <p>Intelligent Assignment Evaluation for Teachers</p>
      </header>

      <div className="container">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'rubric' ? 'active' : ''}`}
            onClick={() => setActiveTab('rubric')}
          >
            1. Create Rubric
          </button>
          <button 
            className={`tab ${activeTab === 'assignment' ? 'active' : ''}`}
            onClick={() => setActiveTab('assignment')}
            disabled={!rubric}
          >
            2. Submit Assignment
          </button>
          <button 
            className={`tab ${activeTab === 'results' ? 'active' : ''}`}
            onClick={() => setActiveTab('results')}
            disabled={!assessment}
          >
            3. View Results
          </button>
        </div>

        <div className="content">
          {activeTab === 'rubric' && (
            <RubricCreator onRubricCreated={handleRubricCreated} />
          )}
          {activeTab === 'assignment' && rubric && (
            <AssignmentSubmission 
              rubric={rubric} 
              onAssessmentComplete={handleAssessmentComplete}
            />
          )}
          {activeTab === 'results' && assessment && (
            <AssessmentResults 
              assessment={assessment} 
              onReset={handleReset}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
