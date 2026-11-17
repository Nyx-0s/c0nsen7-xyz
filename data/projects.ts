export interface Project {
  id: string;
  codename: string;
  name: string;
  domain: string;
  status: string;
  description: string;
  tags: string[];
  /** monument variant key — see scene/ProjectScene */
  form: 'slab-stack' | 'prism' | 'knot' | 'pylon' | 'lattice' | 'orbit' | 'cores';
}

/* Presentable artifacts. Descriptions are written to be replaced
   with verified detail — keep them factual. */
export const PROJECTS: Project[] = [
  {
    id: 'prometheus',
    codename: '01',
    name: 'Prometheus',
    domain: 'Behavioral intelligence',
    status: 'Active',
    description:
      'Behavioral analysis system — observing how users and systems act, not just what they claim.',
    tags: ['Behavioral', 'Analysis', 'Systems'],
    form: 'slab-stack',
  },
  {
    id: 'cyberguard',
    codename: '02',
    name: 'Cyberguard',
    domain: 'Defensive systems',
    status: 'Active',
    description:
      'Defensive security system built around detection, response and containment.',
    tags: ['Detection', 'Response'],
    form: 'prism',
  },
  {
    id: 'c0nsen7',
    codename: '03',
    name: 'C0NSEN7 / Consent Arkhe',
    domain: 'Consent architecture',
    status: 'Ongoing',
    description:
      'Consent Arkhe — an architecture for consent as a first-class system primitive.',
    tags: ['Consent', 'Architecture', 'Identity'],
    form: 'knot',
  },
  {
    id: 'gyansetu-adse',
    codename: '04',
    name: 'Gyansetu ADSE',
    domain: 'Education / systems',
    status: 'Ongoing',
    description:
      'Applied data-structures and engineering knowledge, structured as a system rather than a syllabus.',
    tags: ['Education', 'Engineering'],
    form: 'lattice',
  },
  {
    id: 'automation',
    codename: '05',
    name: 'Automation / AI Employees',
    domain: 'Agentic automation',
    status: 'Active',
    description:
      'Agentic systems that carry whole workflows end to end — automation that behaves like staff.',
    tags: ['Agents', 'Automation', 'AI'],
    form: 'orbit',
  },
  {
    id: 'personal-crm',
    codename: '06',
    name: 'Personal CRM / Systems',
    domain: 'Systems',
    status: 'Active',
    description:
      'A personal operating system for relationships and commitments — quiet infrastructure.',
    tags: ['Systems', 'Data'],
    form: 'cores',
  },
];
