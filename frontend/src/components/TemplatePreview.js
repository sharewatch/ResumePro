import React from 'react';
import './TemplatePreview.css';

// Professional Template Component
export const ProfessionalPreview = ({ colorScheme = 'navy' }) => (
  <div className="resume-professional">
    <div className={`header ${colorScheme}`}>
      <h1 className="name">Peter Byrne</h1>
      <div className="title">Senior Software Engineer</div>
      <div className="contact-row">
        <span>peter.byrne@email.ie</span>
        <span>+353 87 123 4567</span>
        <span>Dublin, Ireland</span>
      </div>
    </div>
    <div className="main">
      <div className="section">
        <h2 className={`section-title ${colorScheme}`}>Professional Summary</h2>
        <p className="summary">Senior Software Engineer with 8+ years of experience designing and implementing scalable web applications. Expert in full-stack development with a focus on cloud architecture and DevOps practices.</p>
      </div>
      <div className="section">
        <h2 className={`section-title ${colorScheme}`}>Experience</h2>
        <div className="exp-item">
          <div className="exp-header">
            <div>
              <div className="job-title">Senior Software Engineer</div>
              <div className="company">Tech Ireland Ltd</div>
            </div>
            <div className="date">2021 — Present<br/>Dublin, Ireland</div>
          </div>
          <ul className="achievements">
            <li>Architected microservices platform handling 10M+ daily transactions</li>
            <li>Mentored team of 8 junior developers</li>
            <li>Reduced infrastructure costs by €200K annually</li>
          </ul>
        </div>
      </div>
      <div className="two-col">
        <div className="section">
          <h2 className={`section-title ${colorScheme}`}>Education</h2>
          <div className="edu-item">
            <div className="degree">MSc Computer Science</div>
            <div className="institution">Trinity College Dublin</div>
          </div>
        </div>
        <div className="section">
          <h2 className={`section-title ${colorScheme}`}>Skills</h2>
          <div className="skill-items">JavaScript • TypeScript • Python</div>
        </div>
      </div>
    </div>
  </div>
);

// Modern Template Component  
export const ModernPreview = ({ colorScheme = 'electric' }) => (
  <div className="resume-modern">
    <div className={`header ${colorScheme}`}>
      <h1 className="name">Siobhán O'Flynn</h1>
      <div className="title">Marketing Director</div>
      <div className="contact-grid">
        <div className="contact-item">
          <div className="contact-icon">✉</div>
          siobhan.oflynn@email.ie
        </div>
        <div className="contact-item">
          <div className="contact-icon">📍</div>
          Galway, Ireland
        </div>
      </div>
    </div>
    <div className="main">
      <div className="left-col">
        <div className="section">
          <h2 className={`section-title ${colorScheme}`}>About Me</h2>
          <p>Dynamic Marketing Director with 10+ years driving brand growth for consumer and B2B companies. Proven track record of building high-performing teams.</p>
        </div>
        <div className="section">
          <h2 className={`section-title ${colorScheme}`}>Experience</h2>
          <div className="exp-item">
            <div className="job-title">Marketing Director</div>
            <div className="company-row">
              <span className="company">Atlantic Consumer Brands</span>
              <span className="date-badge">2020 — Present</span>
            </div>
            <ul className="achievements">
              <li>Increased brand awareness by 65%</li>
              <li>Built team of 12 marketing professionals</li>
            </ul>
          </div>
        </div>
      </div>
      <div className={`right-col ${colorScheme}`}>
        <div className="section">
          <h3 className={`sidebar-title ${colorScheme}`}>Skills</h3>
          <div className="skill-tag">Brand Strategy</div>
          <div className="skill-tag">Go-to-Market</div>
          <div className="skill-tag">SEO/SEM</div>
        </div>
        <div className="section">
          <h3 className={`sidebar-title ${colorScheme}`}>Education</h3>
          <div className="degree-small">MBA Marketing</div>
          <div className="institution-small">UCD Smurfit School</div>
        </div>
      </div>
    </div>
  </div>
);

