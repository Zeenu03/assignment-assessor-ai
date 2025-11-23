import React, { useState } from 'react';
import axios from 'axios';
import './AssignmentSubmission.css';

function AssignmentSubmission({ rubric, onAssessmentComplete }) {
  const [studentName, setStudentName] = useState('');
  const [assignmentText, setAssignmentText] = useState('');
  const [uploadMode, setUploadMode] = useState('text');
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        setError('Please select a PDF file');
        setSelectedFile(null);
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError('File size must be less than 10MB');
        setSelectedFile(null);
        return;
      }
      setSelectedFile(file);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!studentName.trim()) {
      setError('Please enter student name');
      return;
    }

    if (uploadMode === 'text' && !assignmentText.trim()) {
      setError('Please enter the assignment text');
      return;
    }

    if (uploadMode === 'pdf' && !selectedFile) {
      setError('Please select a PDF file');
      return;
    }

    setLoading(true);
    setError('');

    try {
      let response;

      if (uploadMode === 'pdf') {
        console.log('📤 Uploading PDF:', selectedFile.name);
        // Upload PDF
        const formData = new FormData();
        formData.append('pdf', selectedFile);
        formData.append('rubric', JSON.stringify(rubric));
        formData.append('studentName', studentName);

        console.log('Sending to /api/assess/pdf...');
        response = await axios.post('/api/assess/pdf', formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        console.log('✅ PDF assessment completed');
      } else {
        console.log('📤 Sending text assessment...');
        // Text submission
        response = await axios.post('/api/assess', {
          rubric: rubric,
          studentName: studentName,
          assignmentText: assignmentText
        });
        console.log('✅ Text assessment completed');
      }

      onAssessmentComplete(response.data);
    } catch (err) {
      console.error('❌ Assessment error:', err);
      console.error('Error response:', err.response?.data);
      setError(err.response?.data?.error || err.response?.data?.message || 'Failed to assess assignment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="assignment-submission">
      <h2>Submit Assignment for Assessment</h2>
      <p className="subtitle">Upload or paste the student's assignment to be evaluated</p>

      <div className="rubric-summary">
        <h3>Using Rubric: {rubric.name}</h3>
        <p>Total Marks: {rubric.totalMarks}</p>
        <details>
          <summary>View Rubric Details</summary>
          <div className="rubric-details">
            {rubric.criteria.map((criterion, index) => (
              <div key={index} className="rubric-item">
                <strong>{criterion.name}</strong> ({criterion.maxPoints} points)
                <p>{criterion.description}</p>
              </div>
            ))}
          </div>
        </details>
      </div>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student Name *</label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter student's name"
            disabled={loading}
            required
          />
        </div>

        <div className="upload-mode-toggle">
          <label className="mode-option">
            <input
              type="radio"
              name="uploadMode"
              value="text"
              checked={uploadMode === 'text'}
              onChange={(e) => setUploadMode(e.target.value)}
              disabled={loading}
            />
            <span>📝 Paste Text</span>
          </label>
          <label className="mode-option">
            <input
              type="radio"
              name="uploadMode"
              value="pdf"
              checked={uploadMode === 'pdf'}
              onChange={(e) => setUploadMode(e.target.value)}
              disabled={loading}
            />
            <span>📄 Upload PDF</span>
          </label>
        </div>

        {uploadMode === 'text' ? (
          <div className="form-group">
            <label>Assignment Text *</label>
            <textarea
              value={assignmentText}
              onChange={(e) => setAssignmentText(e.target.value)}
              placeholder="Paste the student's assignment here..."
              disabled={loading}
              rows="15"
              required
            />
            <small>Tip: You can paste the entire assignment text here</small>
          </div>
        ) : (
          <div className="form-group">
            <label>Upload Assignment PDF *</label>
            <div className="file-upload-area">
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                disabled={loading}
                id="pdf-upload"
                required
              />
              <label htmlFor="pdf-upload" className="file-upload-label">
                {selectedFile ? (
                  <>
                    <span className="file-icon">✓</span>
                    <span className="file-name">{selectedFile.name}</span>
                    <span className="file-size">({(selectedFile.size / 1024).toFixed(1)} KB)</span>
                  </>
                ) : (
                  <>
                    <span className="file-icon">📤</span>
                    <span>Click to select PDF file or drag and drop</span>
                  </>
                )}
              </label>
            </div>
            <small>Maximum file size: 10MB. PDF format only.</small>
          </div>
        )}

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Assessing...' : 'Submit for Assessment'}
          </button>
        </div>
      </form>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>AI is analyzing the assignment... This may take a few moments.</p>
        </div>
      )}
    </div>
  );
}

export default AssignmentSubmission;
