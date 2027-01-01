import { APIErrorCode, Client, isNotionClientError } from '@notionhq/client';
import { PageObjectResponse } from '@notionhq/client/build/src/api-endpoints';
import { PortfolioPost } from '@/types/portfolio';
import { BlogPost } from '@/types/blog';
import { formatDate } from './format';
import { getNotionPageThumbnailPath } from './notion-image';

function getRequiredEnv(name: 'NOTION_API_KEY' | 'NOTION_DB_BLOG_ID' | 'NOTION_DB_PORTFOLIO_ID'): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} environment variable is required`);
  }

  return value;
}

export function getNotionClient(): Client {
  return new Client({
    auth: getRequiredEnv('NOTION_API_KEY'),
    notionVersion: '2025-09-03',
    timeoutMs: 120_000,
  });
}

export function getBlogDbId(): string {
  return getRequiredEnv('NOTION_DB_BLOG_ID');
}

export function getPortfolioDbId(): string {
  return getRequiredEnv('NOTION_DB_PORTFOLIO_ID');
}

export function getContentDatabaseIds(): string[] {
  return [getBlogDbId(), getPortfolioDbId()];
}

export function getDataSourceId(dbResponse: unknown): string | undefined {
  const record = dbResponse as Record<string, unknown>;
  const dataSources = record.data_sources;
  if (Array.isArray(dataSources) && dataSources.length > 0) {
    return (dataSources[0] as Record<string, unknown>)?.id as string | undefined;
  }
  return undefined;
}

/**
 * 존재하지 않거나 형식이 잘못된 ID 요청처럼 "콘텐츠 없음"으로 확정할 수 있는 Notion 에러인지 판별한다.
 * 그 외 에러(rate limit, 타임아웃, 5xx 등)는 일시 장애로 보고 상위로 전파해야 한다.
 */
export function isNotionNotFoundError(error: unknown): boolean {
  return isNotionClientError(error) && (error.code === APIErrorCode.ObjectNotFound || error.code === APIErrorCode.ValidationError);
}

export function isFullPage(response: unknown): response is PageObjectResponse {
  return (
    typeof response === 'object' &&
    response !== null &&
    'object' in response &&
    'properties' in response &&
    (response as Record<string, unknown>).object === 'page'
  );
}

type NotionProperties = PageObjectResponse['properties'];

function getTitle(props: NotionProperties, key: string, fallback: string): string {
  const prop = props[key];
  if (prop?.type !== 'title') return fallback;
  const text = prop.title
    .map((t) => t.plain_text)
    .join('')
    .trim();
  return text || fallback;
}

function getRichText(props: NotionProperties, key: string): string {
  const prop = props[key];
  if (prop?.type !== 'rich_text') return '';
  return prop.rich_text.map((t) => t.plain_text).join('');
}

function getSelect(props: NotionProperties, key: string, fallback: string): string {
  const prop = props[key];
  return prop?.type === 'select' ? (prop.select?.name ?? fallback) : fallback;
}

function getMultiSelect(props: NotionProperties, key: string): string[] {
  const prop = props[key];
  return prop?.type === 'multi_select' ? prop.multi_select.map((item) => item.name) : [];
}

function getDate(props: NotionProperties, key: string): { start: string; end: string | null } | null {
  const prop = props[key];
  return prop?.type === 'date' && prop.date ? { start: prop.date.start, end: prop.date.end } : null;
}

function getUrl(props: NotionProperties, key: string): string | null {
  const prop = props[key];
  return prop?.type === 'url' ? prop.url : null;
}

function getFileThumbnail(props: NotionProperties, key: string, pageId: string): string | null {
  const prop = props[key];
  if (prop?.type !== 'files' || !prop.files[0]) return null;
  const file = prop.files[0];
  return file.type === 'file' ? getNotionPageThumbnailPath(pageId, file.file.url) : file.type === 'external' ? file.external.url : null;
}

const BLOG_STATUS_PROPERTY = 'status';
const BLOG_PUBLISHED_STATUS = '완료';

/** Notion에서 status가 "완료"인 글만 공개한다. */
export const BLOG_PUBLISHED_FILTER = {
  property: BLOG_STATUS_PROPERTY,
  status: { equals: BLOG_PUBLISHED_STATUS },
};

export function isPublishedBlogPost(post: PageObjectResponse): boolean {
  const prop = post.properties[BLOG_STATUS_PROPERTY];
  return prop?.type === 'status' && prop.status?.name === BLOG_PUBLISHED_STATUS;
}

export function parseBlogPost(post: PageObjectResponse): BlogPost {
  const props = post.properties;
  const date = getDate(props, 'date');

  return {
    id: post.id,
    title: getTitle(props, 'content', '제목 없음'),
    subtitle: getRichText(props, 'subtitle'),
    category: getSelect(props, 'category', 'Uncategorized'),
    tags: getMultiSelect(props, 'tags'),
    thumbnail: getFileThumbnail(props, 'thumbnail', post.id),
    date: formatDate(date?.start ?? post.created_time),
    publishedAt: date?.start ?? post.created_time,
    updatedAt: post.last_edited_time,
  };
}

export function parsePortfolioPage(post: PageObjectResponse): PortfolioPost {
  const props = post.properties;
  const date = getDate(props, 'date');

  return {
    id: post.id,
    title: getTitle(props, 'content', '프로젝트명 없음'),
    description: getRichText(props, 'description'),
    thumbnail: getFileThumbnail(props, 'thumbnail', post.id),
    category: getSelect(props, 'category', 'Etc'),
    tags: getMultiSelect(props, 'tags'),
    githubUrl: getUrl(props, 'github'),
    webUrl: getUrl(props, 'web'),
    startDate: date?.start ?? post.created_time,
    endDate: date?.end ?? null,
    publishedAt: post.created_time,
    updatedAt: post.last_edited_time,
  };
}
