import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { X, Target, TrendingUp, AlertCircle, Lightbulb, CheckCircle2 } from 'lucide-react';
import { mockJobDescription } from '../mock';
import axios from 'axios';
import './AIAssistant.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AIAssistant = ({ resumeData, onClose }) => {
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      setError('Please paste a job description first');
      return;
    }

    setIsAnalyzing(true);
    setError('');
    
    try {
      const response = await axios.post(`${API}/ai/analyze-ats`, {
        resumeData,
        jobDescription
      });
      setAnalysis(response.data);
    } catch (err) {
      console.error('Analysis failed:', err);
      setError('Failed to analyze resume. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadSampleJD = () => {
    setJobDescription(mockJobDescription);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getScoreStatus = (score) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Work';
  };

  return (
    <div className="ai-assistant">
      {/* Header */}
      <div className="ai-header">
        <div className="ai-title-section">
          <Target className="ai-icon" size={24} />
          <div>
            <h2 className="ai-title">Jobspec AI Assistant</h2>
            <p className="ai-subtitle">Optimise for Applicant Tracking System (ATS) & Impact</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X size={20} />
        </Button>
      </div>

      {/* Content */}
      <div className="ai-content">
        <Tabs defaultValue="ats" className="ai-tabs">
          <TabsList className="ai-tabs-list">
            <TabsTrigger value="ats">ATS Score</TabsTrigger>
            <TabsTrigger value="impact">Impact Statements</TabsTrigger>
          </TabsList>

          {/* ATS Optimization Tab */}
          <TabsContent value="ats" className="ai-tab-content">
            {/* Job Description Input */}
            <div className="jd-section">
              <label className="jd-label">Paste Job Description</label>
              <Textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the job description you're applying for..."
                rows={6}
                className="jd-textarea"
              />
              {error && <p className="error-text">{error}</p>}
              <div className="jd-actions">
                <Button
                  onClick={handleAnalyze}
                  disabled={!jobDescription || isAnalyzing}
                  className="analyze-btn"
                >
                  {isAnalyzing ? 'Analysing...' : 'Analyse Match'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadSampleJD}
                >
                  Load Sample Jobspec
                </Button>
              </div>
            </div>

            {/* ATS Score Display */}
            {analysis && (
              <div className="analysis-results">
                {/* Score Card */}
                <Card className="score-card">
                  <div className="score-header">
                    <span className="score-label">ATS Readiness Score</span>
                    <Badge 
                      style={{ 
                        background: getScoreColor(analysis.score),
                        color: 'white'
                      }}
                    >
                      {getScoreStatus(analysis.score)}
                    </Badge>
                  </div>
                  <div className="score-display">
                    <div className="score-number" style={{ color: getScoreColor(analysis.score) }}>
                      {analysis.score}%
                    </div>
                    <Progress 
                      value={analysis.score} 
                      className="score-progress"
                      style={{ '--progress-color': getScoreColor(analysis.score) }}
                    />
                  </div>
                </Card>

                {/* Keywords Section */}
                <div className="keywords-section">
                  <h4 className="subsection-title">
                    <CheckCircle2 size={18} /> Matched Keywords
                  </h4>
                  <div className="keyword-tags">
                    {analysis.keywordAnalysis.matched.map((keyword, idx) => (
                      <Badge key={idx} variant="secondary" className="keyword-badge matched">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="keywords-section">
                  <h4 className="subsection-title">
                    <AlertCircle size={18} /> Missing Keywords
                  </h4>
                  <div className="keyword-tags">
                    {analysis.keywordAnalysis.missing.map((keyword, idx) => (
                      <Badge key={idx} variant="destructive" className="keyword-badge missing">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Suggestions */}
                <div className="suggestions-section">
                  <h4 className="subsection-title">
                    <Lightbulb size={18} /> Recommendations
                  </h4>
                  <ul className="suggestions-list">
                    {analysis.suggestions.map((suggestion, idx) => (
                      <li key={idx} className="suggestion-item">
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Impact Multiplier Tab */}
          <TabsContent value="impact" className="ai-tab-content">
            <div className="impact-section">
              <div className="impact-header">
                <TrendingUp size={20} />
                <div>
                  <h4 className="impact-title">Impact Multiplier</h4>
                  <p className="impact-desc">Quantify your achievements for maximum impact</p>
                </div>
              </div>

              {!analysis ? (
                <div className="impact-instruction">
                  <div className="instruction-icon">📋</div>
                  <h4>How to get Impact Suggestions</h4>
                  <ol className="instruction-steps">
                    <li>Go to the <strong>ATS Score</strong> tab</li>
                    <li>Paste your target job description</li>
                    <li>Click <strong>Analyse Match</strong></li>
                    <li>Return here to see personalised impact suggestions</li>
                  </ol>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      const tabsList = document.querySelector('[value="ats"]');
                      if (tabsList) tabsList.click();
                    }}
                    className="goto-ats-btn"
                  >
                    Impact Statements
                  </Button>
                </div>
              ) : analysis.impactOpportunities && analysis.impactOpportunities.length > 0 ? (
                <div className="impact-opportunities">
                  {analysis.impactOpportunities.map((opp, idx) => (
                    <Card key={idx} className="impact-card">
                      <div className="impact-label">Original</div>
                      <p className="impact-original">{opp.original}</p>
                      <div className="impact-label">AI Suggestion</div>
                      <p className="impact-suggestion">{opp.suggestion}</p>
                      <Button size="sm" variant="outline" className="apply-btn">
                        Apply Suggestion
                      </Button>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="impact-no-suggestions">
                  <CheckCircle2 size={32} className="success-icon" />
                  <h4>Great job!</h4>
                  <p>Your resume already has strong, impactful statements. No additional suggestions at this time.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AIAssistant;
