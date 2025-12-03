import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { FileText, Download, Sparkles, Upload, BookOpen } from 'lucide-react';
import ResumeEditor from './ResumeEditor';
import ResumePreview from './ResumePreview';
import AIAssistant from './AIAssistant';
import ResumeImport from './ResumeImport';
import CoverLetter from './CoverLetter';
import ResumeScore from './ResumeScore';
import TemplateCustomizer from './TemplateCustomizer';
import BulkSkillsImport from './BulkSkillsImport';
import ResumeExamples from './ResumeExamples';
import { mockResumeData } from '../mock';
import axios from 'axios';
import './ResumeBuilder.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ResumeBuilder = () => {
  const navigate = useNavigate();
  const [resumeData, setResumeData] = useState(mockResumeData);
  const [selectedTemplate, setSelectedTemplate] = useState('professional');
  const [customColor, setCustomColor] = useState(null);
  const [customization, setCustomization] = useState({
    font: 'inter',
    spacing: 1,
    fontSize: 1,
    sectionOrder: ['summary', 'experience', 'education', 'skills', 'certifications', 'languages']
  });
  const [coverLetterData, setCoverLetterData] = useState({
    companyName: '',
    companyAddress: '',
    jobTitle: '',
    jobDescription: '',
    content: '',
    suggestions: []
  });
  const [showAIPanel, setShowAIPanel] = useState(false);
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [showSkillsImport, setShowSkillsImport] = useState(false);
  const [activeTab, setActiveTab] = useState('edit');
  const [mainTab, setMainTab] = useState('edit');
  const [saveStatus, setSaveStatus] = useState('');

  // Close export menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      const menu = document.getElementById('export-menu');
      const button = event.target.closest('.export-btn');
      if (menu && !menu.contains(event.target) && !button) {
        menu.style.display = 'none';
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleSave = async () => {
    try {
      await axios.post(`${API}/resumes`, {
        resumeData,
        template: selectedTemplate
      });
      
      // Also keep localStorage backup
      localStorage.setItem('currentResume', JSON.stringify(resumeData));
      localStorage.setItem('selectedTemplate', selectedTemplate);
      
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(''), 2000);
    } catch (error) {
      console.error('Save failed:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  const handleExport = async (format) => {
    try {
      const response = await axios.post(
        `${API}/export/${format}`,
        { resumeData, template: selectedTemplate },
        { responseType: 'blob' }
      );
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${resumeData.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      setSaveStatus('exported');
      setTimeout(() => setSaveStatus(''), 2000);
    } catch (error) {
      console.error('Export failed:', error);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(''), 3000);
    }
  };

  const handleImportComplete = (parsedData) => {
    console.log('Parsed data received:', parsedData);
    
    // Merge imported data with existing structure
    const importedData = {
      personalInfo: {
        ...resumeData.personalInfo,
        ...parsedData.personalInfo
      },
      summary: parsedData.summary || resumeData.summary,
      experience: parsedData.experience && parsedData.experience.length > 0 
        ? parsedData.experience 
        : resumeData.experience,
      education: parsedData.education && parsedData.education.length > 0 
        ? parsedData.education 
        : resumeData.education,
      skills: parsedData.skills && parsedData.skills.length > 0 
        ? parsedData.skills 
        : resumeData.skills,
      certifications: parsedData.certifications && parsedData.certifications.length > 0 
        ? parsedData.certifications 
        : resumeData.certifications,
      languages: parsedData.languages && parsedData.languages.length > 0 
        ? parsedData.languages 
        : resumeData.languages
    };
    
    console.log('Merged data:', importedData);
    setResumeData(importedData);
    setShowImportDialog(false);
    setMainTab('edit'); // Switch to edit tab to show imported data
    setSaveStatus('imported');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  const handleSkillsImport = (newSkills) => {
    const allSkills = [...new Set([...resumeData.skills, ...newSkills])];
    setResumeData({ ...resumeData, skills: allSkills });
    setShowSkillsImport(false);
  };

  return (
    <div className="resume-builder">
      {/* Header */}
      <header className="builder-header">
        <div className="header-content">
          <div className="header-left">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="home-btn"
              title="Home"
              style={{ padding: '0.5rem' }}
            >
              <img 
                src="/recruitment_logo.jpg" 
                alt="Home" 
                style={{ 
                  height: '40px', 
                  width: 'auto',
                  objectFit: 'contain'
                }} 
              />
            </Button>
            <div className="header-title-section">
              <h1 className="header-title">Resume Builder Pro</h1>
              <Badge variant="secondary" className="beta-badge">AI-Powered</Badge>
            </div>
          </div>
          <div className="header-actions">
            <Button 
              variant="outline"
              onClick={() => setShowImportDialog(true)}
              className="import-btn"
            >
              <Upload size={16} />
              Import Resume
            </Button>
            <Button 
              variant="outline"
              onClick={() => setShowAIPanel(!showAIPanel)}
              className={showAIPanel ? 'ai-btn active' : 'ai-btn'}
            >
              <Sparkles size={16} />
              AI Assistant
            </Button>
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <Button 
                className="export-btn"
                onClick={() => {
                  const menu = document.getElementById('export-menu');
                  if (menu) {
                    menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
                  }
                }}
              >
                <Download size={16} />
                Export
              </Button>
              <div 
                id="export-menu"
                style={{
                  display: 'none',
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: '8px',
                  minWidth: '300px',
                  background: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '12px',
                  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                  padding: '12px',
                  zIndex: 10000
                }}
              >
                <div
                  onClick={() => {
                    handleExport('pdf');
                    document.getElementById('export-menu').style.display = 'none';
                  }}
                  style={{
                    padding: '16px',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    marginBottom: '8px',
                    background: 'rgba(248, 250, 252, 0.5)',
                    border: '1px solid #e5e7eb',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
                    e.currentTarget.style.borderColor = '#8b5cf6';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(248, 250, 252, 0.5)';
                    e.currentTarget.style.borderColor = '#e5e7eb';
                  }}
                >
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <FileText size={20} style={{ color: '#ef4444', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '15px', color: '#0f172a', marginBottom: '4px' }}>
                        Download PDF
                      </div>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>
                        Best for applications and printing
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  onClick={() => {
                    handleExport('docx');
                    document.getElementById('export-menu').style.display = 'none';
                  }}
                  style={{
                    padding: '16px',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    background: 'rgba(248, 250, 252, 0.5)',
                    border: '1px solid #e5e7eb',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
                    e.currentTarget.style.borderColor = '#8b5cf6';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(248, 250, 252, 0.5)';
                    e.currentTarget.style.borderColor = '#e5e7eb';
                  }}
                >
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <FileText size={20} style={{ color: '#2563eb', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '15px', color: '#0f172a', marginBottom: '4px' }}>
                        Download DOCX
                      </div>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>
                        Editable in Word
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Navigation */}
      <div className="main-navigation">
        <Tabs value={mainTab} onValueChange={setMainTab} className="main-tabs">
          <TabsList>
            <TabsTrigger value="edit">Edit Content</TabsTrigger>
            <TabsTrigger value="customize">Customise</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="score">Score & Analytics</TabsTrigger>
            <TabsTrigger value="cover-letter">Cover Letter</TabsTrigger>
            <TabsTrigger value="examples">
              <BookOpen size={16} />
              Resume Examples
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Main Content */}
      <div className="builder-main">
        {/* Welcome Section - Always show at top */}
        {mainTab === 'edit' && (
          <div className="welcome-section">
            <h1 className="welcome-title">Build Your Professional Resume in Minutes</h1>
            <p className="welcome-subtitle">
              Create an ATS-optimized resume with AI-powered assistance, choose from professional templates, and land your dream job faster
            </p>
            
            <div className="welcome-features">
              <div className="welcome-feature">
                <div className="welcome-feature-icon">
                  <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2L2 8l12 6 12-6-12-6z"/><path d="M2 17l12 6 12-6M2 12l12 6 12-6"/></svg>
                </div>
                <h4>15+ Professional Templates</h4>
                <p>Choose from diverse, ATS-friendly designs for every industry</p>
              </div>
              <div className="welcome-feature">
                <div className="welcome-feature-icon">
                  <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M11 8a3 3 0 0 1 3 3"/></svg>
                </div>
                <h4>AI-Powered Analysis</h4>
                <p>Get instant ATS score, keyword suggestions, and optimization tips</p>
              </div>
              <div className="welcome-feature">
                <div className="welcome-feature-icon">
                  <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                </div>
                <h4>Easy Export & Import</h4>
                <p>Download as PDF/DOCX or import existing resume to enhance</p>
              </div>
            </div>

            <div className="welcome-steps">
              <h3>How It Works</h3>
              <div className="steps-grid">
                <div className="step-item">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Choose Template</h4>
                    <p>Pick a design that matches your industry from our library</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Add Your Information</h4>
                    <p>Fill in your details or import an existing resume</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>Download & Apply</h4>
                    <p>Export your polished resume and start applying!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {mainTab === 'edit' ? (
          <div className="builder-workspace">
            <div className="tab-content">
              <ResumeEditor 
                resumeData={resumeData}
                setResumeData={setResumeData}
                selectedTemplate={selectedTemplate}
                setSelectedTemplate={setSelectedTemplate}
                onOpenSkillsImport={() => setShowSkillsImport(true)}
              />
            </div>
            {/* AI Assistant Panel */}
            {showAIPanel && (
              <div className="ai-panel">
                <AIAssistant 
                  resumeData={resumeData}
                  onClose={() => setShowAIPanel(false)}
                />
              </div>
            )}
          </div>
        ) : mainTab === 'preview' ? (
          <div className="builder-workspace">
            <div className="tab-content">
              <ResumePreview 
                resumeData={resumeData}
                template={selectedTemplate}
                customColor={customColor}
                onColorChange={setCustomColor}
                customization={customization}
              />
            </div>
            {/* AI Assistant Panel */}
            {showAIPanel && (
              <div className="ai-panel">
                <AIAssistant 
                  resumeData={resumeData}
                  onClose={() => setShowAIPanel(false)}
                />
              </div>
            )}
          </div>
        ) : mainTab === 'cover-letter' ? (
          <CoverLetter 
            resumeData={resumeData} 
            customColor={customColor}
            coverLetterData={coverLetterData}
            onCoverLetterChange={setCoverLetterData}
          />
        ) : mainTab === 'score' ? (
          <ResumeScore resumeData={resumeData} />
        ) : mainTab === 'examples' ? (
          <ResumeExamples 
            onUseTemplate={(example) => {
              // Could pre-fill data based on example
              console.log('Using template:', example);
              setMainTab('edit');
            }}
          />
        ) : (
          <TemplateCustomizer 
            customization={customization}
            onCustomizationChange={setCustomization}
          />
        )}
      </div>

      {/* Dialogs */}
      {showImportDialog && (
        <ResumeImport
          onImportComplete={handleImportComplete}
          onClose={() => setShowImportDialog(false)}
        />
      )}

      {showSkillsImport && (
        <BulkSkillsImport
          currentSkills={resumeData.skills}
          onSkillsImport={handleSkillsImport}
          onClose={() => setShowSkillsImport(false)}
        />
      )}
    </div>
  );
};

export default ResumeBuilder;
