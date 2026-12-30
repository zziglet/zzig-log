import { describe, expect, it } from 'vitest';
import {
  getNotionBlockImagePath,
  getNotionImageCacheControl,
  NOTION_IMAGE_CACHE_CONTROL,
  NOTION_VERSIONED_IMAGE_CACHE_CONTROL,
  getNotionPageThumbnailPath,
  isValidNotionId,
} from '../notion-image';

describe('Notion image paths', () => {
  it('builds stable same-origin paths', () => {
    expect(getNotionBlockImagePath('block-id')).toBe('/api/notion/images/block/block-id');
    expect(getNotionPageThumbnailPath('page-id')).toBe('/api/notion/images/page/page-id/thumbnail');
  });

  it('changes the address only when the uploaded file changes', () => {
    const url = (file: string, signature: string) =>
      `https://prod-files-secure.s3.us-west-2.amazonaws.com/aaaaaaaa-1111-2222-3333-444444444444/${file}-1111-2222-3333-444444444444/a.png?X-Amz-Signature=${signature}`;

    const first = getNotionPageThumbnailPath('page-id', url('bbbbbbbb', 'one'));
    expect(first).toBe('/api/notion/images/page/page-id/thumbnail?v=bbbbbbbb');
    expect(getNotionPageThumbnailPath('page-id', url('bbbbbbbb', 'two'))).toBe(first);
    expect(getNotionPageThumbnailPath('page-id', url('cccccccc', 'one'))).not.toBe(first);
    expect(getNotionBlockImagePath('block-id', 'https://example.com/a.png')).toBe('/api/notion/images/block/block-id');
  });

  it('keeps only versioned addresses for a long time', () => {
    expect(getNotionImageCacheControl('http://localhost/a?v=bbbbbbbb')).toBe(NOTION_VERSIONED_IMAGE_CACHE_CONTROL);
    expect(getNotionImageCacheControl('http://localhost/a')).toBe(NOTION_IMAGE_CACHE_CONTROL);
    expect(getNotionImageCacheControl('http://localhost/a?v=anything')).toBe(NOTION_IMAGE_CACHE_CONTROL);
  });

  it('accepts hyphenated and compact Notion IDs', () => {
    expect(isValidNotionId('123456781234123412341234567890ab')).toBe(true);
    expect(isValidNotionId('12345678-1234-1234-1234-1234567890ab')).toBe(true);
    expect(isValidNotionId('not-a-notion-id')).toBe(false);
  });
});
