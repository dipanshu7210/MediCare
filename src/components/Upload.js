import React, { useState } from 'react';
import '../upload.css';

const Upload = () => {
  const [selectedReportType, setSelectedReportType] = useState(null);
  const [reportData, setReportData] = useState({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const reportTypes = [
    {
      type: 'blood',
      name: 'Blood Report',
      description: 'Complete Blood Count, Lipid Profile, Blood Sugar',
      icon: 'fas fa-tint'
    },
    {
      type: 'kidney',
      name: 'Kidney Report',
      description: 'Kidney Function Test, Creatinine, Urea',
      icon: 'fas fa-heartbeat'
    },
    {
      type: 'liver',
      name: 'Liver Report',
      description: 'Liver Function Test, Bilirubin, Enzymes',
      icon: 'fas fa-heart'
    },
    {
      type: 'diabetes',
      name: 'Diabetes Report',
      description: 'HbA1c, Glucose Tolerance Test',
      icon: 'fas fa-search'
    },
    {
      type: 'thyroid',
      name: 'Thyroid Report',
      description: 'TSH, T3, T4, Thyroid Function Test',
      icon: 'fas fa-bullseye'
    }
  ];

  // Form field configurations for each report type
  const formFields = {
    blood: [
      // Basic CBC Parameters
      { name: 'wbc', label: 'White Blood Cells (×10³/μL)', type: 'number', step: '0.1', min: '0', max: '50' },
      { name: 'rbc', label: 'Red Blood Cells (×10⁶/μL)', type: 'number', step: '0.1', min: '0', max: '10' },
      { name: 'hemoglobin', label: 'Hemoglobin (g/dL)', type: 'number', step: '0.1', min: '0', max: '20' },
      { name: 'hematocrit', label: 'Hematocrit (%)', type: 'number', step: '0.1', min: '0', max: '60' },
      { name: 'platelets', label: 'Platelets (×10³/μL)', type: 'number', step: '1', min: '0', max: '1000' },
      
      // Red Blood Cell Indices
      { name: 'mcv', label: 'MCV (fL)', type: 'number', step: '0.1', min: '50', max: '150' },
      { name: 'mch', label: 'MCH (pg)', type: 'number', step: '0.1', min: '20', max: '40' },
      { name: 'mchc', label: 'MCHC (g/dL)', type: 'number', step: '0.1', min: '25', max: '40' },
      { name: 'rdwsd', label: 'RDW-SD (fL)', type: 'number', step: '0.1', min: '20', max: '60' },
      { name: 'rdwcv', label: 'RDW-CV (%)', type: 'number', step: '0.1', min: '8', max: '20' },
      
      // Platelet Indices
      { name: 'mpv', label: 'MPV (fL)', type: 'number', step: '0.1', min: '5', max: '15' },
      { name: 'pdw', label: 'PDW (fL)', type: 'number', step: '0.1', min: '8', max: '25' },
      { name: 'pct', label: 'PCT (%)', type: 'number', step: '0.01', min: '0.05', max: '0.5' },
      { name: 'plcr', label: 'PLCR (%)', type: 'number', step: '0.1', min: '10', max: '50' },
      
      // Differential Counts (Percentages)
      { name: 'lymp', label: 'Lymphocytes (%)', type: 'number', step: '0.1', min: '0', max: '60' },
      { name: 'midp', label: 'MID% (%)', type: 'number', step: '0.1', min: '0', max: '20' },
      { name: 'neutp', label: 'Neutrophils (%)', type: 'number', step: '0.1', min: '0', max: '80' },
      
      // Differential Counts (Absolute)
      { name: 'lymn', label: 'Lymphocytes (×10³/μL)', type: 'number', step: '0.1', min: '0', max: '8' },
      { name: 'midn', label: 'MID (×10³/μL)', type: 'number', step: '0.1', min: '0', max: '2' },
      { name: 'neutn', label: 'Neutrophils (×10³/μL)', type: 'number', step: '0.1', min: '0', max: '15' },
      
      // Additional Parameters
      { name: 'cholesterol', label: 'Total Cholesterol (mg/dL)', type: 'number', step: '1', min: '0', max: '500' },
      { name: 'glucose', label: 'Blood Glucose (mg/dL)', type: 'number', step: '1', min: '0', max: '500' }
    ],
    kidney: [
      { name: 'age', label: 'Age (years)', type: 'number', step: '1', min: '0', max: '120' },
      { name: 'sex', label: 'Sex (M/F)', type: 'text', maxLength: '1', placeholder: 'M or F' },
      { name: 'serum_creatinine', label: 'Serum Creatinine (mg/dL)', type: 'number', step: '0.01', min: '0', max: '10' },
      { name: 'bun', label: 'BUN (mg/dL)', type: 'number', step: '1', min: '0', max: '100' },
      { name: 'egfr', label: 'eGFR (mL/min/1.73m²)', type: 'number', step: '1', min: '0', max: '200' },
      { name: 'sodium', label: 'Sodium (mEq/L)', type: 'number', step: '1', min: '120', max: '160' },
      { name: 'potassium', label: 'Potassium (mEq/L)', type: 'number', step: '0.1', min: '2.0', max: '8.0' },
      { name: 'calcium', label: 'Calcium (mg/dL)', type: 'number', step: '0.1', min: '7.0', max: '12.0' },
      { name: 'phosphorus', label: 'Phosphorus (mg/dL)', type: 'number', step: '0.1', min: '2.0', max: '6.0' }
    ],
    liver: [
      // Demographics
      { name: 'age', label: 'Age (years)', type: 'number', step: '1', min: '0', max: '120' },
      { name: 'sex', label: 'Sex (M/F)', type: 'text', maxLength: '1', placeholder: 'M or F' },
      
      // Liver Enzymes
      { name: 'alt', label: 'ALT (U/L)', type: 'number', step: '1', min: '0', max: '500' },
      { name: 'ast', label: 'AST (U/L)', type: 'number', step: '1', min: '0', max: '500' },
      { name: 'alkaline_phosphatase', label: 'ALP (U/L)', type: 'number', step: '1', min: '0', max: '1000' },
      { name: 'ggt', label: 'GGT (U/L)', type: 'number', step: '1', min: '0', max: '500' },
      
      // Liver Proteins
      { name: 'albumin', label: 'Albumin (g/dL)', type: 'number', step: '0.1', min: '0', max: '10' },
      { name: 'total_protein', label: 'Total Protein (g/dL)', type: 'number', step: '0.1', min: '0', max: '15' },
      
      // Bilirubin
      { name: 'bilirubin_total', label: 'Total Bilirubin (mg/dL)', type: 'number', step: '0.1', min: '0', max: '20' },
      { name: 'bilirubin_direct', label: 'Direct Bilirubin (mg/dL)', type: 'number', step: '0.1', min: '0', max: '10' }
    ],
    diabetes: [
      { name: 'fasting_glucose', label: 'Fasting Blood Glucose (mg/dL)', type: 'number', step: '1', min: '0', max: '500' },
      { name: 'postprandial_glucose', label: 'Postprandial Glucose (mg/dL)', type: 'number', step: '1', min: '0', max: '500' },
      { name: 'ogtt_2h', label: 'OGTT 2-hour (mg/dL)', type: 'number', step: '1', min: '0', max: '500' },
      { name: 'hba1c', label: 'HbA1c (%)', type: 'number', step: '0.1', min: '0', max: '20' },
      { name: 'insulin_fasting', label: 'Fasting Insulin (μU/mL)', type: 'number', step: '0.1', min: '0', max: '100' },
      { name: 'insulin_2hr', label: '2-hour Insulin (μU/mL)', type: 'number', step: '0.1', min: '0', max: '100' },
      { name: 'c_peptide', label: 'C-Peptide (ng/mL)', type: 'number', step: '0.1', min: '0', max: '20' }
    ],
    thyroid: [
      { name: 'tsh', label: 'TSH (mIU/L)', type: 'number', step: '0.01', min: '0', max: '100' },
      { name: 'free_t3', label: 'Free T3 (pg/mL)', type: 'number', step: '0.1', min: '0', max: '20' },
      { name: 'free_t4', label: 'Free T4 (ng/dL)', type: 'number', step: '0.1', min: '0', max: '10' }
    ]
  };

  const handleReportTypeSelect = (type) => {
    setSelectedReportType(type);
    // Initialize form data for this report type
    if (!reportData[type]) {
      const initialData = {};
      formFields[type].forEach(field => {
        initialData[field.name] = '';
      });
      setReportData(prev => ({ ...prev, [type]: initialData }));
    }
  };

  const handleInputChange = (fieldName, value) => {
    setReportData(prev => ({
      ...prev,
      [selectedReportType]: {
        ...prev[selectedReportType],
        [fieldName]: value
      }
    }));
  };

  const clearAllReports = () => {
    setReportData({});
    setSelectedReportType(null);
  };

  // Field mapping from frontend to backend expected features
  const fieldMapping = {
    blood: {
      // Basic CBC Parameters
      'wbc': 'WBC',
      'rbc': 'RBC',
      'hemoglobin': 'HGB',
      'hematocrit': 'HCT',
      'platelets': 'PLT',
      
      // Red Blood Cell Indices
      'mcv': 'MCV',
      'mch': 'MCH',
      'mchc': 'MCHC',
      'rdwsd': 'RDWSD',
      'rdwcv': 'RDWCV',
      
      // Platelet Indices
      'mpv': 'MPV',
      'pdw': 'PDW',
      'pct': 'PCT',
      'plcr': 'PLCR',
      
      // Differential Counts (Percentages)
      'lymp': 'LYMp',
      'midp': 'MIDp',
      'neutp': 'NEUTp',
      
      // Differential Counts (Absolute)
      'lymn': 'LYMn',
      'midn': 'MIDn',
      'neutn': 'NEUTn',
      
      // Additional Parameters
      'cholesterol': 'Cholesterol',
      'glucose': 'Glucose'
    },
    diabetes: {
      'fasting_glucose': 'Fasting_Blood_Glucose',
      'postprandial_glucose': 'Postprandial_Glucose',
      'ogtt_2h': 'OGTT_2hr',
      'hba1c': 'HbA1c',
      'insulin_fasting': 'Insulin_Fasting',
      'insulin_2hr': 'Insulin_2hr',
      'c_peptide': 'C_Peptide'
    },
    kidney: {
      'age': 'Age',
      'sex': 'Sex',
      'serum_creatinine': 'Serum_Creatinine',
      'bun': 'BUN',
      'egfr': 'eGFR',
      'sodium': 'Sodium',
      'potassium': 'Potassium',
      'calcium': 'Calcium',
      'phosphorus': 'Phosphorus'
    },
    liver: {
      // Demographics
      'age': 'Age',
      'sex': 'Sex',
      
      // Liver Enzymes
      'alt': 'ALT',
      'ast': 'AST',
      'alkaline_phosphatase': 'ALP',
      'ggt': 'GGT',
      
      // Liver Proteins
      'albumin': 'Albumin',
      'total_protein': 'Total_Protein',
      
      // Bilirubin
      'bilirubin_total': 'Total_Bilirubin',
      'bilirubin_direct': 'Direct_Bilirubin'
    },
    thyroid: {
      'tsh': 'TSH',
      'free_t3': 'Free_T3',
      'free_t4': 'Free_T4'
    }
  };

  const analyzeReports = async () => {
    const hasData = Object.values(reportData).some(data => 
      Object.values(data).some(value => value !== '')
    );
    
    if (!hasData) {
      alert('Please enter data for at least one report before analyzing.');
      return;
    }

    setIsAnalyzing(true);
    
    try {
      // Prepare data for each report type that has data
      const analyses = [];
      
      for (const [reportType, data] of Object.entries(reportData)) {
        const hasReportData = Object.values(data).some(value => value !== '');
        if (hasReportData) {
          // Map frontend field names to backend expected features
          const mapping = fieldMapping[reportType] || {};
          const mappedData = {};
          const mappedFeatures = [];
          const inputData = [];
          
          // Get the expected features for this report type from the backend
          const modelResponse = await fetch('http://localhost:5000/api/models');
          const modelInfo = await modelResponse.json();
          const expectedFeatures = modelInfo[reportType]?.features || [];
          
          // Map only the provided data to backend features
          const providedFeatures = [];
          const providedData = [];
          
          for (const feature of expectedFeatures) {
            // Find the frontend field that maps to this backend feature
            const frontendField = Object.keys(mapping).find(key => mapping[key] === feature);
            if (frontendField && data[frontendField] !== undefined && data[frontendField] !== '') {
              // Handle sex field specially (keep as string for M/F)
              if (feature === 'Sex') {
                providedData.push(data[frontendField]);
              } else {
                providedData.push(parseFloat(data[frontendField]) || 0);
              }
              providedFeatures.push(feature);
            }
          }
          
          // Create full input data with zeros for missing features (for model prediction)
          for (const feature of expectedFeatures) {
            const frontendField = Object.keys(mapping).find(key => mapping[key] === feature);
            if (frontendField && data[frontendField] !== undefined && data[frontendField] !== '') {
              // Handle sex field specially (keep as string for M/F)
              if (feature === 'Sex') {
                inputData.push(data[frontendField]);
              } else {
                inputData.push(parseFloat(data[frontendField]) || 0);
              }
              mappedFeatures.push(feature);
            } else {
              // Use default value for missing features
              inputData.push(0);
              mappedFeatures.push(feature);
            }
          }
          
          const response = await fetch('http://localhost:5000/api/predict', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              reportType: reportType,
              data: inputData,
              features: mappedFeatures,
              providedFeatures: providedFeatures,
              providedData: providedData
            })
          });
          
          if (response.ok) {
            const result = await response.json();
            analyses.push({
              reportType: reportType,
              result: result
            });
          } else {
            const errorData = await response.json();
            console.error(`Error analyzing ${reportType} report:`, errorData);
            alert(`Error analyzing ${reportType} report: ${errorData.error || response.statusText}`);
          }
        }
      }
      
      setIsAnalyzing(false);
      
      // Display results
      if (analyses.length > 0) {
        setAnalysisResults(analyses);
        setShowResults(true);
      } else {
        alert('No reports could be analyzed. Please check your data and try again.');
      }
      
    } catch (error) {
      console.error('Error analyzing reports:', error);
      setIsAnalyzing(false);
      alert('Error connecting to analysis service. Please make sure the backend is running on port 5000.');
    }
  };

  const selectedReport = reportTypes.find(report => report.type === selectedReportType);

  return (
    <div className="upload-page">
      <div className="container">
        {/* Header */}
        <div className="upload-header">
          <h1 className="upload-title">Upload Your Report</h1>
          <p className="upload-subtitle">
            Select the type of medical report you want to upload and get AI-powered analysis
          </p>
        </div>

        {/* Report Type Selection */}
        <div className="report-types">
          {reportTypes.map((report) => (
            <div 
              key={report.type}
              className={`report-card ${selectedReportType === report.type ? 'selected' : ''}`}
              data-type={report.type}
              onClick={() => handleReportTypeSelect(report.type)}
            >
              <div className={`report-icon ${report.type}-icon`}>
                <i className={report.icon}></i>
              </div>
              <h3 className="report-name">{report.name}</h3>
              <p className="report-description">{report.description}</p>
              <div className="report-status">
                <i className="fas fa-check-circle"></i>
              </div>
            </div>
          ))}
        </div>

        {/* Form Section */}
        {selectedReportType && (
          <div className="upload-section" id="uploadSection">
            <div className="upload-container">
              <div className="upload-header-section">
                <h2 className="upload-section-title">Enter {selectedReport.name} Data</h2>
                <p className="upload-section-subtitle">Please enter your lab values below</p>
              </div>

              <div className="form-container">
                <div className="form-grid">
                  {formFields[selectedReportType].map((field) => (
                    <div key={field.name} className="form-field">
                      <label htmlFor={field.name} className="form-label">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        id={field.name}
                        name={field.name}
                        step={field.step}
                        min={field.min}
                        max={field.max}
                        value={reportData[selectedReportType]?.[field.name] || ''}
                        onChange={(e) => handleInputChange(field.name, e.target.value)}
                        className="form-input"
                        placeholder={`Enter ${field.label.split(' (')[0].toLowerCase()}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Entered Reports Summary */}
        {Object.keys(reportData).length > 0 && (
          <div className="uploaded-reports" id="uploadedReports">
            <h3 className="reports-title">Entered Reports ({Object.keys(reportData).length})</h3>
            <div className="reports-list" id="reportsList">
              {Object.entries(reportData).map(([type, data]) => {
                const report = reportTypes.find(r => r.type === type);
                const hasData = Object.values(data).some(value => value !== '');
                if (!hasData) return null;
                
                return (
                  <div key={type} className="uploaded-file">
                    <div className="file-info">
                      <i className={report.icon}></i>
                      <div className="file-details">
                        <span className="file-name">{report.name}</span>
                        <span className="file-size">{Object.values(data).filter(v => v !== '').length} values entered</span>
                      </div>
                    </div>
                    <button className="remove-file" onClick={() => {
                      const newReportData = { ...reportData };
                      delete newReportData[type];
                      setReportData(newReportData);
                    }}>
                      <i className="fas fa-times"></i>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="action-buttons">
          <button 
            className="btn btn-primary analyze-btn" 
            onClick={analyzeReports}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Analyzing...
              </>
            ) : (
              <>
                <i className="fas fa-chart-line"></i>
                Analyze Reports
              </>
            )}
          </button>
          <button className="btn btn-secondary clear-btn" onClick={clearAllReports}>
            Clear All
          </button>
        </div>

        {/* Info Section */}
        <div className="info-section">
          <div className="info-card">
            <div className="info-header">
              <i className="fas fa-info-circle"></i>
              <h3>Important Information</h3>
            </div>
            <div className="info-content">
              <div className="info-column">
                <h4>Report Types:</h4>
                <ul>
                  <li>Blood Report - CBC, Lipid Profile</li>
                  <li>Kidney Report - Creatinine, BUN, eGFR</li>
                  <li>Liver Report - ALT, AST, Bilirubin</li>
                  <li>Diabetes Report - HbA1c, Glucose</li>
                  <li>Thyroid Report - TSH, T3, T4</li>
                </ul>
              </div>
              <div className="info-column">
                <h4>Privacy & Security:</h4>
                <ul>
                  <li>Data is processed securely</li>
                  <li>AI models analyze your values</li>
                  <li>No personal information is stored</li>
                  <li>Results are for informational purposes</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Results Modal */}
        {showResults && analysisResults && (
          <div className="results-modal-overlay" onClick={() => setShowResults(false)}>
            <div className="results-modal" onClick={(e) => e.stopPropagation()}>
              <div className="results-header">
                <h2>Analysis Results</h2>
                <button 
                  className="close-btn" 
                  onClick={() => setShowResults(false)}
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="results-content">
                {analysisResults.map((analysis, index) => (
                  <div key={index} className="result-card">
                    <div className="result-header">
                      <h3>{analysis.reportType.toUpperCase()} Report</h3>
                      <div className="confidence-badge">
                        {Math.round(analysis.result.confidence * 100)}% Confidence
                      </div>
                    </div>
                    <div className="result-body">
                      <div className="prediction">
                        <strong>Prediction:</strong> 
                        <span className={`prediction-value ${analysis.result.predicted_class.toLowerCase()}`}>
                          {analysis.result.predicted_class}
                        </span>
                      </div>
                      <div className="probabilities">
                        <h4>Probability Breakdown:</h4>
                        <div className="prob-list">
                          {Object.entries(analysis.result.probabilities).map(([label, prob]) => (
                            <div key={label} className="prob-item">
                              <span className="prob-label">{label}:</span>
                              <span className="prob-value">{(prob * 100).toFixed(1)}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {analysis.result.parameter_analysis && (
                        <div className="parameter-analysis">
                          <h4>Parameter Analysis:</h4>
                          <div className="parameter-list">
                            {analysis.result.parameter_analysis.map((param, paramIndex) => (
                              <div key={paramIndex} className={`parameter-item ${param.analysis.status}`}>
                                <div className="parameter-header">
                                  <span className="parameter-name">{param.analysis.description}</span>
                                  <span className={`parameter-status ${param.analysis.status}`}>
                                    {param.analysis.value_status}
                                  </span>
                                </div>
                                <div className="parameter-details">
                                  <div className="parameter-value">
                                    <strong>Value:</strong> {param.value} {param.analysis.unit}
                                  </div>
                                  <div className="parameter-range">
                                    <strong>Normal Range:</strong> {param.analysis.normal_range} {param.analysis.unit}
                                  </div>
                                  <div className="parameter-message">
                                    {param.analysis.message}
                                  </div>
                                  {param.analysis.explanation && (
                                    <div className="parameter-explanation">
                                      <strong>Explanation:</strong> {param.analysis.explanation}
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="results-footer">
                <button 
                  className="btn btn-primary" 
                  onClick={() => setShowResults(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Upload;