// Creative Template Component
export const CreativePreview = ({ colorScheme = 'vibrant' }) => (
  <div className="resume-creative">
    <div className={`top-banner ${colorScheme}`}></div>
    <div className={`header ${colorScheme}`}>
      <h1 className={`name ${colorScheme}`}>Lillian McCarthy</h1>
      <div className={`title ${colorScheme}`}>Lead UX Designer</div>
      <div className="contact-flex">
        <div className="contact-item">
          <div className="contact-icon">✉</div>
          lillian.mccarthy@email.ie
        </div>
        <div className="contact-item">
          <div className="contact-icon">📍</div>
          Cork, Ireland
        </div>
      </div>
    </div>
    <div className="main">
      <div className={`sidebar ${colorScheme}`}>
        <h3 className="sidebar-title">Expertise</h3>
        <div className="skill-bar">
          <div className="skill-name">Figma</div>
          <div className="skill-track">
            <div className={`skill-fill ${colorScheme}`} style={{width: '95%'}}></div>
          </div>
        </div>
        <div className="skill-bar">
          <div className="skill-name">Sketch</div>
          <div className="skill-track">
            <div className={`skill-fill ${colorScheme}`} style={{width: '90%'}}></div>
          </div>
        </div>
        <h3 className="sidebar-title">Education</h3>
        <div className={`edu-name ${colorScheme}`}>MA Interaction Design</div>
        <div className={`edu-school ${colorScheme}`}>NCAD</div>
      </div>
      <div className="content">
        <div className={`quote-box ${colorScheme}`}>
          <p>"Award-winning UX Designer crafting delightful digital experiences for 7 years."</p>
        </div>
        <div className="timeline">
          <div className={`timeline-line ${colorScheme}`}></div>
          <div className="exp-item">
            <div className={`timeline-dot ${colorScheme}`}></div>
            <div className={`job-title ${colorScheme}`}>Lead UX Designer</div>
            <div className="company-date-row">
              <span className={`company ${colorScheme}`}>Design Studio Cork</span>
              <span className={`date-pill ${colorScheme}`}>2022 — Present</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Simple Template Component
export const SimplePreview = ({ colorScheme = 'classic' }) => (
  <div className="resume-simple">
    <div className={`header ${colorScheme}`}>
      <h1 className="name">Aaron Ryan</h1>
      <div className="title">Recent Computer Science Graduate</div>
      <div className="contact-row">
        <span>aaron.ryan@email.ie</span>
        <span>+353 83 456 7890</span>
        <span>Limerick, Ireland</span>
      </div>
    </div>
    <div className="main">
      <div className="section">
        <h2 className={`section-title ${colorScheme}`}>Summary</h2>
        <p className="summary-text">Recent Computer Science graduate eager to apply academic knowledge to real-world challenges. Strong foundation in software development.</p>
      </div>
      <div className="section">
        <h2 className={`section-title ${colorScheme}`}>Experience</h2>
        <div className="exp-item">
          <div className="exp-header">
            <div>
              <div className="job-title">Software Development Intern</div>
              <div className="company">Limerick Tech Hub</div>
            </div>
            <div className="date">Jun — Sep 2024</div>
          </div>
          <ul className="achievements">
            <li>Developed automated testing suite</li>
            <li>Built data visualization dashboard</li>
          </ul>
        </div>
      </div>
      <div className="two-col">
        <div>
          <h2 className={`section-title ${colorScheme}`}>Education</h2>
          <div className="degree">BSc Computer Science</div>
          <div className="institution">University of Limerick</div>
        </div>
        <div>
          <h2 className={`section-title ${colorScheme}`}>Skills</h2>
          <div className="skill-text">Python, JavaScript, Java, React</div>
        </div>
      </div>
    </div>
  </div>
);
