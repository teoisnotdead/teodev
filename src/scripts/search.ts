/** The part of Pagefind used here; it is loaded from the built site. */
interface Section {
  title: string;
  url: string;
  excerpt: string;
}
interface Result {
  url: string;
  excerpt: string;
  meta: Record<string, string>;
  sub_results: Section[];
}
interface Pagefind {
  init(): Promise<void>;
  debouncedSearch(query: string, options?: object, delay?: number): Promise<{ results: { data(): Promise<Result> }[] } | null>;
}

const BATCH_SIZE = 8;
const MAX_SECTIONS = 3;

function find<T extends Element>(selector: string, root: ParentNode = document): T {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error(`Missing ${selector}`);
  return element;
}

const input = find<HTMLInputElement>('#query');
const clearButton = find<HTMLButtonElement>('#clear');
const status = find<HTMLElement>('#status');
const list = find<HTMLElement>('#results');
const more = find<HTMLElement>('#more');

let engine: Promise<Pagefind> | undefined;
function load(): Promise<Pagefind> {
  const path = '/pagefind/pagefind.js';
  engine ??= import(/* @vite-ignore */ path).then(async (pagefind: Pagefind) => {
    await pagefind.init();
    return pagefind;
  });
  // If it fails, the next search tries again.
  engine.catch(() => (engine = undefined));
  return engine;
}

const clone = (template: string) =>
  find<HTMLTemplateElement>(template).content.cloneNode(true) as DocumentFragment;

/** Excerpts start with their own heading, which is already shown above them. */
const withoutHeading = (excerpt: string, heading = '') =>
  excerpt.startsWith(`${heading}. `) ? excerpt.slice(heading.length + 2) : excerpt;

function renderResult(result: Result): DocumentFragment {
  const node = clone('#result-template');
  const link = find<HTMLAnchorElement>('a', node);
  link.href = result.url;
  link.textContent = result.meta['title'] ?? '';
  find('[data-date]', node).textContent = result.meta['date'] ?? '';

  // Pagefind returns escaped excerpts, with <mark> around the matches.
  const sections = result.sub_results.filter((section) => section.url.includes('#')).slice(0, MAX_SECTIONS);
  const excerpt = find('[data-excerpt]', node);
  if (sections.length > 0 && sections.length === result.sub_results.length) excerpt.remove();
  else {
    const top = result.sub_results.find((section) => !section.url.includes('#'));
    excerpt.innerHTML = withoutHeading(top?.excerpt ?? result.excerpt, result.meta['title']);
  }

  find('[data-sections]', node).append(
    ...sections.map((section) => {
      const row = clone('#section-template');
      const heading = find<HTMLAnchorElement>('a', row);
      heading.href = section.url;
      heading.textContent = section.title;
      find('[data-excerpt]', row).innerHTML = withoutHeading(section.excerpt, section.title);
      return row;
    }),
  );
  return node;
}

let run = 0;

async function search(delay?: number): Promise<void> {
  const current = ++run;
  const query = input.value.trim();
  clearButton.hidden = input.value === '';
  history.replaceState(null, '', query ? `?q=${encodeURIComponent(query)}` : location.pathname);

  if (!query) {
    list.replaceChildren();
    more.hidden = true;
    status.textContent = '';
    return;
  }

  try {
    const pagefind = await load();
    const response = await pagefind.debouncedSearch(query, {}, delay);
    if (!response || current !== run) return;

    const { results } = response;
    let shown = 0;
    const showBatch = async () => {
      const pages = await Promise.all(results.slice(shown, shown + BATCH_SIZE).map((r) => r.data()));
      if (current !== run) return;
      if (shown === 0) list.replaceChildren();
      shown += pages.length;
      list.append(...pages.map(renderResult));
      more.hidden = shown >= results.length;
    };
    find<HTMLButtonElement>('button', more).onclick = () => void showBatch();

    await showBatch();
    if (current !== run) return;
    if (results.length === 0) list.replaceChildren();
    const count = results.length === 0 ? 'No hay resultados' : results.length === 1 ? '1 resultado' : `${results.length} resultados`;
    status.textContent = `${count} para «${query}»`;
  } catch (error) {
    if (current !== run) return;
    console.error(error);
    list.replaceChildren();
    more.hidden = true;
    status.textContent = import.meta.env.DEV
      ? 'Falta el índice: corre «pnpm build» una vez.'
      : 'El buscador no cargó. Revisa tu conexión y prueba de nuevo.';
  }
}

input.addEventListener('input', () => void search(200));
find<HTMLFormElement>('#search-form').addEventListener('submit', (event) => {
  event.preventDefault();
  void search(0);
});
clearButton.addEventListener('click', () => {
  input.value = '';
  input.focus();
  void search(0);
});

input.value = new URLSearchParams(location.search).get('q') ?? '';
if (input.value) void search(0);
