import { NextResponse } from 'next/server';
import { getBlogPosts } from '@/services/blog.service';

export async function GET() {
  try {
    return NextResponse.json(await getBlogPosts());
  } catch (error) {
    console.error('Blog List API Error:', error);
    // 내부 오류 메시지(예: Notion 인증 오류)는 서버 로그에만 남기고 클라이언트에는 노출하지 않는다.
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
