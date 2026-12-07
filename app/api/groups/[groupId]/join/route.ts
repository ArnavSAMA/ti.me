import { NextResponse } from 'next/server';
import clientPromise from '@/app/lib/mongodb';
import { ObjectId } from 'mongodb';
import { auth } from '@clerk/nextjs/server';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ groupId: string }> }
) {
  try {
    const { groupId } = await params;
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db("timeCapsuleDB");

    const query = ObjectId.isValid(groupId)
      ? { $or: [{ groupID: groupId }, { _id: new ObjectId(groupId) }] }
      : { groupID: groupId };

    const result = await db.collection('groups').updateOne(
      query,
      { $addToSet: { members: userId } }
    );

    if (result.modifiedCount === 0) {
      return NextResponse.json({ error: 'Group not found or user already added' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error joining group:', error);
    return NextResponse.json({ error: 'Failed to join group' }, { status: 500 });
  }
} 