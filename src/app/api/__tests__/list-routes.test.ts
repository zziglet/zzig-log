// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const getBlogPosts = vi.fn();
const getPortfolioPosts = vi.fn();

vi.mock('@/services/blog.service', () => ({ getBlogPosts }));
vi.mock('@/services/portfolio.service', () => ({ getPortfolioPosts }));

const { GET: getBlog } = await import('../blog/route');
const { GET: getPortfolio } = await import('../portfolio/route');

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe.each([
  ['blog', getBlog, getBlogPosts],
  ['portfolio', getPortfolio, getPortfolioPosts],
] as const)('GET /api/%s', (_name, GET, getPosts) => {
  it('returns the posts from the service', async () => {
    getPosts.mockResolvedValue([{ id: 'post-id' }]);

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual([{ id: 'post-id' }]);
  });

  it('hides internal error details from the client', async () => {
    getPosts.mockRejectedValue(new Error('API token is invalid.'));

    const response = await GET();

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toEqual({ error: 'Internal Server Error' });
  });
});
