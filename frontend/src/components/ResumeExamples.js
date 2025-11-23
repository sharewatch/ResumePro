import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Search, Download, Eye, Filter, X } from 'lucide-react';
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
    preview: {
      name: 'Sarah Johnson',
      title: 'Senior Product Manager',
      email: 'sarah.johnson@email.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      linkedin: 'linkedin.com/in/sarahjohnson',
      summary: 'Results-driven product manager with 8+ years of experience leading cross-functional teams to deliver innovative solutions. Proven track record of increasing user engagement by 40% and revenue by $2M annually. Expert in agile methodologies, product strategy, and stakeholder management.',
      experience: [
        {
          title: 'Senior Product Manager',
          company: 'Tech Corp',
          location: 'San Francisco, CA',
          period: '2020 - Present',
          highlights: [
            'Led product strategy for flagship product serving 5M+ users, resulting in 40% increase in user engagement',
            'Managed cross-functional team of 15 engineers, designers, and data analysts',
            'Drove $2M in annual recurring revenue through new feature launches',
            'Implemented OKR framework improving team alignment and delivery speed by 30%',
            'Conducted user research with 200+ customers to inform product roadmap'
          ]
        },
        {
          title: 'Product Manager',
          company: 'StartupXYZ',
          location: 'San Francisco, CA',
          period: '2018 - 2020',
          highlights: [
            'Launched 3 major features increasing customer retention by 25%',
            'Collaborated with engineering team of 10 to deliver products on time',
            'Analyzed user data to identify opportunities, driving 15% revenue growth',
            'Facilitated sprint planning and retrospectives for agile team'
          ]
        },
        {
          title: 'Associate Product Manager',
          company: 'Enterprise Solutions Inc',
          location: 'Palo Alto, CA',
          period: '2016 - 2018',
          highlights: [
            'Supported senior PM in managing B2B SaaS product with 500+ enterprise clients',
            'Created product documentation and user guides',
            'Gathered requirements from stakeholders and translated into user stories',
            'Monitored key metrics and prepared monthly reports for leadership'
          ]
        }
      ],
      education: [
        {
          degree: 'MBA, Business Administration',
          school: 'Stanford Graduate School of Business',
          location: 'Stanford, CA',
          year: '2016'
        },
        {
          degree: 'BS in Computer Science',
          school: 'University of California, Berkeley',
          location: 'Berkeley, CA',
          year: '2014'
        }
      ],
      skills: ['Product Strategy', 'Agile/Scrum', 'User Research', 'Data Analysis', 'Stakeholder Management', 'Roadmap Planning', 'Jira', 'SQL', 'A/B Testing', 'Wireframing']
    }
  },
  {
    id: 2,
    title: 'Software Engineer',
    category: 'Engineering',
    level: 'Mid-Level',
    industry: 'Technology',
    description: 'Full-stack developer specializing in React and Node.js',
    keywords: ['JavaScript', 'React', 'Node.js', 'AWS'],
    preview: {
      name: 'Michael Chen',
      title: 'Full-Stack Software Engineer',
      email: 'michael.chen@email.com',
      phone: '+1 (555) 234-5678',
      location: 'Seattle, WA',
      linkedin: 'linkedin.com/in/michaelchen',
      summary: 'Passionate full-stack developer with 5+ years building scalable web applications. Expert in React, Node.js, and cloud infrastructure with a focus on clean code and user experience. Proven ability to deliver high-quality software that serves millions of users.',
      experience: [
        {
          title: 'Senior Software Engineer',
          company: 'StartupXYZ',
          location: 'Seattle, WA',
          period: '2021 - Present',
          highlights: [
            'Built and deployed microservices architecture handling 100K+ daily requests with 99.9% uptime',
            'Reduced page load time by 60% through code optimization and lazy loading',
            'Led migration from monolith to microservices, improving deployment frequency by 10x',
            'Mentored 5 junior developers through code reviews and pair programming sessions',
            'Implemented CI/CD pipeline using GitHub Actions, reducing deployment time by 80%'
          ]
        },
        {
          title: 'Software Engineer',
          company: 'Tech Solutions Inc',
          location: 'Seattle, WA',
          period: '2019 - 2021',
          highlights: [
            'Developed React components used across 15+ products serving 2M+ users',
            'Built RESTful APIs using Node.js and Express, processing 50K requests/day',
            'Implemented automated testing achieving 85% code coverage',
            'Collaborated with designers to create pixel-perfect UI implementations',
            'Optimized database queries reducing response time by 40%'
          ]
        },
        {
          title: 'Junior Developer',
          company: 'Digital Agency',
          location: 'Portland, OR',
          period: '2018 - 2019',
          highlights: [
            'Built responsive websites for 20+ clients using React and CSS',
            'Integrated third-party APIs including Stripe, SendGrid, and Google Maps',
            'Fixed bugs and added features to existing codebases',
            'Participated in daily standups and sprint planning meetings'
          ]
        }
      ],
      education: [
        {
          degree: 'BS in Computer Science',
          school: 'University of Washington',
          location: 'Seattle, WA',
          year: '2018'
        }
      ],
      skills: ['React', 'Node.js', 'TypeScript', 'JavaScript', 'AWS', 'MongoDB', 'PostgreSQL', 'Docker', 'Kubernetes', 'Git', 'REST APIs', 'GraphQL']
    }
  },
  {
    id: 3,
    title: 'Marketing Manager',
    category: 'Marketing',
    level: 'Mid-Level',
    industry: 'Marketing',
    description: 'Digital marketing expert with proven track record in growth',
    keywords: ['SEO', 'Content Marketing', 'Analytics', 'Campaign Management'],
    preview: {
      name: 'Siobhan Griffin',
      title: 'Digital Marketing Manager',
      email: 'siobhan.griffin@email.com',
      phone: '+353 (85) 123-4567',
      location: 'Dublin, Ireland',
      linkedin: 'linkedin.com/in/siobhangriffin',
      summary: 'Creative marketing professional with 6+ years driving growth through data-driven campaigns. Expertise in SEO, content marketing, and performance analytics. Proven track record of increasing organic traffic by 150% and managing €500K annual marketing budgets.',
      experience: [
        {
          title: 'Marketing Manager',
          company: 'Growth Digital Ltd',
          location: 'Dublin, Ireland',
          period: '2020 - Present',
          highlights: [
            'Increased organic traffic by 150% through comprehensive SEO strategy',
            'Managed €500K annual marketing budget across digital channels',
            'Led team of 8 marketing specialists across content, social, and paid ads',
            'Implemented marketing automation increasing lead generation by 60%',
            'Launched 15+ successful campaigns achieving average ROI of 300%'
          ]
        },
        {
          title: 'Digital Marketing Specialist',
          company: 'Tech Innovators Ireland',
          location: 'Cork, Ireland',
          period: '2018 - 2020',
          highlights: [
            'Developed content strategy generating 100K monthly website visitors',
            'Managed PPC campaigns with €200K budget, achieving 4:1 ROAS',
            'Created email marketing campaigns with 25% average open rate',
            'Analyzed campaign performance using Google Analytics and Tableau',
            'Collaborated with sales team to create qualified lead pipeline'
          ]
        },
        {
          title: 'Marketing Coordinator',
          company: 'Digital Solutions Co',
          location: 'Galway, Ireland',
          period: '2017 - 2018',
          highlights: [
            'Managed social media accounts growing followers by 200%',
            'Created blog content and marketing materials for product launches',
            'Coordinated events and webinars with 500+ attendees',
            'Assisted in market research and competitive analysis'
          ]
        }
      ],
      education: [
        {
          degree: 'MSc in Digital Marketing',
          school: 'Dublin City University',
          location: 'Dublin, Ireland',
          year: '2017'
        },
        {
          degree: 'BA in Business Studies',
          school: 'University College Cork',
          location: 'Cork, Ireland',
          year: '2015'
        }
      ],
      skills: ['SEO', 'Google Analytics', 'Content Strategy', 'Social Media Marketing', 'PPC', 'Email Marketing', 'HubSpot', 'WordPress', 'Adobe Creative Suite', 'Data Analysis']
    }
  },
  {
    id: 4,
    title: 'Data Scientist',
    category: 'Data Science',
    level: 'Senior',
    industry: 'Technology',
    description: 'Data scientist with expertise in machine learning and statistical analysis',
    keywords: ['Python', 'Machine Learning', 'SQL', 'Data Visualization'],
    preview: {
      name: 'Dermot O\'Donovan',
      title: 'Senior Data Scientist',
      email: 'dermot.odonovan@email.com',
      phone: '+353 (86) 234-5678',
      location: 'Dublin, Ireland',
      linkedin: 'linkedin.com/in/dermotodonovan',
      summary: 'Data scientist with 7+ years applying machine learning to solve complex business problems. Specialized in predictive modeling, statistical analysis, and turning data into actionable insights. Led projects improving prediction accuracy by 35% and delivering €2M in cost savings.',
      experience: [
        {
          title: 'Senior Data Scientist',
          company: 'DataTech Ireland',
          location: 'Dublin, Ireland',
          period: '2019 - Present',
          highlights: [
            'Built ML models improving prediction accuracy by 35%, saving €2M annually',
            'Analyzed datasets with 10M+ records using Python, SQL, and Spark',
            'Presented insights and recommendations to C-level executives monthly',
            'Led team of 4 data scientists on customer churn prediction project',
            'Developed automated reporting dashboards using Tableau and PowerBI'
          ]
        },
        {
          title: 'Data Scientist',
          company: 'Financial Analytics Ltd',
          location: 'Dublin, Ireland',
          period: '2017 - 2019',
          highlights: [
            'Created predictive models for fraud detection with 92% accuracy',
            'Performed A/B testing analysis for product features',
            'Built ETL pipelines processing 1M+ daily transactions',
            'Collaborated with engineering team to deploy ML models to production',
            'Conducted statistical analysis for business strategy initiatives'
          ]
        },
        {
          title: 'Junior Data Analyst',
          company: 'Tech Solutions Ireland',
          location: 'Cork, Ireland',
          period: '2016 - 2017',
          highlights: [
            'Created SQL queries and reports for business stakeholders',
            'Analyzed customer behavior data to identify trends',
            'Built dashboards using Excel and Tableau',
            'Supported senior data scientists with data cleaning and preparation'
          ]
        }
      ],
      education: [
        {
          degree: 'MSc in Data Science',
          school: 'Trinity College Dublin',
          location: 'Dublin, Ireland',
          year: '2016'
        },
        {
          degree: 'BSc in Mathematics & Statistics',
          school: 'University College Dublin',
          location: 'Dublin, Ireland',
          year: '2014'
        }
      ],
      skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow', 'Tableau', 'Statistics', 'R', 'Spark', 'AWS', 'PowerBI', 'Scikit-learn', 'Deep Learning']
    }
  },
  {
    id: 5,
    title: 'UX/UI Designer',
    category: 'Design',
    level: 'Mid-Level',
    industry: 'Design',
    description: 'Creative designer focused on user-centered design solutions',
    keywords: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    preview: {
      name: 'Orla Byrne',
      title: 'UX/UI Designer',
      email: 'orla.byrne@email.com',
      phone: '+353 (87) 345-6789',
      location: 'Dublin, Ireland',
      linkedin: 'linkedin.com/in/orlabyrne',
      summary: 'User-centered designer with 5+ years creating intuitive digital experiences. Skilled in user research, prototyping, and design systems. Increased user satisfaction by 45% through redesigns and conducted 50+ user research sessions to inform product decisions.',
      experience: [
        {
          title: 'UX/UI Designer',
          company: 'Design Studio Dublin',
          location: 'Dublin, Ireland',
          period: '2020 - Present',
          highlights: [
            'Redesigned mobile app increasing user satisfaction score from 3.2 to 4.6',
            'Created comprehensive design system used across 10+ products',
            'Conducted 50+ user research sessions including interviews and usability tests',
            'Led design sprints with cross-functional teams',
            'Delivered 30+ high-fidelity prototypes using Figma and Adobe XD'
          ]
        },
        {
          title: 'Product Designer',
          company: 'Tech Startup Ireland',
          location: 'Cork, Ireland',
          period: '2019 - 2020',
          highlights: [
            'Designed user interfaces for web and mobile applications',
            'Created wireframes, mockups, and interactive prototypes',
            'Collaborated with developers to ensure design implementation accuracy',
            'Conducted competitive analysis and user testing sessions',
            'Maintained design documentation and style guides'
          ]
        },
        {
          title: 'Junior Designer',
          company: 'Creative Agency',
          location: 'Galway, Ireland',
          period: '2018 - 2019',
          highlights: [
            'Designed marketing materials and website layouts for clients',
            'Created brand identities including logos and color schemes',
            'Assisted senior designers with client projects',
            'Learned Figma, Sketch, and Adobe Creative Suite'
          ]
        }
      ],
      education: [
        {
          degree: 'MA in Interaction Design',
          school: 'National College of Art and Design',
          location: 'Dublin, Ireland',
          year: '2018'
        },
        {
          degree: 'BA in Visual Communications',
          school: 'Technological University Dublin',
          location: 'Dublin, Ireland',
          year: '2016'
        }
      ],
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Adobe XD', 'Wireframing', 'Sketch', 'InVision', 'Usability Testing', 'Information Architecture']
    }
  },
  {
    id: 6,
    title: 'Financial Analyst',
    category: 'Finance',
    level: 'Entry',
    industry: 'Finance',
    description: 'Detail-oriented analyst with strong financial modeling skills',
    keywords: ['Excel', 'Financial Modeling', 'Forecasting', 'Reporting'],
    preview: {
      name: 'Andrew Martinez',
      title: 'Financial Analyst',
      summary: 'Detail-oriented financial analyst with 3+ years experience in financial modeling and forecasting. Strong Excel skills and analytical mindset.',
      experience: [
        {
          title: 'Financial Analyst',
          company: 'Finance Corp',
          period: '2021 - Present',
          highlights: [
            'Created financial models for $50M+ projects',
            'Improved forecasting accuracy by 25%',
            'Generated monthly reports for senior management'
          ]
        }
      ],
      skills: ['Excel', 'Financial Modeling', 'Forecasting', 'PowerPoint', 'SQL', 'Python']
    }
  },
  {
    id: 7,
    title: 'HR Manager',
    category: 'Human Resources',
    level: 'Senior',
    industry: 'HR',
    description: 'Strategic HR leader with expertise in talent acquisition',
    keywords: ['Recruitment', 'Employee Relations', 'HRIS', 'Performance Management'],
    preview: {
      name: 'Lisa Anderson',
      title: 'HR Manager',
      summary: 'Strategic HR leader with 8+ years building high-performing teams. Expert in recruitment, employee relations, and organizational development.',
      experience: [
        {
          title: 'HR Manager',
          company: 'Tech Company',
          period: '2019 - Present',
          highlights: [
            'Reduced time-to-hire by 40%',
            'Managed recruitment for 100+ positions annually',
            'Implemented new HRIS system'
          ]
        }
      ],
      skills: ['Recruitment', 'Employee Relations', 'HRIS', 'Performance Management', 'Training', 'Compliance']
    }
  },
  {
    id: 8,
    title: 'Sales Executive',
    category: 'Sales',
    level: 'Mid-Level',
    industry: 'Sales',
    description: 'Top-performing sales professional with consistent quota achievement',
    keywords: ['B2B Sales', 'Salesforce', 'Negotiation', 'Account Management'],
    preview: {
      name: 'Robert Williams',
      title: 'Sales Executive',
      summary: 'Top-performing sales executive with 6+ years consistently exceeding quota. Expert in B2B sales, negotiation, and account management.',
      experience: [
        {
          title: 'Sales Executive',
          company: 'Sales Corp',
          period: '2020 - Present',
          highlights: [
            'Exceeded quota by 150% for 3 consecutive years',
            'Closed deals worth $5M+ annually',
            'Managed portfolio of 50+ enterprise clients'
          ]
        }
      ],
      skills: ['B2B Sales', 'Salesforce', 'Negotiation', 'Account Management', 'Pipeline Management', 'CRM']
    }
  },
  {
    id: 9,
    title: 'Project Manager',
    category: 'Project Management',
    level: 'Senior',
    industry: 'Technology',
    description: 'PMP-certified project manager with experience in complex initiatives',
    keywords: ['PMP', 'Scrum', 'Risk Management', 'Budget Planning'],
    preview: {
      name: 'Jennifer Brown',
      title: 'Senior Project Manager',
      summary: 'PMP-certified project manager with 9+ years leading complex, cross-functional initiatives. Proven ability to deliver projects on time and under budget.',
      experience: [
        {
          title: 'Senior Project Manager',
          company: 'Global Tech',
          period: '2018 - Present',
          highlights: [
            'Led 20+ projects with budgets up to $3M',
            'Achieved 95% on-time delivery rate',
            'Managed teams of 30+ across multiple locations'
          ]
        }
      ],
      skills: ['PMP', 'Scrum', 'Risk Management', 'Budget Planning', 'Agile', 'Stakeholder Management']
    }
  },
  {
    id: 10,
    title: 'Content Writer',
    category: 'Content',
    level: 'Entry',
    industry: 'Marketing',
    description: 'Creative writer with strong storytelling and SEO skills',
    keywords: ['Content Writing', 'SEO', 'Blogging', 'Copywriting'],
    preview: {
      name: 'Alexandra Green',
      title: 'Content Writer',
      summary: 'Creative content writer with 3+ years crafting engaging stories. Skilled in SEO, blogging, and copywriting across multiple industries.',
      experience: [
        {
          title: 'Content Writer',
          company: 'Content Agency',
          period: '2021 - Present',
          highlights: [
            'Published 200+ articles generating 500K+ monthly views',
            'Improved organic traffic by 120% through SEO optimization',
            'Created content for 20+ clients across various industries'
          ]
        }
      ],
      skills: ['Content Writing', 'SEO', 'Blogging', 'Copywriting', 'WordPress', 'Social Media']
    }
  }
];

