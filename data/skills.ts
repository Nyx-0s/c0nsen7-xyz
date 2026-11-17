export interface SkillNode {
  id: string;
  name: string;
  tag: string;
  details: string[];
}

export const SKILL_NODES: SkillNode[] = [
  {
    id: 'offensive',
    name: 'Offensive Security',
    tag: 'Adversarial',
    details: [
      'Attack simulation',
      'Privilege escalation',
      'Red team tooling',
      'Post-exploitation analysis',
    ],
  },
  {
    id: 'webapp',
    name: 'Web Application Security',
    tag: 'Application layer',
    details: [
      'Burp Suite',
      'OWASP methodology',
      'Manual testing',
      'Reconnaissance',
      'Vulnerability analysis',
    ],
  },
  {
    id: 'network',
    name: 'Network Security',
    tag: 'Infrastructure layer',
    details: [
      'Traffic analysis',
      'Segmentation review',
      'Protocol behavior',
      'Detection engineering',
    ],
  },
  {
    id: 'research',
    name: 'Security Research',
    tag: 'Discovery',
    details: [
      'Vulnerability discovery',
      'Exploit mechanics',
      'Threat modeling',
      'Technical writing',
    ],
  },
  {
    id: 'automation',
    name: 'Automation',
    tag: 'Leverage',
    details: [
      'Tooling pipelines',
      'Recon automation',
      'Workflow orchestration',
      'Reproducible systems',
    ],
  },
  {
    id: 'systems',
    name: 'System Engineering',
    tag: 'Foundation',
    details: [
      'Linux internals',
      'Service architecture',
      'Hardening baselines',
      'Observability',
    ],
  },
  {
    id: 'ai',
    name: 'AI / Agentic Systems',
    tag: 'Emergent',
    details: [
      'Agent orchestration',
      'LLM tooling',
      'AI-assisted research loops',
      'Evaluation harnesses',
    ],
  },
  {
    id: 'infra',
    name: 'Infrastructure',
    tag: 'Substrate',
    details: [
      'Cloud topologies',
      'CI/CD security',
      'Container isolation',
      'Secrets management',
    ],
  },
];

/** Adjacency for the network lines (indices into SKILL_NODES) */
export const SKILL_EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 5],
  [2, 7],
  [3, 6],
  [4, 6],
  [4, 5],
  [5, 7],
  [6, 7],
  [0, 5],
];
