import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Blog from '@/models/Blog';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = await params;
    await connectDB();

    const blog = await Blog.findById(id);

    if (!blog) {
      return NextResponse.json(
        { error: 'Blog not found' },
        { status: 404 }
      );
    }

    const userLiked = blog.likes.includes(session.user.id as any);

    if (userLiked) {
      blog.likes = blog.likes.filter((like: any) => like.toString() !== session.user.id);
    } else {
      blog.likes.push(session.user.id as any);
    }

    await blog.save();

    return NextResponse.json(
      { 
        message: userLiked ? 'Blog unliked' : 'Blog liked',
        liked: !userLiked,
        likesCount: blog.likes.length
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error toggling like:', error);
    return NextResponse.json(
      { error: 'Failed to toggle like' },
      { status: 500 }
    );
  }
}
