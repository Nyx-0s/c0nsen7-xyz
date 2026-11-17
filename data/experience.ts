/* Career timeline — from Aryan Ahlawat's resume (Oct 2026).
   Newest first. The 3D timeline and DOM mirror adapt to entry count. */

export interface ExperienceEntry {
  id: string;
  period: string;
  title: string;
  org: string;
  note: string;
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'rft',
    period: 'Jul – Oct 2026',
    title: 'Security Software Engineer',
    org: 'Ruhil Future Technologies (RFT)',
    note: 'Infrastructure security reviews, configuration monitoring and active vulnerability assessments for deployment environments. Audited application endpoints and network interfaces, closed service misconfigurations. Architected CyberGuard — real-time security log analysis, alert triage and workflow automation — plus Python tooling for detection, triage and reporting.',
  },
  {
    id: 'dreamz',
    period: 'Aug 2025 – Jul 2026',
    title: 'Technical Infrastructure Lead',
    org: 'Dreamz Power',
    note: 'Web infrastructure, deployments and internal technical stability across business systems. Implemented secure data validation and hardened interfaces against sensitive-data exposure. Automated operational data pipelines and CRM workflows.',
  },
  {
    id: 'sonitek',
    period: 'Aug 2024 – Jul 2025',
    title: 'Technical Executive',
    org: 'Sonitek Comp.',
    note: 'System and network monitoring, troubleshooting and technical security reviews. Identified service misconfigurations, supported endpoint hardening and remediation, built automation scripts for reliability.',
  },
  {
    id: 'isoah',
    period: '2023',
    title: 'Penetration Testing Intern',
    org: 'ISOAH',
    note: 'Full-scope web application and network penetration testing against staging environments. OWASP Top 10 — SQL injection, XSS, authentication bypass. Structured VAPT reports with severity, reproduction steps, evidence and remediation guidance.',
  },
];
