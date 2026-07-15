import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel quantum-glass-panel">
        <h2 className="panel-title energy-text">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🛡️</div>
          <h3>No Results Yet</h3>
          <p>Start a Dependency-Check scan to discover dependency vulnerabilities.</p>
        </div>
      </div>
    );
  }

  const vulnsBySeverity = result.vulnerabilities?.reduce((acc: any, v: any) => {
    acc[v.severity] = (acc[v.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  const formatDuration = (ms?: number) => {
    if (!ms) return 'N/A';
    const seconds = Math.floor(ms / 1000);
    return `${seconds}s`;
  };

  return (
    <div className="results-panel quantum-glass-panel">
      <h2 className="panel-title energy-text">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> 
          <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {formatDuration(result.duration)}
          </div>
        )}
        {result.dependencies && (
          <div className="summary-item">
            <strong>Dependencies Scanned:</strong> {result.dependencies.length}
          </div>
        )}
        {result.vulnerabilities && (
          <div className="summary-item">
            <strong>Vulnerabilities Found:</strong> {result.vulnerabilities.length}
          </div>
        )}
        {Object.keys(vulnsBySeverity).length > 0 && (
          <div className="summary-item">
            <strong>By Severity:</strong>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginLeft: '10px' }}>
              {Object.entries(vulnsBySeverity).map(([sev, count]: [string, any]) => (
                <span key={sev} className={`severity-badge ${sev}`}>
                  {sev}: {count}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="results-content">
        {result.vulnerabilities && result.vulnerabilities.length > 0 ? (
          <div className="vulnerabilities-section">
            <h3 className="section-title">Vulnerabilities</h3>
            <div className="vulnerabilities-list">
              {result.vulnerabilities.map((vuln: any, index: number) => (
                <div key={index} className={`vuln-card severity-${vuln.severity}`}>
                  <div className="vuln-header">
                    <div className="vuln-library">{vuln.dependency}</div>
                    <div className={`vuln-severity ${vuln.severity}`}>{vuln.severity.toUpperCase()}</div>
                  </div>
                  <div className="vuln-details">
                    <div className="detail-row">
                      <span className="detail-label">CVE:</span>
                      <span className="detail-value">{vuln.cve}</span>
                    </div>
                    {vuln.cvssScore && (
                      <div className="detail-row">
                        <span className="detail-label">CVSS Score:</span>
                        <span className="detail-value">{vuln.cvssScore}</span>
                      </div>
                    )}
                    <div className="detail-row">
                      <span className="detail-label">Description:</span>
                      <span className="detail-value">{vuln.description}</span>
                    </div>
                    {vuln.references && vuln.references.length > 0 && (
                      <div className="detail-row">
                        <span className="detail-label">References:</span>
                        <span className="detail-value">
                          {vuln.references.map((ref: string, i: number) => (
                            <a key={i} href={ref} target="_blank" rel="noopener noreferrer" className="ref-link">{ref}</a>
                          ))}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : result.status === 'completed' ? (
          <div className="empty-state">
            <div className="empty-icon">✓</div>
            <h3>No Vulnerabilities Found</h3>
            <p>All dependencies appear to be secure!</p>
          </div>
        ) : null}

        {result.dependencies && result.dependencies.length > 0 ? (
          <div className="dependencies-section">
            <h3 className="section-title">Scanned Dependencies</h3>
            {result.dependencies.map((dep: any, index: number) => (
              <div key={index} className="dep-card">
                <div className="dep-header">
                  <div className="dep-name">{dep.name} {dep.version}</div>
                  {dep.vulnerabilities > 0 && (
                    <div className="vuln-count">{dep.vulnerabilities} vulnerabilities</div>
                  )}
                </div>
                <div className="dep-details">
                  <div className="detail-row">
                    <span className="detail-label">File:</span>
                    <span className="detail-value">{dep.fileName}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Path:</span>
                    <span className="detail-value">{dep.filePath}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};
