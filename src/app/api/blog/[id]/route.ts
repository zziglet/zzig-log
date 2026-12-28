import { NextRequest, NextResponse } from 'next/server';
import { getBlogPost } from '@/services/blog.service';

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (!id) {
    return NextResponse.json({ error: 'Missing Post ID' }, { status: 400 });
  }

  try {
    const post = await getBlogPost(id);

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error('Blog Detail API Error:', error);
    // 내부 오류 메시지(예: Notion 인증 오류)는 서버 로그에만 남기고 클라이언트에는 노출하지 않는다.
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
