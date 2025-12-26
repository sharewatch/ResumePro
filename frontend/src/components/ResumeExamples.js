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
            'Analysed user data to identify opportunities, driving 15% revenue growth',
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
            'Optimised database queries reducing response time by 40%'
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
            'Analysed campaign performance using Google Analytics and Tableau',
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
            'Analysed datasets with 10M+ records using Python, SQL, and Spark',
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
            'Analysed customer behaviour data to identify trends',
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
      name: 'Brian Hanrahan',
      title: 'Financial Analyst',
      email: 'brian.hanrahan@email.com',
      phone: '+353 (88) 456-7890',
      location: 'Dublin, Ireland',
      linkedin: 'linkedin.com/in/brianhanrahan',
      summary: 'Detail-oriented financial analyst with 3+ years experience in financial modeling and forecasting. Strong Excel and analytical skills with proven ability to improve forecasting accuracy by 25% and support €50M+ project decisions.',
      experience: [
        {
          title: 'Financial Analyst',
          company: 'Finance Solutions Ltd',
          location: 'Dublin, Ireland',
          period: '2021 - Present',
          highlights: [
            'Created financial models for €50M+ capital investment projects',
            'Improved forecasting accuracy by 25% through enhanced methodologies',
            'Generated monthly financial reports for senior management review',
            'Analysed variance between actual and budgeted performance',
            'Supported M&A due diligence for 3 acquisition targets'
          ]
        },
        {
          title: 'Junior Financial Analyst',
          company: 'Corporate Finance Ireland',
          location: 'Dublin, Ireland',
          period: '2020 - 2021',
          highlights: [
            'Prepared financial statements and management reports',
            'Built Excel models for budget planning and analysis',
            'Conducted market research and competitor analysis',
            'Assisted with quarterly financial close process',
            'Maintained financial databases and reporting systems'
          ]
        },
        {
          title: 'Finance Intern',
          company: 'Investment Bank Dublin',
          location: 'Dublin, Ireland',
          period: '2019 - 2020',
          highlights: [
            'Supported analysts with data gathering and analysis',
            'Created PowerPoint presentations for client meetings',
            'Learned financial modeling and valuation techniques',
            'Participated in team meetings and client calls'
          ]
        }
      ],
      education: [
        {
          degree: 'MSc in Finance',
          school: 'University College Dublin',
          location: 'Dublin, Ireland',
          year: '2020'
        },
        {
          degree: 'BCom in Accounting & Finance',
          school: 'Dublin City University',
          location: 'Dublin, Ireland',
          year: '2018'
        }
      ],
      skills: ['Excel', 'Financial Modeling', 'Forecasting', 'PowerPoint', 'SQL', 'Python', 'Bloomberg Terminal', 'Financial Analysis', 'Valuation', 'Data Analysis']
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
      name: 'Roisin McDonogh',
      title: 'HR Manager',
      email: 'roisin.mcdonogh@email.com',
      phone: '+353 (89) 567-8901',
      location: 'Cork, Ireland',
      linkedin: 'linkedin.com/in/roisinmcdonogh',
      summary: 'Strategic HR leader with 8+ years building high-performing teams. Expert in recruitment, employee relations, and organizational development. Reduced time-to-hire by 40%, managed recruitment for 100+ positions annually, and led successful HRIS implementation.',
      experience: [
        {
          title: 'HR Manager',
          company: 'Tech Company Ireland',
          location: 'Cork, Ireland',
          period: '2019 - Present',
          highlights: [
            'Reduced time-to-hire by 40% through process optimization',
            'Managed recruitment for 100+ positions across all levels',
            'Implemented new HRIS system (Workday) for 500+ employees',
            'Led employee engagement initiatives improving satisfaction by 30%',
            'Developed training programs attended by 200+ staff members'
          ]
        },
        {
          title: 'Senior HR Specialist',
          company: 'Manufacturing Corp',
          location: 'Limerick, Ireland',
          period: '2017 - 2019',
          highlights: [
            'Recruited 50+ positions including technical and management roles',
            'Managed employee relations cases and conflict resolution',
            'Conducted performance reviews for 100+ employees',
            'Implemented succession planning for key positions',
            'Ensured compliance with Irish employment law'
          ]
        },
        {
          title: 'HR Coordinator',
          company: 'Retail Solutions Ltd',
          location: 'Galway, Ireland',
          period: '2015 - 2017',
          highlights: [
            'Coordinated recruitment process from job posting to offer',
            'Managed onboarding for 30+ new hires quarterly',
            'Maintained HR records and employee files',
            'Assisted with payroll processing and benefits administration'
          ]
        }
      ],
      education: [
        {
          degree: 'MSc in Human Resource Management',
          school: 'University of Limerick',
          location: 'Limerick, Ireland',
          year: '2015'
        },
        {
          degree: 'BA in Business & Management',
          school: 'National University of Ireland Galway',
          location: 'Galway, Ireland',
          year: '2013'
        }
      ],
      skills: ['Recruitment', 'Employee Relations', 'HRIS', 'Performance Management', 'Training & Development', 'Employment Law', 'Workday', 'Talent Acquisition', 'Change Management', 'Compensation']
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
      name: 'Clem Ryan',
      title: 'Sales Executive',
      email: 'clem.ryan@email.com',
      phone: '+353 (86) 678-9012',
      location: 'Dublin, Ireland',
      linkedin: 'linkedin.com/in/clemryan',
      summary: 'Top-performing sales executive with 6+ years consistently exceeding quota. Expert in B2B sales, negotiation, and account management. Exceeded quota by 150% for 3 consecutive years, closed deals worth €5M+ annually, and managed portfolio of 50+ enterprise clients.',
      experience: [
        {
          title: 'Sales Executive',
          company: 'SaaS Solutions Ireland',
          location: 'Dublin, Ireland',
          period: '2020 - Present',
          highlights: [
            'Exceeded quarterly quota by average of 150% for 12 consecutive quarters',
            'Closed deals worth €5M+ in annual recurring revenue',
            'Managed portfolio of 50+ enterprise clients across Ireland and UK',
            'Achieved 95% client retention rate through relationship management',
            'Mentored 3 junior sales representatives'
          ]
        },
        {
          title: 'Account Executive',
          company: 'Software Company Ltd',
          location: 'Cork, Ireland',
          period: '2018 - 2020',
          highlights: [
            'Generated €2M in new business revenue over 2 years',
            'Built pipeline of 100+ qualified opportunities',
            'Conducted 200+ product demonstrations and presentations',
            'Negotiated contracts with companies ranging from €50K to €500K',
            'Collaborated with marketing on lead generation campaigns'
          ]
        },
        {
          title: 'Business Development Representative',
          company: 'Tech Startup Dublin',
          location: 'Dublin, Ireland',
          period: '2017 - 2018',
          highlights: [
            'Generated 50+ qualified leads monthly through cold calling',
            'Scheduled 100+ discovery meetings for account executives',
            'Maintained CRM database with 500+ prospects',
            'Achieved 120% of lead generation target'
          ]
        }
      ],
      education: [
        {
          degree: 'BSc in Business & Marketing',
          school: 'Trinity College Dublin',
          location: 'Dublin, Ireland',
          year: '2017'
        }
      ],
      skills: ['B2B Sales', 'Salesforce', 'Negotiation', 'Account Management', 'Pipeline Management', 'CRM', 'Cold Calling', 'Presentation Skills', 'Contract Negotiation', 'Sales Strategy']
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
      name: 'Cliodhna Batt',
      title: 'Senior Project Manager',
      email: 'cliodhna.batt@email.com',
      phone: '+353 (87) 789-0123',
      location: 'Dublin, Ireland',
      linkedin: 'linkedin.com/in/cliodhna.batt',
      summary: 'PMP-certified project manager with 9+ years leading complex, cross-functional initiatives. Proven ability to deliver projects on time and under budget. Led 20+ projects with budgets up to €3M, achieved 95% on-time delivery rate, and managed teams of 30+ across multiple locations.',
      experience: [
        {
          title: 'Senior Project Manager',
          company: 'Global Tech Ireland',
          location: 'Dublin, Ireland',
          period: '2018 - Present',
          highlights: [
            'Led 20+ projects with budgets ranging from €500K to €3M',
            'Achieved 95% on-time project delivery rate across portfolio',
            'Managed cross-functional teams of 30+ across Ireland, UK, and US',
            'Implemented agile methodologies reducing delivery time by 25%',
            'Mentored 5 junior project managers on best practices'
          ]
        },
        {
          title: 'Project Manager',
          company: 'Consulting Firm Ltd',
          location: 'Cork, Ireland',
          period: '2016 - 2018',
          highlights: [
            'Delivered 10+ client projects in financial services sector',
            'Managed project budgets up to €1M',
            'Coordinated with stakeholders across multiple organizations',
            'Created detailed project plans, schedules, and status reports',
            'Identified and mitigated project risks proactively'
          ]
        },
        {
          title: 'Project Coordinator',
          company: 'Software Development Co',
          location: 'Galway, Ireland',
          period: '2014 - 2016',
          highlights: [
            'Supported senior PMs on software development projects',
            'Organized project meetings and maintained documentation',
            'Tracked project milestones and deliverables',
            'Coordinated with development teams on sprint planning'
          ]
        }
      ],
      education: [
        {
          degree: 'PMP Certification',
          school: 'Project Management Institute',
          location: 'Remote',
          year: '2017'
        },
        {
          degree: 'MSc in Project Management',
          school: 'Dublin City University',
          location: 'Dublin, Ireland',
          year: '2014'
        },
        {
          degree: 'BEng in Computer Engineering',
          school: 'University College Cork',
          location: 'Cork, Ireland',
          year: '2012'
        }
      ],
      skills: ['PMP', 'Scrum', 'Risk Management', 'Budget Planning', 'Agile', 'Stakeholder Management', 'JIRA', 'Microsoft Project', 'Team Leadership', 'Strategic Planning']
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
      name: 'Jane Brierley',
      title: 'Content Writer',
      email: 'jane.brierley@email.com',
      phone: '+353 (85) 890-1234',
      location: 'Galway, Ireland',
      linkedin: 'linkedin.com/in/janebrierley',
      summary: 'Creative content writer with 3+ years crafting engaging stories. Skilled in SEO, blogging, and copywriting across multiple industries. Published 200+ articles generating 500K+ monthly views, improved organic traffic by 120%, and created content for 20+ clients.',
      experience: [
        {
          title: 'Content Writer',
          company: 'Content Agency Ireland',
          location: 'Galway, Ireland',
          period: '2021 - Present',
          highlights: [
            'Published 200+ articles generating 500K+ monthly page views',
            'Improved organic traffic by 120% through SEO-optimized content',
            'Created content for 20+ clients across tech, finance, and healthcare',
            'Developed content calendars and editorial strategies',
            'Managed WordPress websites and published content directly'
          ]
        },
        {
          title: 'Junior Content Writer',
          company: 'Digital Marketing Co',
          location: 'Limerick, Ireland',
          period: '2020 - 2021',
          highlights: [
            'Wrote blog posts, website copy, and social media content',
            'Conducted keyword research for SEO optimization',
            'Edited and proofread content from other writers',
            'Collaborated with designers on visual content',
            'Managed email newsletters with 10K+ subscribers'
          ]
        },
        {
          title: 'Freelance Writer',
          company: 'Self-Employed',
          location: 'Galway, Ireland',
          period: '2019 - 2020',
          highlights: [
            'Wrote articles for various blogs and online publications',
            'Built portfolio of 50+ published pieces',
            'Learned SEO best practices and content marketing',
            'Managed client relationships and project deadlines'
          ]
        }
      ],
      education: [
        {
          degree: 'BA in English Literature & Creative Writing',
          school: 'National University of Ireland Galway',
          location: 'Galway, Ireland',
          year: '2019'
        }
      ],
      skills: ['Content Writing', 'SEO', 'Blogging', 'Copywriting', 'WordPress', 'Social Media', 'Editing', 'Proofreading', 'Google Analytics', 'Content Strategy']
    }
  }
];