const categories = ['All', 'Technology', 'Marketing', 'Design', 'Finance', 'HR', 'Sales'];
const levels = ['All', 'Entry', 'Mid-Level', 'Senior'];

const ResumeExamples = ({ onUseTemplate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [previewExample, setPreviewExample] = useState(null);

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
                  onClick={() => setPreviewExample(example)}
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

      {/* Preview Modal */}
      {previewExample && (
        <div className="preview-modal-overlay" onClick={() => setPreviewExample(null)}>
          <div className="preview-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setPreviewExample(null)}>
              <X size={24} />
            </button>

            <div className="preview-content">
              <div className="preview-header">
                <div className="preview-badges">
                  <Badge variant="secondary">{previewExample.level}</Badge>
                  <Badge variant="outline">{previewExample.category}</Badge>
                </div>
                <h2>{previewExample.title}</h2>
                <p className="preview-description">{previewExample.description}</p>
              </div>

              <div className="preview-resume">
                <div className="resume-preview-header">
                  <h1>{previewExample.preview.name}</h1>
                  <h2>{previewExample.preview.title}</h2>
                  {previewExample.preview.email && (
                    <div className="contact-info">
                      <span>{previewExample.preview.email}</span>
                      {previewExample.preview.phone && <span> • {previewExample.preview.phone}</span>}
                      {previewExample.preview.location && <span> • {previewExample.preview.location}</span>}
                      {previewExample.preview.linkedin && <span> • {previewExample.preview.linkedin}</span>}
                    </div>
                  )}
                </div>

                <div className="resume-preview-section">
                  <h3>Professional Summary</h3>
                  <p>{previewExample.preview.summary}</p>
                </div>

                <div className="resume-preview-section">
                  <h3>Experience</h3>
                  {previewExample.preview.experience.map((exp, idx) => (
                    <div key={idx} className="experience-item">
                      <div className="exp-header">
                        <strong>{exp.title}</strong>
                        <span>{exp.period}</span>
                      </div>
                      <div className="exp-company">
                        {exp.company}
                        {exp.location && <span> • {exp.location}</span>}
                      </div>
                      <ul className="exp-highlights">
                        {exp.highlights.map((highlight, hIdx) => (
                          <li key={hIdx}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {previewExample.preview.education && (
                  <div className="resume-preview-section">
                    <h3>Education</h3>
                    {previewExample.preview.education.map((edu, idx) => (
                      <div key={idx} className="education-item">
                        <div className="edu-header">
                          <strong>{edu.degree}</strong>
                          <span>{edu.year}</span>
                        </div>
                        <div className="edu-school">
                          {edu.school}
                          {edu.location && <span> • {edu.location}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="resume-preview-section">
                  <h3>Skills</h3>
                  <div className="skills-list">
                    {previewExample.preview.skills.map((skill, idx) => (
                      <span key={idx} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="preview-actions">
                <Button 
                  variant="outline"
                  onClick={() => setPreviewExample(null)}
                >
                  Close
                </Button>
                <Button 
                  onClick={() => {
                    onUseTemplate && onUseTemplate(previewExample);
                    setPreviewExample(null);
                  }}
                >
                  <Download size={16} />
                  Use This Template
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeExamples;
