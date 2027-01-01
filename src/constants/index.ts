const PRODUCTION_URL = 'https://zziglet.com';
const LOCAL_URL = 'http://localhost:3000';

/** 환경 변수가 빠지거나 localhost여도 운영 빌드의 사이트맵, canonical, OG 주소는 실제 도메인을 쓴다. */
export function resolveBaseUrl(configuredUrl: string | undefined, isProduction: boolean): string {
  const url = configuredUrl?.trim();
  if (isProduction && (!url || url.includes('localhost'))) return PRODUCTION_URL;
  return (url || LOCAL_URL).replace(/\/$/, '');
}

export const BASE_URL = resolveBaseUrl(process.env.NEXT_PUBLIC_BASE_URL, process.env.NODE_ENV === 'production');
export const SITE_NAME = 'zzig.log';
export const SITE_DESCRIPTION = '고객이 하는 말과 사용자가 말하지 않는 불편까지 읽는 개발자, 정지원의 기록';
export const RSS_PATH = '/rss.xml';
export const IMAGE_QUALITY = 90;
