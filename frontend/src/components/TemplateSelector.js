import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Check } from 'lucide-react';
import { ProfessionalPreview, ModernPreview, CreativePreview, SimplePreview } from './TemplatePreview';
import './TemplateSelector.css';
import './TemplatePreview.css';

const templates = [
  {
    id: 'professional',
    name: 'Professional',
    category: 'Traditional',
    description: 'Classic single-column layout for corporate roles',
    color: '#0f172a',
    layout: 'single-column',
    preview: '/templates/professional.svg'
  },
  {
    id: 'two-column-sidebar',
    name: 'Two-Column Sidebar',
    category: 'Modern',
    description: 'Sidebar with skills and contact, main area for experience',
    color: '#2563eb',
    layout: 'two-column',
    preview: '/templates/two-column.svg'
  },
  {
    id: 'modern-creative',
    name: 'Modern Creative',
    category: 'Creative',
    description: 'Colourful header with split content layout',
    color: '#8b5cf6',
    layout: 'creative',
    preview: '/templates/creative.svg'
  },
  {
    id: 'minimalist',
    name: 'Minimalist',
    category: 'Clean',
    description: 'Simple, content-focused design with minimal styling',
    color: '#6b7280',
    layout: 'single-column',
    preview: '/templates/minimal.svg'
  },
  {
    id: 'modern',
    name: 'Modern Executive',
    category: 'Corporate',
    description: 'Contemporary design with subtle accent colours',
    color: '#1e40af',
    layout: 'single-column',
    preview: '/templates/modern.svg'
  },
  {
    id: 'minimal',
    name: 'Tech Minimal',
    category: 'Tech',
    description: 'Clean tech-inspired layout for developers',
    color: '#64748b',
    layout: 'single-column',
    preview: '/templates/minimal.svg'
  },
  {
    id: 'creative',
    name: 'Creative Pro',
    category: 'Design',
    description: 'Bold design for creative professionals',
    color: '#7c3aed',
    layout: 'creative',
    preview: '/templates/creative.svg'
  },
  {
    id: 'tech',
    name: 'Tech Specialist',
    category: 'Tech',
    description: 'Clean code-inspired layout for developers',
    color: '#059669',
    layout: 'single-column',
    preview: '/templates/tech.svg'
  },
  {
    id: 'elegant',
    name: 'Elegant',
    category: 'Traditional',
    description: 'Sophisticated serif-based design',
    color: '#991b1b',
    layout: 'single-column',
    preview: '/templates/elegant.svg'
  },
  {
    id: 'healthcare',
    name: 'Healthcare Pro',
    category: 'Healthcare',
    description: 'Professional design for medical fields',
    color: '#0284c7',
    layout: 'single-column',
    preview: '/templates/healthcare.svg'
  },
  {
    id: 'academic',
    name: 'Academic',
    category: 'Education',
    description: 'Publication-style for researchers and professors',
    color: '#4f46e5',
    layout: 'single-column',
    preview: '/templates/academic.svg'
  },
  {
    id: 'marketing',
    name: 'Marketing Maven',
    category: 'Marketing',
    description: 'Vibrant design for marketing professionals',
    color: '#dc2626',
    layout: 'creative',
    preview: '/templates/marketing.svg'
  },
  {
    id: 'finance',
    name: 'Finance Expert',
    category: 'Finance',
    description: 'Conservative design for financial roles',
    color: '#15803d',
    layout: 'single-column',
    preview: '/templates/finance.svg'
  },
  {
    id: 'startup',
    name: 'Startup Founder',
    category: 'Entrepreneurship',
    description: 'Dynamic layout for startup culture',
    color: '#ea580c',
    layout: 'creative',
    preview: '/templates/startup.svg'
  },
  {
    id: 'executive',
    name: 'C-Suite Executive',
    category: 'Corporate',
    description: 'Premium design for senior leadership',
    color: '#1e293b',
    layout: 'two-column',
    preview: '/templates/executive.svg'
  }
];

