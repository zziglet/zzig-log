export const NOTION_IMAGE_CACHE_CONTROL = 'public, max-age=300, s-maxage=300, stale-while-revalidate=60';
/** 버전이 붙은 주소는 파일이 바뀌면 주소도 바뀌므로 오래 저장한다. */
export const NOTION_VERSIONED_IMAGE_CACHE_CONTROL = 'public, max-age=2592000, s-maxage=2592000, immutable';

const UUID_PATTERN = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;
const VERSION_PATTERN = /^[0-9a-f]{8}$/i;

/** Notion 파일 주소에는 올린 파일마다 다른 ID가 들어 있다. 서명 부분은 매번 바뀌므로 경로만 본다. */
function getVersionQuery(fileUrl?: string): string {
  if (!fileUrl || !URL.canParse(fileUrl)) return '';
  const fileId = new URL(fileUrl).pathname.match(UUID_PATTERN)?.at(-1);
  return fileId ? `?v=${fileId.slice(0, 8)}` : '';
}

export function getNotionImageCacheControl(requestUrl: string): string {
  const version = new URL(requestUrl).searchParams.get('v');
  return version && VERSION_PATTERN.test(version) ? NOTION_VERSIONED_IMAGE_CACHE_CONTROL : NOTION_IMAGE_CACHE_CONTROL;
}

export function getNotionBlockImagePath(blockId: string, fileUrl?: string): string {
  return `/api/notion/images/block/${encodeURIComponent(blockId)}${getVersionQuery(fileUrl)}`;
}

export function getNotionPageThumbnailPath(pageId: string, fileUrl?: string): string {
  return `/api/notion/images/page/${encodeURIComponent(pageId)}/thumbnail${getVersionQuery(fileUrl)}`;
}

export function isValidNotionId(id: string): boolean {
  return /^(?:[0-9a-f]{32}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.test(id);
}
