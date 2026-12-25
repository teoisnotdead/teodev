export interface LinkItem {
  name: string;
  description: string;
  url?: string;
}

export const tools: LinkItem[] = [
  { name: 'Claude Code', url: 'https://claude.com/claude-code', description: 'Un agente de programación que trabaja desde la terminal.' },
  { name: 'Astro', url: 'https://astro.build', description: 'Para hacer sitios de contenido, como este.' },
];

export const pages: LinkItem[] = [
  { name: 'Peter Steinberger', url: 'https://steipete.me', description: 'Escribe sobre programar con agentes de IA.' },
  { name: 'Maggie Appleton', url: 'https://maggieappleton.com', description: 'Ensayos ilustrados sobre programación e IA.' },
  { name: 'Lee Robinson', url: 'https://leerob.com', description: 'Notas sobre desarrollo web.' },
];
