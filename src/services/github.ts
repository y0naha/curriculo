import type { GithubRepository } from '../types/github';

const GITHUB_API_URL =
  'https://api.github.com/users/y0naha/repos?per_page=100&sort=updated';
const REQUEST_TIMEOUT_MS = 6000;

const fallbackRepositories: GithubRepository[] = [
  {
    id: 634236401,
    name: 'web-mining-extra',
    full_name: 'y0naha/web-mining-extra',
    html_url: 'https://github.com/y0naha/web-mining-extra',
    description:
      'Consulta endereços via ViaCEP e apresenta a localização em mapa com Google Maps e Plotly.',
    language: 'Python',
    topics: [],
    updated_at: '2023-04-29T19:04:07Z',
    fork: false,
    archived: false,
  },
  {
    id: 606270948,
    name: 'exodia-bot',
    full_name: 'y0naha/exodia-bot',
    html_url: 'https://github.com/y0naha/exodia-bot',
    description:
      'Bot do Discord para reprodução de música e criação de lembretes diários.',
    language: 'Python',
    topics: [],
    updated_at: '2023-02-25T03:55:06Z',
    fork: false,
    archived: false,
  },
  {
    id: 563121070,
    name: 'AluraTube',
    full_name: 'y0naha/AluraTube',
    html_url: 'https://github.com/y0naha/AluraTube',
    description: 'Projeto em andamento da imersão ReactJS da Alura.',
    language: 'JavaScript',
    topics: [],
    updated_at: '2022-11-08T04:32:39Z',
    fork: false,
    archived: false,
  },
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function parseRepository(value: unknown): GithubRepository | null {
  if (!isRecord(value)) {
    return null;
  }

  const {
    id,
    name,
    full_name,
    html_url,
    description,
    language,
    topics,
    updated_at,
    fork,
    archived,
  } = value;
  const validDescription =
    description === null || typeof description === 'string';
  const validLanguage = language === null || typeof language === 'string';

  if (
    typeof id !== 'number' ||
    typeof name !== 'string' ||
    typeof full_name !== 'string' ||
    typeof html_url !== 'string' ||
    !html_url.startsWith('https://github.com/y0naha/') ||
    !validDescription ||
    !validLanguage ||
    typeof updated_at !== 'string' ||
    typeof fork !== 'boolean'
  ) {
    return null;
  }

  return {
    id,
    name,
    full_name,
    html_url,
    description,
    language,
    topics: Array.isArray(topics)
      ? topics.filter((topic): topic is string => typeof topic === 'string')
      : [],
    updated_at,
    fork,
    archived: typeof archived === 'boolean' ? archived : false,
  };
}

export async function getPublicRepositories(): Promise<GithubRepository[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(GITHUB_API_URL, {
      headers: {
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'y0naha-portfolio-build',
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`GitHub API returned ${response.status}`);
    }

    const payload: unknown = await response.json();

    if (!Array.isArray(payload)) {
      throw new Error('GitHub API response was not a repository list');
    }

    const repositories = payload
      .map(parseRepository)
      .filter(
        (repository): repository is GithubRepository => repository !== null
      )
      .filter(
        repository =>
          !repository.fork &&
          !repository.archived &&
          repository.name !== 'y0naha'
      )
      .sort(
        (first, second) =>
          Date.parse(second.updated_at) - Date.parse(first.updated_at)
      );

    return repositories.length > 0
      ? repositories.slice(0, 6)
      : fallbackRepositories;
  } catch {
    return fallbackRepositories;
  } finally {
    clearTimeout(timeout);
  }
}
