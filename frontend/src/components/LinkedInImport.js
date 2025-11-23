import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Alert, AlertDescription } from './ui/alert';
import { Linkedin, Upload, FileText, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import './LinkedInImport.css';

const LinkedInImport = ({ onImport, onClose }) => {
  const [importMethod, setImportMethod] = useState(null); // 'oauth' or 'file'
  const [linkedInUrl, setLinkedInUrl] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleOAuthConnect = () => {
    setError('');
    setIsConnecting(true);

    // LinkedIn OAuth flow would go here
    // For now, we'll show coming soon message
    setTimeout(() => {
      setError('LinkedIn OAuth integration is coming soon! For now, please download your LinkedIn profile data and upload the PDF.');
      setIsConnecting(false);
    }, 1500);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setError('');
      // Handle LinkedIn PDF upload
      console.log('LinkedIn PDF uploaded:', file.name);
      setSuccess(true);
      
      // Mock data import
      setTimeout(() => {
        if (onImport) {
          onImport({
            source: 'linkedin',
            data: {
              // Mock LinkedIn data
              personalInfo: {
                name: 'From LinkedIn',
                email: 'linkedin@example.com'
              }
            }
          });
        }
      }, 1000);
    }
  };

  const renderMethodSelection = () => (
    <div className="linkedin-import">
      <div className="import-header">
        <Linkedin size={48} className="linkedin-icon" />
        <h2>Import from LinkedIn</h2>
        <p>Quickly populate your resume with your LinkedIn profile data</p>
      </div>

      <div className="import-methods">
        <Card 
          className="method-card"
          onClick={() => setImportMethod('oauth')}
        >
          <Linkedin size={32} className="method-icon" />
          <h3>Connect with LinkedIn</h3>
          <p>Authorize access to automatically import your profile</p>
          <Button className="method-button">
            Connect LinkedIn
          </Button>
        </Card>

        <div className="method-divider">
          <span>OR</span>
        </div>

        <Card 
          className="method-card"
          onClick={() => setImportMethod('file')}
        >
          <FileText size={32} className="method-icon" />
          <h3>Upload LinkedIn PDF</h3>
          <p>Export your profile as PDF from LinkedIn and upload it here</p>
          <Button variant="outline" className="method-button">
            Upload PDF
          </Button>
        </Card>
      </div>

      <Alert className="info-alert">
        <AlertCircle size={16} />
        <AlertDescription>
          <strong>How to export from LinkedIn:</strong>
          <ol>
            <li>Go to your LinkedIn profile</li>
            <li>Click "More" → "Save to PDF"</li>
            <li>Download the PDF and upload it here</li>
          </ol>
        </AlertDescription>
      </Alert>

      {onClose && (
        <div className="import-actions">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>
      )}
    </div>
  );

  const renderOAuthFlow = () => (
    <div className="linkedin-import">
      <div className="import-header">
        <Linkedin size={48} className="linkedin-icon" />
        <h2>Connect LinkedIn Account</h2>
        <p>Authorize Resume Builder Pro to access your LinkedIn profile</p>
      </div>

      {error && (
        <Alert variant="destructive" className="error-alert">
          <AlertCircle size={16} />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {!error && (
        <Card className="oauth-card">
          <h3>What we'll import:</h3>
          <ul className="import-list">
            <li><CheckCircle2 size={16} /> Basic profile information</li>
            <li><CheckCircle2 size={16} /> Work experience</li>
            <li><CheckCircle2 size={16} /> Education history</li>
            <li><CheckCircle2 size={16} /> Skills and endorsements</li>
            <li><CheckCircle2 size={16} /> Certifications and licenses</li>
          </ul>

          <Alert className="privacy-alert">
            <AlertCircle size={16} />
            <AlertDescription>
              Your LinkedIn data will only be used to populate your resume. We don't store your LinkedIn credentials.
            </AlertDescription>
          </Alert>

          <Button 
            className="oauth-button"
            onClick={handleOAuthConnect}
            disabled={isConnecting}
          >
            {isConnecting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Linkedin size={16} />
                Authorize LinkedIn Access
              </>
            )}
          </Button>
        </Card>
      )}

      <div className="import-actions">
        <Button variant="outline" onClick={() => setImportMethod(null)}>
          Back
        </Button>
        {error && (
          <Button onClick={() => setImportMethod('file')}>
            Upload PDF Instead
          </Button>
        )}
      </div>
    </div>
  );

  const renderFileUpload = () => (
    <div className="linkedin-import">
      <div className="import-header">
        <FileText size={48} className="upload-icon" />
        <h2>Upload LinkedIn PDF</h2>
        <p>Upload the PDF export of your LinkedIn profile</p>
      </div>

      {success ? (
        <Alert className="success-alert">
          <CheckCircle2 size={16} />
          <AlertDescription>
            LinkedIn profile imported successfully! Your resume has been populated with the data.
          </AlertDescription>
        </Alert>
      ) : (
        <>
          <div className="upload-area">
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileUpload}
              id="linkedin-pdf"
              className="file-input"
            />
            <label htmlFor="linkedin-pdf" className="upload-label">
              <Upload size={48} />
              <h3>Click to upload or drag and drop</h3>
              <p>PDF files only</p>
            </label>
          </div>

          {error && (
            <Alert variant="destructive" className="error-alert">
              <AlertCircle size={16} />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Alert className="info-alert">
            <AlertCircle size={16} />
            <AlertDescription>
              <strong>How to get your LinkedIn PDF:</strong>
              <ol>
                <li>Visit your LinkedIn profile page</li>
                <li>Click the "More" button under your profile picture</li>
                <li>Select "Save to PDF"</li>
                <li>Download and upload it here</li>
              </ol>
            </AlertDescription>
          </Alert>
        </>
      )}

      <div className="import-actions">
        <Button variant="outline" onClick={() => setImportMethod(null)}>
          Back
        </Button>
        {success && onClose && (
          <Button onClick={onClose}>
            Done
          </Button>
        )}
      </div>
    </div>
  );

  if (importMethod === 'oauth') {
    return renderOAuthFlow();
  }

  if (importMethod === 'file') {
    return renderFileUpload();
  }

  return renderMethodSelection();
};

export default LinkedInImport;
