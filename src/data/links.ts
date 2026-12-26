export interface LinkItem {
  name: string;
  description: string;
  url?: string;
}

export const tools: LinkItem[] = [
  { name: 'Claude Code', url: 'https://claude.com/claude-code', description: 'Un agente de programación que trabaja desde la terminal.' },
  { name: 'Agent Skills', url: 'https://agentskills.io', description: 'Qué son las skills de los agentes de IA y cómo crear las tuyas.' },
  { name: 'Tauri', url: 'https://tauri.app', description: 'Apps de escritorio con Rust por dentro y una interfaz web, como React.' },
  { name: 'Astro', url: 'https://astro.build', description: 'Para hacer sitios de contenido, como este.' },
];

export const pages: LinkItem[] = [
  { name: 'midudev', url: 'https://www.youtube.com/@midudev', description: 'Programación, desarrollo web e IA, en español.' },
  { name: 'Peter Steinberger', url: 'https://steipete.me', description: 'Escribe sobre programar con agentes de IA.' },
  { name: 'Simon Willison', url: 'https://simonwillison.net', description: 'Prueba herramientas de IA y cuenta qué le funciona y qué no.' },
  { name: 'Maggie Appleton', url: 'https://maggieappleton.com', description: 'Ensayos ilustrados sobre programación e IA.' },
  { name: 'Lee Robinson', url: 'https://leerob.com', description: 'Notas sobre desarrollo web.' },
];
