import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('');
  const [format, setFormat] = useState<'json' | 'html' | 'xml' | 'csv'>('json');
  const [out, setOut] = useState('');
  const [enableExperimental, setEnableExperimental] = useState(false);
  const [verbose, setVerbose] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target: target || '.',
        format,
        out: out || undefined,
        enableExperimental,
        verbose
      });
    }
  };

  return (
    <div className="scan-panel quantum-glass-panel">
      <h2 className="panel-title energy-text">Dependency-Check Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target Path</label>
          <input 
            type="text" 
            value={target} 
            onChange={(e) => setTarget(e.target.value)} 
            placeholder="/path/to/project or . for current" 
            className="quantum-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Output Format</label>
          <select 
            value={format} 
            onChange={(e) => setFormat(e.target.value as 'json' | 'html' | 'xml' | 'csv')} 
            className="quantum-input" 
            disabled={isScanning}
          >
            <option value="json">JSON</option>
            <option value="html">HTML</option>
            <option value="xml">XML</option>
            <option value="csv">CSV</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Output File (optional)</label>
          <input 
            type="text" 
            value={out} 
            onChange={(e) => setOut(e.target.value)} 
            placeholder="/path/to/output" 
            className="quantum-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={enableExperimental} 
              onChange={(e) => setEnableExperimental(e.target.checked)} 
              disabled={isScanning} 
              className="quantum-checkbox" 
            />
            <span>Enable Experimental Analyzers</span>
          </label>
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={verbose} 
              onChange={(e) => setVerbose(e.target.checked)} 
              disabled={isScanning} 
              className="quantum-checkbox" 
            />
            <span>Verbose Output</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button 
          type="submit" 
          className={`scan-button ${isScanning ? 'pulsing' : ''}`}
        >
          {isScanning ? 'Stop Scan' : 'Start Dependency-Check Scan'}
        </button>
      </form>
    </div>
  );
};
