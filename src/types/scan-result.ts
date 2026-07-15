export interface DependencyCheckResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  dependencies: Dependency[];
  vulnerabilities: DependencyVulnerability[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface Dependency {
  id: string;
  name: string;
  version: string;
  fileName: string;
  filePath: string;
  vulnerabilities: number;
  timestamp: Date;
}

export interface DependencyVulnerability {
  id: string;
  dependency: string;
  cve: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  cvssScore?: number;
  references?: string[];
  timestamp: Date;
}

export interface DependencyCheckOptions {
  target: string;
  format?: 'json' | 'html' | 'xml' | 'csv';
  out?: string;
  enableExperimental?: boolean;
  verbose?: boolean;
}

