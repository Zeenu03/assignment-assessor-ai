import React, { useState } from 'react';
import './RubricCreator.css';

function RubricCreator({ onRubricCreated }) {
  const [rubricName, setRubricName] = useState('');
  const [totalMarks, setTotalMarks] = useState('');
  const [useSimpleMode, setUseSimpleMode] = useState(true);
  const [simpleDescription, setSimpleDescription] = useState('');
  const [criteria, setCriteria] = useState([
    { id: 1, name: '', description: '', maxPoints: '' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const addCriterion = () => {
    const newId = Math.max(...criteria.map(c => c.id), 0) + 1;
    setCriteria([...criteria, { id: newId, name: '', description: '', maxPoints: '' }]);
  };

  const removeCriterion = (id) => {
    if (criteria.length > 1) {
      setCriteria(criteria.filter(c => c.id !== id));
    }
  };

  const updateCriterion = (id, field, value) => {
    setCriteria(criteria.map(c => 
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate
    if (!rubricName.trim()) {
      alert('Please enter a rubric name');
      return;
    }

    if (!totalMarks || totalMarks <= 0) {
      alert('Please enter valid total marks');
      return;
    }

    let rubric;

    if (useSimpleMode) {
      // Simple mode: single comprehensive rubric
      if (!simpleDescription.trim()) {
        alert('Please enter the rubric description/criteria');
        return;
      }

      rubric = {
        name: rubricName,
        totalMarks: parseFloat(totalMarks),
        criteria: [{
          name: 'Overall Assessment',
          description: simpleDescription,
          maxPoints: parseFloat(totalMarks)
        }]
      };
    } else {
      // Advanced mode: multiple criteria
      const validCriteria = criteria.filter(c => 
        c.name.trim() && c.description.trim() && c.maxPoints > 0
      );

      if (validCriteria.length === 0) {
        alert('Please add at least one valid criterion');
        return;
      }

      const totalCriteriaPoints = validCriteria.reduce((sum, c) => sum + parseFloat(c.maxPoints), 0);
      if (totalCriteriaPoints !== parseFloat(totalMarks)) {
        const confirm = window.confirm(
          `Warning: Total criterion points (${totalCriteriaPoints}) don't match total marks (${totalMarks}). Continue anyway?`
        );
        if (!confirm) return;
      }

      rubric = {
        name: rubricName,
        totalMarks: parseFloat(totalMarks),
        criteria: validCriteria.map(c => ({
          name: c.name,
          description: c.description,
          maxPoints: parseFloat(c.maxPoints)
        }))
      };
    }

    onRubricCreated(rubric);
  };

  return (
    <div className="rubric-creator">
      <h2>Create Assessment Rubric</h2>
      <p className="subtitle">Define the criteria and standards for evaluating assignments</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Rubric Name *</label>
          <input
            type="text"
            value={rubricName}
            onChange={(e) => setRubricName(e.target.value)}
            placeholder="e.g., PPT Presentation Rubric"
            required
          />
        </div>

        <div className="form-group">
          <label>Total Marks *</label>
          <input
            type="number"
            value={totalMarks}
            onChange={(e) => setTotalMarks(e.target.value)}
            placeholder="e.g., 100"
            min="1"
            required
          />
        </div>

        <div className="rubric-mode-toggle">
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={useSimpleMode}
              onChange={(e) => setUseSimpleMode(e.target.checked)}
            />
            <span>Simple Mode (Paste entire rubric in one field)</span>
          </label>
          <p className="toggle-hint">
            {useSimpleMode 
              ? '✓ Perfect for complex rubrics with multiple levels - just paste everything!'
              : 'Advanced mode: Break down into separate criteria'}
          </p>
        </div>

        {useSimpleMode ? (
          <div className="simple-rubric-section">
            <div className="form-group">
              <label>Complete Rubric Description *</label>
              <textarea
                value={simpleDescription}
                onChange={(e) => setSimpleDescription(e.target.value)}
                placeholder="Paste your complete rubric here including all criteria, levels, and descriptions...&#10;&#10;Example:&#10;Level 4: Clear, concise summary...&#10;Level 3: Mostly accurate...&#10;etc."
                rows="20"
                required
              />
              <small>Tip: Paste your entire rubric with all levels, criteria, and descriptions. The AI will analyze the assignment against this complete rubric.</small>
            </div>
          </div>
        ) : (
          <div className="criteria-section">
          <h3>Assessment Criteria</h3>
          {criteria.map((criterion, index) => (
            <div key={criterion.id} className="criterion-card">
              <div className="criterion-header">
                <h4>Criterion {index + 1}</h4>
                {criteria.length > 1 && (
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={() => removeCriterion(criterion.id)}
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="form-group">
                <label>Criterion Name *</label>
                <input
                  type="text"
                  value={criterion.name}
                  onChange={(e) => updateCriterion(criterion.id, 'name', e.target.value)}
                  placeholder="e.g., Content Quality"
                />
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  value={criterion.description}
                  onChange={(e) => updateCriterion(criterion.id, 'description', e.target.value)}
                  placeholder="Describe what you're looking for in this criterion..."
                />
              </div>

              <div className="form-group">
                <label>Maximum Points *</label>
                <input
                  type="number"
                  value={criterion.maxPoints}
                  onChange={(e) => updateCriterion(criterion.id, 'maxPoints', e.target.value)}
                  placeholder="e.g., 25"
                  min="0"
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            className="btn btn-secondary"
            onClick={addCriterion}
          >
            + Add Another Criterion
          </button>
        </div>
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Create Rubric & Continue
          </button>
        </div>
      </form>
    </div>
  );
}

export default RubricCreator;
