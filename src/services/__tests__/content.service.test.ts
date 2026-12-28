// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { APIErrorCode, APIResponseError } from '@notionhq/client';

const notion = {
  databases: { retrieve: vi.fn() },
  dataSources: { query: vi.fn() },
  pages: { retrieve: vi.fn() },
};
const pageToMarkdown = vi.fn();

vi.mock('next/cache', () => ({
  unstable_cache: (fn: unknown) => fn,
}));

vi.mock('notion-to-md', () => ({
  NotionToMarkdown: class {
    pageToMarkdown = pageToMarkdown;
    toMarkdownString = () => ({ parent: '본문' });
    setCustomTransformer = vi.fn();
  },
}));

vi.mock('@/utils/notion', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/utils/notion')>();
  return {
    ...actual,
    getNotionClient: () => notion,
    getBlogDbId: () => 'blog-db',
    getPortfolioDbId: () => 'portfolio-db',
  };
});

const { getBlogPost, getBlogPosts } = await import('../blog.service');
const { getPortfolioPost, getPortfolioPosts } = await import('../portfolio.service');

function notionError(code: APIErrorCode, status: number) {
  return new APIResponseError({
    code,
    status,
    message: code,
    headers: new Headers(),
    rawBodyText: '',
    additional_data: undefined,
    request_id: 'request-id',
  });
}

function fullPage(status: string) {
  return {
    object: 'page',
    id: 'post-id',
    created_time: '2026-01-01T00:00:00.000Z',
    properties: { status: { type: 'status', status: { name: status } } },
  };
}

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.clearAllMocks();
  vi.restoreAllMocks();
});

describe.each([
  ['blog', getBlogPost],
  ['portfolio', getPortfolioPost],
] as const)('%s detail', (_name, getDetail) => {
  it('returns null when the page does not exist', async () => {
    notion.pages.retrieve.mockRejectedValue(notionError(APIErrorCode.ObjectNotFound, 404));
    pageToMarkdown.mockResolvedValue([]);

    await expect(getDetail('missing-id')).resolves.toBeNull();
  });

  it('returns null for a malformed id', async () => {
    notion.pages.retrieve.mockRejectedValue(notionError(APIErrorCode.ValidationError, 400));
    pageToMarkdown.mockResolvedValue([]);

    await expect(getDetail('bad-id')).resolves.toBeNull();
  });

  it('throws on transient Notion failures so they are not cached as 404', async () => {
    notion.pages.retrieve.mockRejectedValue(notionError(APIErrorCode.RateLimited, 429));
    pageToMarkdown.mockResolvedValue([]);

    await expect(getDetail('post-id')).rejects.toBeInstanceOf(APIResponseError);
  });

  it('throws instead of returning null when only a child block is not found', async () => {
    notion.pages.retrieve.mockResolvedValue(fullPage('완료'));
    pageToMarkdown.mockRejectedValue(notionError(APIErrorCode.ObjectNotFound, 404));

    await expect(getDetail('post-id')).rejects.toBeInstanceOf(APIResponseError);
  });
});

describe.each([
  ['blog', getBlogPosts],
  ['portfolio', getPortfolioPosts],
] as const)('%s list', (_name, getList) => {
  it('throws instead of returning an empty list when Notion fails', async () => {
    notion.databases.retrieve.mockRejectedValue(notionError(APIErrorCode.InternalServerError, 500));

    await expect(getList()).rejects.toBeInstanceOf(APIResponseError);
  });

  it('throws when the data source is missing', async () => {
    notion.databases.retrieve.mockResolvedValue({ data_sources: [] });

    await expect(getList()).rejects.toThrow('Notion data source ID not found');
  });

  it('returns an empty list when the database has no pages', async () => {
    notion.databases.retrieve.mockResolvedValue({ data_sources: [{ id: 'ds' }] });
    notion.dataSources.query.mockResolvedValue({ results: [], has_more: false, next_cursor: null });

    await expect(getList()).resolves.toEqual([]);
  });
});

describe('blog publish status', () => {
  it('queries only published posts', async () => {
    notion.databases.retrieve.mockResolvedValue({ data_sources: [{ id: 'ds' }] });
    notion.dataSources.query.mockResolvedValue({ results: [fullPage('완료')], has_more: false, next_cursor: null });

    await expect(getBlogPosts()).resolves.toHaveLength(1);
    expect(notion.dataSources.query).toHaveBeenCalledWith(expect.objectContaining({ filter: { property: 'status', status: { equals: '완료' } } }));
  });

  it('returns the detail of a published post', async () => {
    notion.pages.retrieve.mockResolvedValue(fullPage('완료'));
    pageToMarkdown.mockResolvedValue([]);

    await expect(getBlogPost('post-id')).resolves.toMatchObject({ id: 'post-id', content: '본문' });
  });

  it.each(['시작 전', '진행 중'])('hides the detail of a post whose status is %s', async (status) => {
    notion.pages.retrieve.mockResolvedValue(fullPage(status));
    pageToMarkdown.mockResolvedValue([]);

    await expect(getBlogPost('post-id')).resolves.toBeNull();
  });

  it('hides pages without a status, such as portfolio pages', async () => {
    notion.pages.retrieve.mockResolvedValue({ ...fullPage('완료'), properties: {} });
    pageToMarkdown.mockResolvedValue([]);

    await expect(getBlogPost('post-id')).resolves.toBeNull();
  });
});
