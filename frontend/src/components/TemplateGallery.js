import React from 'react';
import './TemplatePreviewStyles.css';

// Professional Template - Peter Byrne
export const ProfessionalPeter = ({ colorScheme = 'navy' }) => (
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
          <div className="skills-grid">
            <div>
              <div className="skill-cat-name">Languages</div>
              <div className="skill-items">JavaScript • TypeScript • Python</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Professional Template - Dermot Griffin
export const ProfessionalDermot = ({ colorScheme = 'charcoal' }) => (
  <div className="resume-professional">
    <div className={`header ${colorScheme}`}>
      <h1 className="name">Dermot Griffin</h1>
      <div className="title">Financial Controller</div>
      <div className="contact-row">
        <span>dermot.griffin@email.ie</span>
        <span>+353 87 567 8901</span>
        <span>Dublin, Ireland</span>
      </div>
    </div>
    <div className="main">
      <div className="section">
        <h2 className={`section-title ${colorScheme}`}>Professional Summary</h2>
        <p className="summary">Experienced Financial Controller with 12+ years in multinational corporate finance. Expert in financial reporting, regulatory compliance, and strategic planning.</p>
      </div>
      <div className="section">
        <h2 className={`section-title ${colorScheme}`}>Experience</h2>
        <div className="exp-item">
          <div className="exp-header">
            <div>
              <div className="job-title">Financial Controller</div>
              <div className="company">Global Pharma Ireland</div>
            </div>
            <div className="date">2019 — Present<br/>Dublin, Ireland</div>
          </div>
          <ul className="achievements">
            <li>Implemented new ERP system reducing close from 15 to 5 days</li>
            <li>Identified €3.5M in cost savings through optimization</li>
            <li>Led team of 15 finance professionals</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

// Modern Template - Siobhán O'Flynn
export const ModernSiobhan = ({ colorScheme = 'electric' }) => (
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
              <span className={`company ${colorScheme}`}>Atlantic Consumer Brands</span>
              <span className={`date-badge ${colorScheme}`}>2020 — Present</span>
            </div>
            <ul className="achievements">
              <li>Increased brand awareness by 65%</li>
              <li>Built team of 12 marketing professionals</li>
              <li>Launched 3 new products achieving €8M revenue</li>
            </ul>
          </div>
        </div>
      </div>
      <div className={`right-col ${colorScheme}`}>
        <div className="section">
          <h3 className={`sidebar-title ${colorScheme}`}>Skills</h3>
          <div style={{marginBottom: '16px'}}>
            <div style={{fontSize: '13px', fontWeight: 600, marginBottom: '8px'}}>Strategy</div>
            <span className="skill-tag">Brand Strategy</span>
            <span className="skill-tag">Go-to-Market</span>
            <span className="skill-tag">Research</span>
          </div>
          <div>
            <div style={{fontSize: '13px', fontWeight: 600, marginBottom: '8px'}}>Digital</div>
            <span className="skill-tag">SEO/SEM</span>
            <span className="skill-tag">Social Media</span>
          </div>
        </div>
        <div className="section">
          <h3 className={`sidebar-title ${colorScheme}`}>Education</h3>
          <div style={{fontSize: '15px', fontWeight: 600}}>MBA Marketing</div>
          <div style={{fontSize: '13px', color: '#6366f1'}}>UCD Smurfit School</div>
        </div>
      </div>
    </div>
  </div>
);

// Modern Template - Jane Hanrahan
export const ModernJane = ({ colorScheme = 'ocean' }) => (
  <div className="resume-modern">
    <div className={`header ${colorScheme}`}>
      <h1 className="name">Jane Hanrahan</h1>
      <div className="title">Senior Product Manager</div>
      <div className="contact-grid">
        <div className="contact-item">
          <div className="contact-icon">✉</div>
          jane.hanrahan@email.ie
        </div>
        <div className="contact-item">
          <div className="contact-icon">📍</div>
          Dublin, Ireland
        </div>
      </div>
    </div>
    <div className="main">
      <div className="left-col">
        <div className="section">
          <h2 className={`section-title ${colorScheme}`}>About Me</h2>
          <p>Product Manager with 6 years of experience building products users love. Data-informed decision maker who balances business objectives with genuine user empathy.</p>
        </div>
        <div className="section">
          <h2 className={`section-title ${colorScheme}`}>Experience</h2>
          <div className="exp-item">
            <div className="job-title">Senior Product Manager</div>
            <div className="company-row">
              <span className={`company ${colorScheme}`}>SaaS Platform Ireland</span>
              <span className={`date-badge ${colorScheme}`}>2022 — Present</span>
            </div>
            <ul className="achievements">
              <li className={colorScheme}>Launched feature driving 25% increase in retention</li>
              <li className={colorScheme}>Grew product revenue from €2M to €5M ARR</li>
            </ul>
          </div>
        </div>
      </div>
      <div className={`right-col ${colorScheme}`}>
        <div className="section">
          <h3 className={`sidebar-title ${colorScheme}`}>Skills</h3>
          <div style={{marginBottom: '16px'}}>
            <div style={{fontSize: '13px', fontWeight: 600, marginBottom: '8px'}}>Product</div>
            <span className="skill-tag">Strategy</span>
            <span className="skill-tag">Roadmapping</span>
            <span className="skill-tag">OKRs</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Creative Template - Lillian McCarthy
export const CreativeLillian = ({ colorScheme = 'vibrant' }) => (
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
        <div className="contact-item">
          <div className="contact-icon">🌐</div>
          lillianmccarthy.design
        </div>
      </div>
    </div>
    <div className="main">
      <div className={`sidebar ${colorScheme}`}>
        <div style={{marginBottom: '36px'}}>
          <h3 className={`sidebar-title ${colorScheme}`}>Expertise</h3>
          <div style={{marginBottom: '20px'}}>
            <div style={{fontSize: '14px', fontWeight: 700, marginBottom: '10px'}}>Design</div>
            <div className="skill-bar">
              <div className="skill-name">Figma</div>
              <div className="skill-track"><div className={`skill-fill ${colorScheme}`} style={{width: '95%'}}></div></div>
            </div>
            <div className="skill-bar">
              <div className="skill-name">Sketch</div>
              <div className="skill-track"><div className={`skill-fill ${colorScheme}`} style={{width: '90%'}}></div></div>
            </div>
            <div className="skill-bar">
              <div className="skill-name">Adobe XD</div>
              <div className="skill-track"><div className={`skill-fill ${colorScheme}`} style={{width: '85%'}}></div></div>
            </div>
          </div>
        </div>
        <div style={{marginBottom: '36px'}}>
          <h3 className={`sidebar-title ${colorScheme}`}>Education</h3>
          <div style={{marginBottom: '20px'}}>
            <div style={{fontSize: '15px', fontWeight: 700, color: colorScheme === 'cosmic' ? '#5b21b6' : '#881337'}}>MA Interaction Design</div>
            <div style={{fontSize: '13px', color: colorScheme === 'cosmic' ? '#7c3aed' : '#e11d48'}}>NCAD</div>
            <div style={{fontSize: '12px', color: '#6b7280'}}>2019</div>
          </div>
        </div>
      </div>
      <div className="content">
        <div className={`quote-box ${colorScheme}`}>
          <p>"Award-winning UX Designer crafting delightful digital experiences for 7 years. I believe great design is invisible—it just works."</p>
        </div>
        <div className="timeline">
          <div className={`timeline-line ${colorScheme}`}></div>
          <div className="exp-item">
            <div className={`timeline-dot ${colorScheme}`}></div>
            <div className={`job-title ${colorScheme}`}>Lead UX Designer</div>
            <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px'}}>
              <span className={`company ${colorScheme}`} style={{fontSize: '14px', fontWeight: 600}}>Design Studio Cork</span>
              <span className={`date-pill ${colorScheme}`}>2022 — Present</span>
            </div>
            <ul style={{listStyle: 'none', padding: 0, marginTop: '12px'}}>
              <li style={{fontSize: '14px', paddingLeft: '20px', position: 'relative', marginBottom: '8px'}}>
                <span style={{position: 'absolute', left: 0, color: colorScheme === 'cosmic' ? '#7c3aed' : '#e11d48'}}>✓</span>
                Created design system adopted by 3 product teams
              </li>
              <li style={{fontSize: '14px', paddingLeft: '20px', position: 'relative', marginBottom: '8px'}}>
                <span style={{position: 'absolute', left: 0, color: colorScheme === 'cosmic' ? '#7c3aed' : '#e11d48'}}>✓</span>
                Improved user task completion rate by 45%
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Creative Template - Brian O'Donovan
export const CreativeBrian = ({ colorScheme = 'cosmic' }) => (
  <div className="resume-creative">
    <div className={`top-banner ${colorScheme}`}></div>
    <div className={`header ${colorScheme}`}>
      <h1 className={`name ${colorScheme}`}>Brian O'Donovan</h1>
      <div className={`title ${colorScheme}`}>Head of Content</div>
      <div className="contact-flex">
        <div className="contact-item">
          <div className={`contact-icon ${colorScheme}`}>✉</div>
          brian.odonovan@email.ie
        </div>
        <div className="contact-item">
          <div className={`contact-icon ${colorScheme}`}>🌐</div>
          brianodonovan.ie
        </div>
      </div>
    </div>
    <div className="main">
      <div className={`sidebar ${colorScheme}`}>
        <div style={{marginBottom: '36px'}}>
          <h3 className={`sidebar-title ${colorScheme}`}>Expertise</h3>
          <div style={{marginBottom: '20px'}}>
            <div style={{fontSize: '14px', fontWeight: 700, marginBottom: '10px'}}>Strategy</div>
            <div className="skill-bar">
              <div className="skill-name">Content Strategy</div>
              <div className="skill-track"><div className={`skill-fill ${colorScheme}`} style={{width: '95%'}}></div></div>
            </div>
            <div className="skill-bar">
              <div className="skill-name">SEO</div>
              <div className="skill-track"><div className={`skill-fill ${colorScheme}`} style={{width: '90%'}}></div></div>
            </div>
          </div>
        </div>
      </div>
      <div className="content">
        <div className={`quote-box ${colorScheme}`}>
          <p>"Storyteller. Strategist. Word nerd. I've spent 8 years helping brands find their voice and connect with audiences that matter."</p>
        </div>
        <div className="timeline">
          <div className={`timeline-line ${colorScheme}`}></div>
          <div className="exp-item">
            <div className={`timeline-dot ${colorScheme}`}></div>
            <div className={`job-title ${colorScheme}`}>Head of Content</div>
            <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px'}}>
              <span className={`company ${colorScheme}`} style={{fontSize: '14px', fontWeight: 600}}>Digital Agency Ireland</span>
              <span className={`date-pill ${colorScheme}`}>2021 — Present</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Simple Template - Aaron Ryan
export const SimpleAaron = ({ colorScheme = 'classic' }) => (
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
        <p className="summary">Recent Computer Science graduate eager to apply academic knowledge to real-world challenges. Strong foundation in software development, with particular interest in web technologies and data analysis.</p>
      </div>
      <div className="section">
        <h2 className={`section-title ${colorScheme}`}>Experience</h2>
        <div className="exp-item">
          <div className="exp-header">
            <div>
              <div className="job-title">Software Development Intern</div>
              <div className="company">Limerick Tech Hub</div>
            </div>
            <div className="date">Jun — Sep 2024<br/>Limerick, Ireland</div>
          </div>
          <ul className="achievements">
            <li>Developed automated testing suite covering 80% of codebase</li>
            <li>Built data visualization dashboard using React and D3.js</li>
          </ul>
        </div>
      </div>
      <div className="divider"></div>
      <div className="two-col">
        <div>
          <h2 className={`section-title ${colorScheme}`}>Education</h2>
          <div style={{fontSize: '15px', fontWeight: 600}}>BSc Computer Science</div>
          <div style={{fontSize: '14px', color: '#374151'}}>University of Limerick</div>
          <div style={{fontSize: '13px', color: '#6b7280'}}>2024 • First Class Honours</div>
        </div>
        <div>
          <h2 className={`section-title ${colorScheme}`}>Skills</h2>
          <div style={{marginBottom: '14px'}}>
            <div style={{fontSize: '13px', fontWeight: 600, color: '#374151'}}>Programming</div>
            <div style={{fontSize: '14px'}}>Python, JavaScript, Java, SQL</div>
          </div>
          <div>
            <div style={{fontSize: '13px', fontWeight: 600, color: '#374151'}}>Web Development</div>
            <div style={{fontSize: '14px'}}>HTML/CSS, React, Node.js</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// Simple Template - LiliMai Brierley
export const SimpleLiliMai = ({ colorScheme = 'warm' }) => (
  <div className="resume-simple">
    <div className={`header ${colorScheme}`}>
      <h1 className="name">LiliMai Brierley</h1>
      <div className="title">Executive Assistant</div>
      <div className="contact-row">
        <span>lilimai.brierley@email.ie</span>
        <span>+353 83 890 1234</span>
        <span>Kilkenny, Ireland</span>
      </div>
    </div>
    <div className="main">
      <div className="section">
        <h2 className={`section-title ${colorScheme}`}>Summary</h2>
        <p className="summary">Organised and detail-oriented administrative professional with 4 years of experience supporting executive teams. Skilled in office management, scheduling, and communications.</p>
      </div>
      <div className="section">
        <h2 className={`section-title ${colorScheme}`}>Experience</h2>
        <div className="exp-item">
          <div className="exp-header">
            <div>
              <div className="job-title">Executive Assistant</div>
              <div className={`company ${colorScheme}`}>Manufacturing Company Kilkenny</div>
            </div>
            <div className="date">2022 — Present<br/>Kilkenny, Ireland</div>
          </div>
          <ul className="achievements">
            <li className={colorScheme}>Manage complex calendars for 4 executives</li>
            <li className={colorScheme}>Coordinate board meetings for 200+ attendees</li>
          </ul>
        </div>
      </div>
      <div className="divider"></div>
      <div className="two-col">
        <div>
          <h2 className={`section-title ${colorScheme}`}>Education</h2>
          <div style={{fontSize: '15px', fontWeight: 600}}>Higher Diploma in Business Administration</div>
          <div style={{fontSize: '14px', color: colorScheme === 'warm' ? '#78716c' : '#374151'}}>Kilkenny College</div>
        </div>
        <div>
          <h2 className={`section-title ${colorScheme}`}>Skills</h2>
          <div style={{marginBottom: '14px'}}>
            <div style={{fontSize: '13px', fontWeight: 600, color: colorScheme === 'warm' ? '#78716c' : '#374151'}}>Administration</div>
            <div style={{fontSize: '14px'}}>Calendar, Travel, Meeting Planning</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
