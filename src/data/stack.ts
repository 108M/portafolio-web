import type { TechItem } from '@/types';

export const stack: TechItem[] = [
  // Languages
  { name: 'Python',      category: 'language' },
  { name: 'TypeScript',  category: 'language' },
  { name: 'JavaScript',  category: 'language' },
  { name: 'C',           category: 'language' },
  { name: 'Java',        category: 'language' },
  { name: 'SQL',         category: 'language' },
  { name: 'Bash',        category: 'language' },

  // Frameworks & libraries
  { name: 'React',        category: 'framework' },
  { name: 'React Native', category: 'framework' },
  { name: 'Next.js',      category: 'framework' },
  { name: 'Node.js',      category: 'framework' },
  { name: 'FastAPI',      category: 'framework' },
  { name: 'Expo',         category: 'framework' },
  { name: 'Tailwind CSS', category: 'framework' },

  // Cloud & tools
  { name: 'Docker',         category: 'tool' },
  { name: 'Git',            category: 'tool' },
  { name: 'GitHub Actions', category: 'tool' },
  { name: 'Linux',          category: 'tool' },
  { name: 'Azure',          category: 'tool' },
  { name: 'Postgres',       category: 'tool' },
  { name: 'Supabase',       category: 'tool' },
  { name: 'Firebase',       category: 'tool' },
  { name: 'Playwright',     category: 'tool' },

  // AI & data
  { name: 'OpenAI',         category: 'ai' },
  { name: 'ElevenLabs',     category: 'ai' },
  { name: 'RAG',            category: 'ai' },
  { name: 'Embeddings',     category: 'ai' },
  { name: 'Vector DBs',     category: 'ai' },
  { name: 'OCR',            category: 'ai' },

  // Blue Team
  { name: 'Elastic SIEM', category: 'blueteam', aliases: ['Elastic Security'] },
  { name: 'Sigma',        category: 'blueteam' },
  { name: 'Suricata',     category: 'blueteam' },
  { name: 'MITRE ATT&CK', category: 'blueteam' },
  { name: 'DevSecOps',    category: 'blueteam' },
  { name: 'Modbus',       category: 'blueteam' },
  { name: 'Atomic Red Team', category: 'blueteam' },
  { name: 'EQL', category: 'blueteam' },

  // Governance, risk & compliance
  { name: 'IEC 62443',   category: 'grc' },
  { name: 'CRA',         category: 'grc' },
  { name: 'ENS',         category: 'grc' },
  { name: 'GDPR / RGPD', category: 'grc' },
  { name: 'DORA',        category: 'grc' },
  { name: 'PCI DSS',     category: 'grc' },
  { name: 'ISO 22301',   category: 'grc' },
];