const categories = [
  { id: 'All', label: 'All Industries', icon: '🌐', count: 10 },
  { id: 'Technology', label: 'Technology', icon: '💻', count: 2 },
  { id: 'Marketing', label: 'Marketing', icon: '📈', count: 2 },
  { id: 'Design', label: 'Design', icon: '🎨', count: 1 },
  { id: 'Finance', label: 'Finance', icon: '💰', count: 1 },
  { id: 'HR', label: 'Human Resources', icon: '👥', count: 1 },
  { id: 'Sales', label: 'Sales', icon: '🤝', count: 1 },
  { id: 'Project Management', label: 'Project Management', icon: '📋', count: 1 },
];

const levels = ['All', 'Entry', 'Mid-Level', 'Senior'];

const stats = [
  { value: '50+', label: 'Resume Examples', icon: '📄' },
  { value: '15+', label: 'Industries Covered', icon: '🏢' },
  { value: '100%', label: 'ATS-Optimized', icon: '✅' },
  { value: '2026', label: 'Updated', icon: '🔄' },
];

const ResumeExamples = ({ onUseTemplate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [previewExample, setPreviewExample] = useState(null);

  const filteredExamples = resumeExamples.filter(example => {
    const matchesSearch = example.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         example.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         example.keywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || example.industry === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || example.level === selectedLevel;
    
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="resume-examples">
      {/* Hero Header */}
      <div className="examples-hero">
        <div className="hero-badge">
          <span className="badge-icon">⭐</span>
          <span>Professionally Crafted</span>
        </div>
        <h1 className="examples-title">Resume Examples That Get Jobs</h1>
        <p className="examples-subtitle">
          Browse our collection of professionally written resume samples for every industry and experience level. 
          Each example is ATS-optimized and approved by career specialists.
        </p>
        
        {/* Stats Bar */}
        <div className="stats-bar">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-item">
              <span className="stat-icon">{stat.icon}</span>
              <div className="stat-content">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="category-tabs-container">
        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-tab ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <span className="tab-icon">{cat.icon}</span>
              <span className="tab-label">{cat.label}</span>
              {cat.id !== 'All' && <span className="tab-count">{cat.count}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="filters-bar">
        <div className="search-box">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search by job title, skill, or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-controls">
          <div className="filter-item">
            <label>Experience Level</label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="filter-select"
            >
              {levels.map(level => (
                <option key={level} value={level}>{level === 'All' ? 'All Levels' : level}</option>
              ))}
            </select>
          </div>
          
          <button 
            className="clear-filters"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSelectedLevel('All');
            }}
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Results Header */}
      <div className="results-header">
        <div className="results-count">
          <span className="count-number">{filteredExamples.length}</span>
          <span className="count-text">resume examples found</span>
        </div>
        <p className="results-tip">
          💡 <strong>Tip:</strong> Click "Use This Template" to instantly start building your own resume
        </p>
      </div>

      {/* Examples Grid */}
      <div className="examples-grid">
        {filteredExamples.map(example => (
          <Card key={example.id} className="example-card">
            <div className="example-image-container">
              <div className={`realistic-resume-preview style-${(example.id % 5) + 1}`}>
                {/* Photo for applicable styles */}
                {(example.id % 5) === 2 && (
                  <div className="resume-photo">
                    <div className="photo-placeholder">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                  </div>
                )}
                
                <div className="resume-header-section">
                  <h3 className="resume-name">{example.preview?.name || 'John Doe'}</h3>
                  <p className="resume-title">{example.preview?.title || example.title}</p>
                  <div className="resume-contact">
                    <span>📧 {example.preview?.email?.split('@')[0]}@...</span>
                    <span>📱 {example.preview?.phone?.substring(0, 10)}...</span>
                    <span>📍 {example.preview?.location || 'Ireland'}</span>
                  </div>
                </div>

                <div className="resume-section">
                  <h4 className="section-heading">Professional Summary</h4>
                  <div className="section-content">
                    <p className="summary-text">{example.preview?.summary?.substring(0, 80)}...</p>
                  </div>
                </div>

                <div className="resume-section">
                  <h4 className="section-heading">Experience</h4>
                  <div className="section-content">
                    <p className="job-title">{example.preview?.experience?.[0]?.title || `Senior ${example.category} Specialist`}</p>
                    <p className="company-name">{example.preview?.experience?.[0]?.company || 'Tech Company Ltd'} • {example.preview?.experience?.[0]?.period || '2020 - Present'}</p>
                    <ul className="bullet-points">
                      {(example.preview?.experience?.[0]?.highlights || ['Led major projects resulting in significant improvements', 'Collaborated with cross-functional teams']).slice(0, 2).map((bullet, idx) => (
                        <li key={idx}>{bullet.substring(0, 50)}...</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="resume-section">
                  <h4 className="section-heading">Education</h4>
                  <div className="section-content">
                    <p className="job-title">{example.preview?.education?.[0]?.degree || 'Bachelor of Science'}</p>
                    <p className="company-name">{example.preview?.education?.[0]?.school || 'University'}</p>
                  </div>
                </div>

                <div className="resume-section">
                  <h4 className="section-heading">Skills</h4>
                  <div className="skills-preview">
                    {(example.preview?.skills || example.keywords).slice(0, 6).map((skill, idx) => (
                      <span key={idx} className="skill-pill">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="example-badges">
                <Badge variant="secondary" className="level-badge">{example.level}</Badge>
                <Badge variant="outline" className="category-badge">{example.industry}</Badge>
              </div>
              <div className="card-overlay">
                <Button 
                  className="overlay-btn primary"
                  onClick={() => onUseTemplate && onUseTemplate(example)}
                >
                  Use This Template
                </Button>
                <Button 
                  variant="outline"
                  className="overlay-btn secondary"
                  onClick={() => setPreviewExample(example)}
                >
                  <Eye size={16} />
                  Preview
                </Button>
              </div>
            </div>

            <div className="example-content">
              <div className="content-header">
                <h3 className="example-title">{example.title}</h3>
                <span className="ats-badge">✓ ATS-Friendly</span>
              </div>
              <p className="example-description">{example.description}</p>

              <div className="example-keywords">
                {example.keywords.slice(0, 4).map((keyword, index) => (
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
                  View Full Example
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
          <div className="empty-icon">🔍</div>
          <h3>No examples found</h3>
          <p>Try adjusting your search or filters to find what you're looking for</p>
          <Button 
            variant="outline"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSelectedLevel('All');
            }}
          >
            Clear All Filters
          </Button>
        </div>
      )}

      {/* Bottom CTA Section */}
      <div className="bottom-cta">
        <div className="cta-content">
          <h2>Ready to Build Your Resume?</h2>
          <p>Choose from our professionally designed templates and create a job-winning resume in minutes.</p>
          <div className="cta-features">
            <span>✓ ATS-Optimized Templates</span>
            <span>✓ AI-Powered Suggestions</span>
            <span>✓ Multiple Export Formats</span>
          </div>
        </div>
        <Button className="cta-button" size="lg" onClick={() => onUseTemplate && onUseTemplate(resumeExamples[0])}>
          Start Building Now
        </Button>
      </div>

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
