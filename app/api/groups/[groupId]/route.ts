import { NextResponse } from 'next/server';
import clientPromise from '@/app/lib/mongodb';
import { auth } from '@clerk/nextjs/server';
import { ObjectId } from 'mongodb';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ groupId: string }> }
) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { groupId } = await params;
    if (!groupId) {
      return NextResponse.json({ success: false, error: 'Group ID is required' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('timeCapsuleDB');

    const query = ObjectId.isValid(groupId)
      ? { $or: [{ groupID: groupId }, { _id: new ObjectId(groupId) }] }
      : { groupID: groupId };

    const group = await db.collection('groups').findOne(query);

    if (!group) {
      return NextResponse.json({ success: false, error: 'Group not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, group });
  } catch (error) {
    console.error('Error fetching group details:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch group details' },
      { status: 500 }
    );
  }
}
