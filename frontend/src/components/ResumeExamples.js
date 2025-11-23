import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Search, Download, Eye, Filter } from 'lucide-react';
import './ResumeExamples.css';

const resumeExamples = [
  {
    id: 1,
    title: 'Senior Product Manager',
    category: 'Product Management',
    level: 'Senior',
    industry: 'Technology',
    description: 'Results-driven product manager with 8+ years leading cross-functional teams',
    keywords: ['Agile', 'Product Strategy', 'Roadmap', 'Stakeholder Management'],
    image: '/examples/product-manager.png'
  },
  {
    id: 2,
    title: 'Software Engineer',
    category: 'Engineering',
    level: 'Mid-Level',
    industry: 'Technology',
    description: 'Full-stack developer specializing in React and Node.js',
    keywords: ['JavaScript', 'React', 'Node.js', 'AWS'],
    image: '/examples/software-engineer.png'
  },
  {
    id: 3,
    title: 'Marketing Manager',
    category: 'Marketing',
    level: 'Mid-Level',
    industry: 'Marketing',
    description: 'Digital marketing expert with proven track record in growth',
    keywords: ['SEO', 'Content Marketing', 'Analytics', 'Campaign Management'],
    image: '/examples/marketing-manager.png'
  },
  {
    id: 4,
    title: 'Data Scientist',
    category: 'Data Science',
    level: 'Senior',
    industry: 'Technology',
    description: 'Data scientist with expertise in machine learning and statistical analysis',
    keywords: ['Python', 'Machine Learning', 'SQL', 'Data Visualization'],
    image: '/examples/data-scientist.png'
  },
  {
    id: 5,
    title: 'UX/UI Designer',
    category: 'Design',
    level: 'Mid-Level',
    industry: 'Design',
    description: 'Creative designer focused on user-centered design solutions',
    keywords: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    image: '/examples/ux-designer.png'
  },
  {
    id: 6,
    title: 'Financial Analyst',
    category: 'Finance',
    level: 'Entry',
    industry: 'Finance',
    description: 'Detail-oriented analyst with strong financial modeling skills',
    keywords: ['Excel', 'Financial Modeling', 'Forecasting', 'Reporting'],
    image: '/examples/financial-analyst.png'
  },
  {
    id: 7,
    title: 'HR Manager',
    category: 'Human Resources',
    level: 'Senior',
    industry: 'HR',
    description: 'Strategic HR leader with expertise in talent acquisition',
    keywords: ['Recruitment', 'Employee Relations', 'HRIS', 'Performance Management'],
    image: '/examples/hr-manager.png'
  },
  {
    id: 8,
    title: 'Sales Executive',
    category: 'Sales',
    level: 'Mid-Level',
    industry: 'Sales',
    description: 'Top-performing sales professional with consistent quota achievement',
    keywords: ['B2B Sales', 'Salesforce', 'Negotiation', 'Account Management'],
    image: '/examples/sales-executive.png'
  },
  {
    id: 9,
    title: 'Project Manager',
    category: 'Project Management',
    level: 'Senior',
    industry: 'Technology',
    description: 'PMP-certified project manager with experience in complex initiatives',
    keywords: ['PMP', 'Scrum', 'Risk Management', 'Budget Planning'],
    image: '/examples/project-manager.png'
  },
  {
    id: 10,
    title: 'Content Writer',
    category: 'Content',
    level: 'Entry',
    industry: 'Marketing',
    description: 'Creative writer with strong storytelling and SEO skills',
    keywords: ['Content Writing', 'SEO', 'Blogging', 'Copywriting'],
    image: '/examples/content-writer.png'
  }
];

const categories = ['All', 'Technology', 'Marketing', 'Design', 'Finance', 'HR', 'Sales'];
const levels = ['All', 'Entry', 'Mid-Level', 'Senior'];

const ResumeExamples = ({ onUseTemplate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const filteredExamples = resumeExamples.filter(example => {
    const matchesSearch = example.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         example.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || example.industry === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || example.level === selectedLevel;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="resume-examples">
      {/* Header */}
      <div className="examples-header">
        <div className="examples-header-content">
          <h1 className="examples-title">Resume Examples Library</h1>
          <p className="examples-subtitle">
            Explore 50+ professional resume examples crafted and approved by career specialists
          </p>
        </div>

        {/* Search and Filters */}
        <div className="examples-filters">
          <div className="search-box">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search by role, skill, or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <Filter size={18} />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="filter-select"
            >
              {levels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="results-count">
        Showing {filteredExamples.length} of {resumeExamples.length} examples
      </div>

      {/* Examples Grid */}
      <div className="examples-grid">
        {filteredExamples.map(example => (
          <Card key={example.id} className="example-card">
            <div className="example-image-container">
              <div className="example-image-placeholder">
                <div className="example-preview-icon">
                  <Eye size={32} />
                </div>
              </div>
              <div className="example-badges">
                <Badge variant="secondary">{example.level}</Badge>
                <Badge variant="outline">{example.category}</Badge>
              </div>
            </div>

            <div className="example-content">
              <h3 className="example-title">{example.title}</h3>
              <p className="example-description">{example.description}</p>

              <div className="example-keywords">
                {example.keywords.map((keyword, index) => (
                  <span key={index} className="keyword-tag">
                    {keyword}
                  </span>
                ))}
              </div>

              <div className="example-actions">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => window.open(`/examples/${example.id}`, '_blank')}
                >
                  <Eye size={16} />
                  View Example
                </Button>
                <Button 
                  size="sm"
                  onClick={() => onUseTemplate && onUseTemplate(example)}
                >
                  <Download size={16} />
                  Use Template
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredExamples.length === 0 && (
        <div className="empty-state">
          <Search size={48} />
          <h3>No examples found</h3>
          <p>Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default ResumeExamples;
