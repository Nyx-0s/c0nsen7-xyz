/* Certifications and training — verified records only. */

export interface Credential {
  id: string;
  name: string;
  issuer: string;
  ref: string;
}

export const CREDENTIALS: Credential[] = [
  {
    id: 'ceh-v13',
    name: 'CEH Version 13',
    issuer: 'EC-Council',
    ref: 'Certification',
  },
  {
    id: 'ai-engineer',
    name: 'AI Engineer',
    issuer: 'EC-IIC Council',
    ref: 'Certification',
  },
  {
    id: 'npt-training',
    name: 'Industrial Training in Network Penetration Testing',
    issuer: 'Indian School of Ethical Hacking',
    ref: 'Training',
  },
  {
    id: 'bsc-cyber',
    name: 'B.Sc. (Hons) Advanced Networking & Cyber Security',
    issuer: 'Brainware University',
    ref: '2021 – 2024',
  },
];