const TemplateSelector = ({ selectedTemplate, onSelectTemplate }) => {
  const categories = ['All', ...new Set(templates.map(t => t.category))];
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filteredTemplates = activeCategory === 'All' 
    ? templates 
    : templates.filter(t => t.category === activeCategory);

  return (
    <div className="template-selector">
      <div className="template-header">
        <div>
          <h3 className="template-title">Choose Your Template</h3>
          <p className="template-subtitle">Select a design that matches your industry</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`category-btn ${activeCategory === category ? 'active' : ''}`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Template Grid */}
      <div className="template-grid">
        {filteredTemplates.map(template => (
          <Card
            key={template.id}
            className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
            onClick={() => onSelectTemplate(template.id)}
          >
            {selectedTemplate === template.id && (
              <div className="selected-badge">
                <Check size={16} />
              </div>
            )}
            
            <div className="template-preview" style={{ borderColor: template.color }}>
              {template.layout === 'two-column' ? (
                <div className="realistic-template-preview two-column-layout">
                  <div className="template-sidebar" style={{ background: `linear-gradient(135deg, ${template.color}15 0%, ${template.color}25 100%)` }}>
                    <div className="template-photo-circle" style={{ backgroundColor: `${template.color}`, border: `2px solid ${template.color}` }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                    <div className="template-contact-section">
                      <p className="template-mini-heading">Contact</p>
                      <p className="template-mini-text">📧 email@mail.com</p>
                      <p className="template-mini-text">📱 +353 85 123</p>
                      <p className="template-mini-text">📍 Dublin, Ireland</p>
                    </div>
                    <div className="template-contact-section">
                      <p className="template-mini-heading">Skills</p>
                      <p className="template-mini-text">• JavaScript</p>
                      <p className="template-mini-text">• React.js</p>
                      <p className="template-mini-text">• Node.js</p>
                    </div>
                  </div>
                  <div className="template-main-content">
                    <div className="template-header-name" style={{ color: template.color }}>
                      <h4>John Smith</h4>
                      <p>Senior Software Engineer</p>
                    </div>
                    <div className="template-content-section">
                      <h5 className="template-section-title" style={{ color: template.color }}>Experience</h5>
                      <p className="template-job-title">Senior Developer</p>
                      <p className="template-company">Tech Corp • 2020-Present</p>
                      <ul className="template-bullets">
                        <li>Led development of web applications</li>
                        <li>Managed team of 5 developers</li>
                      </ul>
                    </div>
                    <div className="template-content-section">
                      <h5 className="template-section-title" style={{ color: template.color }}>Education</h5>
                      <p className="template-job-title">BSc Computer Science</p>
                      <p className="template-company">Trinity College Dublin</p>
                    </div>
                  </div>
                </div>
              ) : template.layout === 'creative' ? (
                <div className="realistic-template-preview creative-layout">
                  <div className="template-creative-header" style={{ background: `linear-gradient(135deg, ${template.color} 0%, ${template.color}dd 100%)` }}>
                    <div className="template-photo-circle" style={{ backgroundColor: 'white', border: '2px solid white' }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill={template.color}>
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                    <h4 className="template-creative-name">Sarah Johnson</h4>
                    <p className="template-creative-title">Creative Director</p>
                  </div>
                  <div className="template-creative-body">
                    <div className="template-creative-cols">
                      <div className="template-creative-col">
                        <h5 className="template-section-title" style={{ color: template.color }}>Experience</h5>
                        <p className="template-job-title">Art Director</p>
                        <p className="template-company">Design Studio • 2019-Present</p>
                        <ul className="template-bullets">
                          <li>Led brand design projects</li>
                          <li>Created visual identities</li>
                        </ul>
                      </div>
                      <div className="template-creative-col">
                        <h5 className="template-section-title" style={{ color: template.color }}>Skills</h5>
                        <p className="template-mini-text">Adobe Creative Suite</p>
                        <p className="template-mini-text">Brand Strategy</p>
                        <p className="template-mini-text">UI/UX Design</p>
                        <h5 className="template-section-title" style={{ color: template.color, marginTop: '0.5rem' }}>Education</h5>
                        <p className="template-job-title">BA Graphic Design</p>
                        <p className="template-company">NCAD Dublin</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="realistic-template-preview single-column-layout">
                  <div className="template-single-header" style={{ borderBottom: `3px solid ${template.color}` }}>
                    <h4 className="template-single-name" style={{ color: template.color }}>Michael Brown</h4>
                    <p className="template-single-title">Project Manager</p>
                    <div className="template-single-contact">
                      <span>📧 email@mail.com</span>
                      <span>📱 +353 85 123 4567</span>
                      <span>📍 Cork, Ireland</span>
                    </div>
                  </div>
                  <div className="template-single-body">
                    <div className="template-content-section">
                      <h5 className="template-section-title" style={{ color: template.color }}>Professional Summary</h5>
                      <p className="template-summary">Experienced project manager with 8+ years leading cross-functional teams...</p>
                    </div>
                    <div className="template-content-section">
                      <h5 className="template-section-title" style={{ color: template.color }}>Experience</h5>
                      <p className="template-job-title">Senior Project Manager</p>
                      <p className="template-company">Enterprise Solutions Ltd • 2018-Present</p>
                      <ul className="template-bullets">
                        <li>Managed projects worth €5M+</li>
                        <li>Led agile transformation</li>
                      </ul>
                    </div>
                    <div className="template-content-section">
                      <h5 className="template-section-title" style={{ color: template.color }}>Education</h5>
                      <p className="template-job-title">MBA Business Administration</p>
                      <p className="template-company">UCD Michael Smurfit</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="template-info">
              <div className="template-name">{template.name}</div>
              <div className="template-badges">
                <Badge variant="secondary" className="template-category">
                  {template.category}
                </Badge>
                <Badge variant="outline" className="template-layout">
                  {template.layout === 'two-column' ? '2-Column' : template.layout === 'creative' ? 'Creative' : 'Classic'}
                </Badge>
              </div>
              <p className="template-description">{template.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;